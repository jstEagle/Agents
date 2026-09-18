import test from 'node:test';
import assert from 'node:assert/strict';
import { candidates, normalize, availabilityRows, quote, select, client, search, ApiError, rank } from './domains.mjs';

test('normalizes, deduplicates, and preserves explicit domains', () => {
  const rows = candidates([' Sela ', 'sela', 'Aside.SO.'], ['com', 'app'], { prefixes: ['hey'], suffixes: ['notes'] });
  assert.equal(rows.length, 7);
  assert.deepEqual(rows.map(r => r.domain), ['sela.com', 'sela.app', 'heysela.com', 'heysela.app', 'selanotes.com', 'selanotes.app', 'aside.so']);
  assert.equal(normalize('bücher.de'), 'xn--bcher-kva.de');
  for (const bad of ['https://sela.app', 'sela..app', '-sela.app', 'sela/app', 'x@x.com', 'a'.repeat(64) + '.com']) assert.throws(() => normalize(bad));
});

test('only literal boolean registrar results establish availability', () => {
  const items = candidates(['a.com', 'b.com', 'c.com', 'd.com', 'e.com'], []);
  const results = [{ domain: 'a.com', available: true }, { domain: 'b.com', available: false },
    { domain: 'c.com', available: 'false' }, { domain: 'd.com', available: true }, { domain: 'd.com', available: false }];
  assert.deepEqual(availabilityRows(items, { results }).map(r => r.status), ['available', 'unavailable', 'unknown', 'unknown', 'unknown']);
  assert.equal(availabilityRows(items, {})[0].status, 'unknown');
});

test('price terms, missing prices, and budget filters remain honest', () => {
  const q = quote({ years: 2, purchasePrice: '160', renewalPrice: 180 });
  assert.equal(q.purchasePerYear, 80);
  assert.equal(q.renewalPerYear, 90);
  assert.equal(q.premium, null);
  assert.equal(quote({ years: 1, purchasePrice: null }).purchase, null);
  assert.equal(quote({ years: 1, purchasePrice: '' }).purchase, null);
  assert.throws(() => quote({ years: 0, purchasePrice: 12 }));
  const rows = [{ status: 'available', quote: q }, { status: 'available' }, { status: 'unavailable', quote: q }];
  assert.equal(select(rows, { maxPrice: 100, maxRenewal: 100 }).length, 1);
  assert.equal(select(rows, { maxRenewal: 85 }).length, 0);
  assert.equal(select(rows, { limit: 0 }).length, 2);
});

test('hundreds of domains use batches <=50; unsupported suffixes and failures survive', async () => {
  const calls = [];
  const items = candidates(Array.from({ length: 201 }, (_, i) => `candidate${i}.com`).concat(['sela.invalid', 'sub.sela.com']), []);
  const request = async (path, body) => {
    if (path.endsWith('/supported')) return ['com'];
    calls.push(body.domains);
    if (calls.length === 2) throw new ApiError(503, 'Unavailable');
    return { results: body.domains.map(domain => ({ domain, available: domain === 'candidate0.com' })) };
  };
  const rows = await search(items, request, { price: false });
  assert.deepEqual(calls.map(b => b.length), [50, 50, 50, 50, 1]);
  assert.equal(rows.length, 203);
  assert.equal(rows.filter(r => r.status === 'unknown').length, 50);
  assert.equal(rows.filter(r => r.status === 'unsupported').length, 2);
  assert.equal(rows[0].domain, 'candidate0.com');
});

test('price workers are bounded and keep availability when prices fail', async () => {
  let active = 0, peak = 0;
  const items = candidates(Array.from({ length: 10 }, (_, i) => `brand${i}.com`), []);
  const request = async (path, body) => {
    if (path.endsWith('/supported')) return ['com'];
    if (body) return { results: body.domains.map(domain => ({ domain, available: true })) };
    active++; peak = Math.max(peak, active);
    await new Promise(r => setTimeout(r, 2)); active--;
    if (path.includes('brand3')) throw new ApiError(500, 'Unavailable');
    return { years: 1, purchasePrice: 12, renewalPrice: 14 };
  };
  const rows = await search(items, request, { concurrency: 3 });
  assert.equal(peak, 3);
  assert.equal(rows.filter(r => r.quote).length, 9);
  assert.equal(rows.find(r => r.domain === 'brand3.com').status, 'available');
  assert.ok(rows.find(r => r.domain === 'brand3.com').priceError);
});

test('transport retries rate limits, obeys long cooldowns, and rejects mutations', async () => {
  const calls = [], waits = [];
  const request = client('test-token', { pause: async ms => waits.push(ms), fetchImpl: async (url, opts) => {
    calls.push({ url: url.toString(), opts });
    return calls.length === 1 ? new Response('{}', { status: 429, headers: { 'retry-after': '2' } }) : new Response('{"results":[]}');
  } });
  await request('/v1/registrar/domains/availability', { domains: ['sela.app'] });
  assert.deepEqual(waits, [2000]);
  assert.equal(calls[0].opts.method, 'POST');
  assert.equal(calls[0].opts.redirect, 'error');
  await assert.rejects(request('/v1/registrar/domains/sela.app/buy'), /not a domain lookup/);
  let tries = 0;
  const limited = client('test-token', { fetchImpl: async () => { tries++; return new Response('{}', { status: 429, headers: { 'retry-after': '120' } }); } });
  await assert.rejects(limited('/v1/registrar/tlds/supported'), /429/);
  assert.equal(tries, 1);
});

test('network failures retry finitely; auth failures do not retry or expose bodies', async () => {
  let tries = 0;
  const request = client('secret', { pause: async () => {}, fetchImpl: async () => { tries++; throw new Error('secret'); } });
  await assert.rejects(request('/v1/registrar/tlds/supported'), /NetworkOrTimeout/);
  assert.equal(tries, 3);
  tries = 0;
  const auth = client('secret', { fetchImpl: async () => { tries++; return new Response('{"message":"secret"}', { status: 401 }); } });
  await assert.rejects(auth('/v1/registrar/tlds/supported'), /401 \(RequestFailed\)/);
  assert.equal(tries, 1);
});

test('exact names rank above common affix variants', () => {
  const items = candidates(['sela'], ['com', 'app'], { prefixes: ['get'] });
  assert.ok(rank(items[1], ['com', 'app']) > rank(items[2], ['com', 'app']));
});

test('availability batches run concurrently within the configured bound', async () => {
  let active = 0, peak = 0;
  const items = candidates(Array.from({ length: 251 }, (_, i) => `name${i}.com`), []);
  const request = async (path, body) => {
    if (path.endsWith('/supported')) return ['com'];
    active++; peak = Math.max(peak, active);
    await new Promise(r => setTimeout(r, 2)); active--;
    return { results: body.domains.map(domain => ({ domain, available: false })) };
  };
  const rows = await search(items, request, { price: false, batchConcurrency: 2 });
  assert.equal(peak, 2);
  assert.equal(rows.length, 251);
  assert.equal(new Set(rows.map(r => r.domain)).size, 251);
});

test('exhausted availability rate limit stops queued batches and retains all inputs', async () => {
  let calls = 0;
  const items = candidates(Array.from({ length: 151 }, (_, i) => `name${i}.com`), []);
  const request = async path => {
    if (path.endsWith('/supported')) return ['com'];
    calls++; throw new ApiError(429, 'TooManyRequests');
  };
  const rows = await search(items, request, { price: false, batchConcurrency: 1 });
  assert.equal(calls, 1);
  assert.equal(rows.length, 151);
  assert.ok(rows.every(r => r.status === 'unknown'));
});
