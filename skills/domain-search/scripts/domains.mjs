#!/usr/bin/env node
// Node 22+, no packages. Read-only Vercel registrar search.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL, domainToASCII } from 'node:url';
import { parseArgs } from 'node:util';

export const DEFAULT_TLDS = ['com', 'app', 'so', 'ai', 'co', 'io', 'me', 'cc', 'net', 'dev', 'sh', 'ink', 'studio', 'space'];
const API = 'https://api.vercel.com';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const now = () => new Date().toISOString();
const split = s => s.split(/[\s,]+/).filter(Boolean);
const number = v => (typeof v === 'number' || (typeof v === 'string' && /^\d+(\.\d+)?$/.test(v))) && Number.isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : null;

export function normalize(value) {
  const raw = value.trim().toLowerCase().replace(/\.$/, '');
  if (!raw || /[\s/:@?#]/.test(raw)) throw new Error(`Expected a name or domain, not a URL: ${value}`);
  const ascii = domainToASCII(raw);
  if (!ascii || ascii.length > 253 || ascii.split('.').some(l => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(l))) {
    throw new Error(`Invalid domain/name: ${value}`);
  }
  return ascii;
}

export function candidates(inputs, tlds, { prefixes = [], suffixes = [] } = {}) {
  const found = new Map();
  const add = (domain, kind, name, tld) => {
    domain = normalize(domain);
    if (!found.has(domain)) found.set(domain, { domain, kind, name, tld });
  };
  for (const input of inputs) {
    const name = normalize(input);
    if (name.includes('.')) { add(name, 'explicit', null, null); continue; }
    for (const tld of tlds) add(`${name}.${tld}`, 'exact', name, tld);
    for (const prefix of prefixes) for (const tld of tlds) add(`${normalize(prefix)}${name}.${tld}`, 'prefix', name, tld);
    for (const suffix of suffixes) for (const tld of tlds) add(`${name}${normalize(suffix)}.${tld}`, 'suffix', name, tld);
  }
  return [...found.values()];
}

export async function credentials(env = process.env) {
  if (env.VERCEL_TOKEN) return { token: env.VERCEL_TOKEN, source: 'VERCEL_TOKEN' };
  const dirs = env.VERCEL_GLOBAL_CONFIG ? [env.VERCEL_GLOBAL_CONFIG] : [
    join(homedir(), 'Library/Application Support/com.vercel.cli'),
    join(env.XDG_DATA_HOME || join(homedir(), '.local/share'), 'com.vercel.cli'),
    join(homedir(), '.config/vercel'), join(homedir(), '.now'),
  ];
  for (const dir of dirs) {
    try {
      const auth = JSON.parse(await readFile(join(dir, 'auth.json'), 'utf8'));
      if (typeof auth.token === 'string' && auth.token) return { token: auth.token, source: 'Vercel CLI login' };
    } catch { /* Try another standard CLI location; never print credentials. */ }
  }
  throw new Error('No Vercel credentials. Run vercel login, or supply VERCEL_TOKEN through your secure environment. Do not paste tokens into chat.');
}

export class ApiError extends Error {
  constructor(status, code) { super(`Vercel HTTP ${status} (${code})`); this.status = status; this.code = code; }
}

export function client(token, { teamId, timeout = 20000, retries = 2, fetchImpl = fetch, pause = sleep } = {}) {
  return async function request(path, body) {
    // Deliberately allow only these lookup endpoints, including the read-only POST.
    if (!(path === '/v1/registrar/tlds/supported' || path === '/v1/registrar/domains/availability' || /^\/v1\/registrar\/domains\/[a-z0-9.-]+\/price$/.test(path))) throw new Error('Endpoint is not a domain lookup');
    const url = new URL(path, API);
    if (teamId) url.searchParams.set('teamId', teamId);
    for (let attempt = 0; attempt <= retries; attempt++) {
      let response;
      try {
        response = await fetchImpl(url, {
          method: body ? 'POST' : 'GET', redirect: 'error',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          ...(body ? { body: JSON.stringify(body) } : {}),
          signal: AbortSignal.timeout(timeout),
        });
      } catch {
        if (attempt === retries) throw new ApiError(0, 'NetworkOrTimeout');
        await pause(500 * 2 ** attempt); continue;
      }
      let data;
      try { data = await response.json(); } catch { data = null; }
      if (response.ok) {
        if (data === null) throw new ApiError(response.status, 'InvalidJSON');
        return data;
      }
      const rawCode = data?.code ?? data?.error?.code;
      const code = typeof rawCode === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(rawCode) ? rawCode : 'RequestFailed';
      const error = new ApiError(response.status, code);
      if (![429, 500, 502, 503, 504].includes(response.status) || attempt === retries) throw error;
      const retry = response.headers.get('retry-after');
      const delay = retry === null ? 500 * 2 ** attempt : /^\d+(\.\d+)?$/.test(retry) ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
      // Long server cooldowns are reported for a later run, never hammered or bypassed.
      if (delay > 30000) throw error;
      await pause(Math.max(500 * 2 ** attempt, Number.isFinite(delay) ? delay : 0));
    }
  };
}

export function availabilityRows(items, data) {
  const results = Array.isArray(data?.results) ? data.results : [];
  return items.map(item => {
    const matches = results.filter(r => typeof r?.domain === 'string' && r.domain.toLowerCase() === item.domain);
    const value = matches.length === 1 ? matches[0].available : undefined;
    const status = value === true ? 'available' : value === false ? 'unavailable' : 'unknown';
    return { ...item, status, checkedAt: now(), source: 'Vercel registrar',
      ...(status === 'unknown' ? { error: 'Missing, duplicate, or malformed availability result' } : {}) };
  });
}

export function quote(data) {
  const years = number(data?.years);
  if (!Number.isInteger(years) || years < 1) throw new Error('Invalid price term');
  const purchase = number(data?.purchasePrice), renewal = number(data?.renewalPrice);
  return { currency: 'USD', years, purchase, renewal,
    purchasePerYear: purchase === null ? null : purchase / years,
    renewalPerYear: renewal === null ? null : renewal / years,
    premium: null, checkedAt: now() };
}

export function rank(row, tlds) {
  const tld = row.tld || row.domain.split('.').slice(1).join('.');
  const order = tlds.indexOf(tld);
  const exact = ['exact', 'explicit'].includes(row.kind);
  const length = row.domain.length - tld.length - 1;
  const price = row.quote?.renewalPerYear;
  const pricePenalty = price == null ? 5 : Math.min(20, Math.log10(Math.max(1, price)) * 5);
  return Math.round(((exact ? 100 : 65) - (order < 0 ? 20 : Math.min(20, order * 1.5)) - Math.max(0, length - 5) * 1.5 - pricePenalty) * 10) / 10;
}

export async function search(items, request, { tlds = DEFAULT_TLDS, concurrency = 4, batchConcurrency = 2, price = true, progress = () => {} } = {}) {
  const supported = await request('/v1/registrar/tlds/supported');
  if (!Array.isArray(supported) || !supported.every(t => typeof t === 'string')) throw new Error('Unexpected supported TLD response');
  const endings = supported.map(t => t.replace(/^\./, '')).sort((a, b) => b.length - a.length);
  const pending = [], rows = [];
  for (const item of items) {
    const tld = item.tld || endings.find(t => item.domain.endsWith(`.${t}`));
    const root = tld ? item.domain.slice(0, -tld.length - 1) : '';
    if (!tld || !supported.includes(tld)) rows.push({ ...item, status: 'unsupported', checkedAt: now(), source: 'Vercel registrar', error: 'Suffix not supported by this registrar; availability unknown elsewhere' });
    else if (root.includes('.')) rows.push({ ...item, tld, status: 'unsupported', checkedAt: now(), source: 'Vercel registrar', error: 'Subdomain input; supply a registrable domain' });
    else pending.push({ ...item, tld });
  }
  let batchCursor = 0, checked = 0, stopAvailability = false;
  await Promise.all(Array.from({ length: Math.min(batchConcurrency, Math.ceil(pending.length / 50)) }, async () => {
    while (batchCursor < pending.length) {
      const batch = pending.slice(batchCursor, batchCursor + 50);
      batchCursor += 50;
      if (stopAvailability) {
        rows.push(...batch.map(r => ({ ...r, status: 'unknown', checkedAt: now(), source: 'Vercel registrar', error: 'Not checked: registrar rate limit/authentication' })));
        continue;
      }
      try {
        rows.push(...availabilityRows(batch, await request('/v1/registrar/domains/availability', { domains: batch.map(r => r.domain) })));
      } catch (error) {
        if ([401, 403, 429].includes(error.status)) stopAvailability = true;
        if ([401, 403].includes(error.status)) throw error;
        rows.push(...batch.map(r => ({ ...r, status: 'unknown', checkedAt: now(), source: 'Vercel registrar', error: error.message })));
      }
      checked += batch.length;
      progress(`Availability: ${checked}/${pending.length}`);
    }
  }));
  const available = rows.filter(r => r.status === 'available');
  if (price) {
    let cursor = 0, completed = 0, stopPricing = false;
    await Promise.all(Array.from({ length: Math.min(concurrency, available.length) }, async () => {
      while (cursor < available.length) {
        const row = available[cursor++];
        if (stopPricing) { row.priceError = 'Not priced: registrar authentication/rate limit'; continue; }
        try { row.quote = quote(await request(`/v1/registrar/domains/${row.domain}/price`)); }
        catch (error) {
          row.priceError = error.message;
          if ([401, 403, 429].includes(error.status)) stopPricing = true;
        }
        completed++;
        if (completed % 20 === 0 || completed === available.length) progress(`Prices: ${completed}/${available.length}`);
      }
    }));
  }
  for (const row of rows) row.score = rank(row, tlds);
  const order = { available: 0, unavailable: 1, unknown: 2, unsupported: 3 };
  rows.sort((a, b) => order[a.status] - order[b.status] || b.score - a.score || a.domain.localeCompare(b.domain));
  return rows;
}

export function select(rows, { all = false, maxPrice = Infinity, maxRenewal = Infinity, limit = 20 } = {}) {
  return rows.filter(r => (all || r.status === 'available') &&
    (maxPrice === Infinity || (r.quote?.purchasePerYear != null && r.quote.purchasePerYear <= maxPrice)) &&
    (maxRenewal === Infinity || (r.quote?.renewalPerYear != null && r.quote.renewalPerYear <= maxRenewal))).slice(0, limit || undefined);
}

const money = n => n == null ? '?' : `$${n.toFixed(2)}`;
export function markdown(report) {
  const lines = [`Checked ${report.checkedAt}; Vercel registrar; USD.`, '',
    `${report.total} candidates: ${Object.entries(report.counts).map(([k, v]) => `${v} ${k}`).join(', ')}.`, '',
    '| Domain | Status | Registration / term | Renewal / term | Score |', '|---|---|---:|---:|---:|'];
  for (const r of report.matches) {
    const q = r.quote;
    lines.push(`| ${r.domain} | ${r.status} | ${q ? `${money(q.purchase)} / ${q.years}y` : '?'} | ${q ? `${money(q.renewal)} / ${q.years}y` : '?'} | ${r.score} |`);
  }
  lines.push('', 'Quotes are for the displayed term; availability can change. Unavailable means unavailable through Vercel, not proof of ownership. Premium/resale classification is not supplied by this API. Unknown prices are never treated as zero.');
  return lines.join('\n') + '\n';
}

export function csv(rows) {
  const fields = ['domain', 'status', 'score', 'checkedAt', 'purchase', 'renewal', 'years', 'currency', 'error'];
  const escape = v => `"${String(v ?? '').replaceAll('"', '""')}"`;
  return [fields.join(','), ...rows.map(r => [r.domain, r.status, r.score, r.checkedAt, r.quote?.purchase, r.quote?.renewal, r.quote?.years, r.quote?.currency, r.error || r.priceError].map(escape).join(','))].join('\n') + '\n';
}

const HELP = `Domain Search — Node 22+, Vercel registrar, read-only

  node domains.mjs Sela
  node domains.mjs Sela --tlds com,app,so,ai --variants
  node domains.mjs --name Aside --name Sotto --suffixes notes,hq
  node domains.mjs --file domains.txt --all --limit 0 --report /tmp/domains
  node domains.mjs Sela --tlds all --max-price 100 --max-renewal 100

Inputs: names generate domains; dotted inputs are checked exactly. --file accepts
comma/space/newline-separated names/domains with # comments; --file - reads stdin.

--tlds LIST         Ordered suffix preferences, or all Vercel-supported suffixes
--variants          Add use/get/try/hey prefixes and notes/hq suffixes
--prefixes LIST     Custom prefixes (enables these variants)
--suffixes LIST     Custom suffixes (enables these variants)
--name NAME         Repeatable, or use positional names/domains
--max-price USD     Maximum registration cost per year (term total / years)
--max-renewal USD   Maximum renewal cost per year (term total / years)
--all              Include unavailable, unsupported and unknown results
--limit N          Display top N matches (default 20); 0 displays all
--format FORMAT    table (Markdown), json, csv; default table
--report PREFIX    Write PREFIX.json (all evidence + matches), .csv (all), .md
--no-prices        Availability only; incompatible with budget filters
--concurrency N    Price concurrency 1–8 (default 4)
--batch-concurrency N  Availability batch concurrency 1–4 (default 2)
--timeout MS       Timeout per request, 1000–60000 (default 20000); two retries
--team-id ID       Optional Vercel team scope
--dry-run          Generate candidates without authentication or network calls

Authentication: VERCEL_TOKEN or existing Vercel CLI auth.json; custom CLI config
directory via VERCEL_GLOBAL_CONFIG. Credentials stay in memory, never in reports.
Exit: 0 completed; 1 setup/input/auth failure; 2 partial unknown results/prices.
Score is a heuristic: exact name, preferred suffix, brevity, renewal cost.
No DNS inference, persistent availability cache, purchase, or account mutations.
`;

export async function main(argv = process.argv.slice(2)) {
  const started = performance.now();
  const { values: v, positionals } = parseArgs({ args: argv, allowPositionals: true, options: {
    name: { type: 'string', multiple: true }, file: { type: 'string' }, tlds: { type: 'string' },
    variants: { type: 'boolean' }, prefixes: { type: 'string' }, suffixes: { type: 'string' },
    'max-price': { type: 'string' }, 'max-renewal': { type: 'string' }, all: { type: 'boolean' },
    limit: { type: 'string', default: '20' }, format: { type: 'string', default: 'table' },
    report: { type: 'string' }, 'no-prices': { type: 'boolean' }, concurrency: { type: 'string', default: '4' },
    'batch-concurrency': { type: 'string', default: '2' },
    timeout: { type: 'string', default: '20000' }, 'team-id': { type: 'string' },
    'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
  } });
  if (v.help) { console.log(HELP); return; }
  const bounded = (key, min, max) => {
    const n = Number(v[key]);
    if (!Number.isInteger(n) || n < min || n > max) throw new Error(`--${key} must be an integer ${min}–${max}`);
    return n;
  };
  const limit = bounded('limit', 0, 100000), concurrency = bounded('concurrency', 1, 8), timeout = bounded('timeout', 1000, 60000);
  const batchConcurrency = bounded('batch-concurrency', 1, 4);
  const budget = key => { if (v[key] === undefined) return Infinity; const n = number(v[key]); if (n === null) throw new Error(`Invalid --${key}`); return n; };
  const maxPrice = budget('max-price'), maxRenewal = budget('max-renewal');
  if (!['table', 'json', 'csv'].includes(v.format)) throw new Error('Format must be table, json, or csv');
  if (v['no-prices'] && (maxPrice !== Infinity || maxRenewal !== Infinity)) throw new Error('Budget filters require price checks');
  const inputs = [...positionals, ...(v.name || [])];
  if (v.file) inputs.push(...split((await readFile(v.file === '-' ? '/dev/stdin' : v.file, 'utf8')).replace(/#.*$/gm, '')));
  if (!inputs.length) throw new Error('Supply a name, domains, or --file. See --help.');
  inputs.forEach(normalize);
  let request;
  let cachedCatalog;
  const getClient = async () => {
    if (!request) {
      const auth = await credentials();
      const raw = client(auth.token, { teamId: v['team-id'] || process.env.VERCEL_TEAM_ID, timeout });
      request = (path, body) => path === '/v1/registrar/tlds/supported' ? (cachedCatalog ??= raw(path)) : raw(path, body);
    }
    return request;
  };
  let tlds = v.tlds ? split(v.tlds).map(t => normalize(t.replace(/^\./, ''))) : DEFAULT_TLDS;
  if (v.tlds === 'all') {
    if (v['dry-run']) throw new Error('--tlds all requires the live catalog; use an explicit list for --dry-run');
    const catalog = await (await getClient())('/v1/registrar/tlds/supported');
    if (!Array.isArray(catalog) || !catalog.every(t => typeof t === 'string')) throw new Error('Unexpected supported TLD response');
    tlds = [...new Set([...DEFAULT_TLDS.filter(t => catalog.includes(t)), ...catalog])];
  }
  if (!tlds.length) throw new Error('Provide at least one TLD');
  const items = candidates(inputs, tlds, {
    prefixes: v.prefixes === undefined ? (v.variants ? ['use', 'get', 'try', 'hey'] : []) : split(v.prefixes),
    suffixes: v.suffixes === undefined ? (v.variants ? ['notes', 'hq'] : []) : split(v.suffixes),
  });
  if (items.length > 10000) throw new Error('More than 10,000 candidates. Split the input into smaller runs.');
  if (v['dry-run']) { console.log(JSON.stringify({ total: items.length, candidates: items }, null, 2)); return; }
  console.error(`Checking ${items.length} candidates with Vercel registrar…`);
  const rows = await search(items, await getClient(), { tlds, concurrency, batchConcurrency, price: !v['no-prices'], progress: s => console.error(s) });
  const counts = { available: 0, unavailable: 0, unknown: 0, unsupported: 0 };
  for (const r of rows) counts[r.status]++;
  const matches = select(rows, { all: v.all, maxPrice, maxRenewal, limit });
  const report = { checkedAt: now(), registrar: 'Vercel', elapsedSeconds: Math.round((performance.now() - started) / 100) / 10, total: rows.length, counts,
    ranking: 'Exact name, ordered TLD preference, brevity, renewal cost. Heuristic, not trademark clearance.',
    filters: { all: !!v.all, maxPricePerYear: Number.isFinite(maxPrice) ? maxPrice : null, maxRenewalPerYear: Number.isFinite(maxRenewal) ? maxRenewal : null, limit },
    matches, results: rows };
  if (v.report) {
    await mkdir(dirname(resolve(v.report)), { recursive: true });
    await writeFile(`${v.report}.json`, JSON.stringify(report, null, 2) + '\n');
    await writeFile(`${v.report}.csv`, csv(rows));
    await writeFile(`${v.report}.md`, markdown(report));
    console.error(`Reports: ${v.report}.{json,csv,md}`);
  }
  console.log(v.format === 'json' ? JSON.stringify(report, null, 2) : v.format === 'csv' ? csv(matches) : markdown(report));
  console.error(`Finished in ${report.elapsedSeconds}s.`);
  if (rows.some(r => r.status === 'unknown' || r.priceError || (!v['no-prices'] && r.status === 'available' && (r.quote?.purchase == null || r.quote?.renewal == null)))) process.exitCode = 2;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
