import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {Resvg} from '@resvg/resvg-js';
import sharp from 'sharp';
import {compose, formats, layouts} from './layouts.mjs';
import {escape} from './typography.mjs';

const assetDir=fileURLToPath(new URL('../assets/',import.meta.url));
const hash=data=>createHash('sha256').update(data).digest('hex');
const slug=s=>typeof s==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const fail=m=>{throw Error(m)};
export function validate(b) {
  for(const field of ['id','audienceHypothesis','promise','offer','landingUrl','landingMessage','activationEvent','cta','eyebrow','support']) if(typeof b[field]!=='string'||!b[field].trim()) fail(`Missing ${field}`);
  if(!slug(b.id)) fail('Invalid campaign id');
  if(new URL(b.landingUrl).protocol!=='https:') fail('Landing URL must be HTTPS');
  for(const field of ['evidence','angles','layouts','formats','outcomes']) if(!Array.isArray(b[field])||!b[field].length) fail(`Missing ${field}`);
  if(b.outcomes.length!==3||b.outcomes.some(x=>typeof x!=='string'||!x.trim())) fail('Provide three outcomes');
  for(const [field,valid] of [['layouts',layouts],['formats',Object.keys(formats)]]) if(b[field].some(x=>!valid.includes(x))||new Set(b[field]).size!==b[field].length) fail(`Invalid/duplicate ${field}`);
  for(const field of ['evidence','angles']) if(new Set(b[field].map(x=>x.id)).size!==b[field].length) fail(`Duplicate ${field} id`);
  b.evidence.forEach(e=>{if(!slug(e.id)||!e.claim||!e.source)fail('Evidence needs id, claim, source')});
  b.angles.forEach(a=>{
    if(!slug(a.id)||typeof a.headline!=='string'||!a.headline.trim()) fail('Invalid angle');
    if(a.support!==undefined&&(typeof a.support!=='string'||!a.support.trim()))fail('Invalid angle support');
    if(a.outcomes!==undefined&&(!Array.isArray(a.outcomes)||a.outcomes.length!==3||a.outcomes.some(x=>typeof x!=='string'||!x.trim())))fail('Invalid angle outcomes');
    if(!Array.isArray(a.evidenceIds)||!a.evidenceIds.length||a.evidenceIds.some(id=>!b.evidence.some(e=>e.id===id)))fail(`Missing evidence for ${a.id}`);
  });
  if(b.angles.length*b.layouts.length*b.formats.length>90) fail('Limit each review batch to 90 exports');
}

export async function render(briefPath,outDir) {
  const b=JSON.parse(await fs.readFile(briefPath,'utf8')); validate(b);
  try {await fs.stat(outDir);fail('Output directory already exists; choose a new directory')} catch(e){if(e.code!=='ENOENT')throw e}
  const logo=await fs.readFile(path.join(assetDir,'wyatt-wordmark.svg'));
  const artPath=b.illustration?path.resolve(path.dirname(briefPath),b.illustration):path.join(assetDir,'style-anchor.webp');
  const art=await fs.readFile(artPath);
  const metadata=await sharp(art).metadata();
  if(!['png','jpeg','webp'].includes(metadata.format)) fail('Illustration must be PNG, JPEG, or WebP');
  const artPng=await sharp(art).png().toBuffer();
  const assets={logo:`data:image/svg+xml;base64,${logo.toString('base64')}`,art:`data:image/png;base64,${artPng.toString('base64')}`};
  const planned=[];
  for(const a of b.angles) for(const layout of b.layouts) for(const format of b.formats){
    const svg=compose({...b,support:a.support??b.support,outcomes:a.outcomes??b.outcomes},a,layout,format,assets), fingerprint=hash(svg);
    const id=`${b.id}-${a.id}-${layout}-${format}-${fingerprint.slice(0,8)}`;
    const destination=new URL(b.landingUrl);destination.searchParams.set('utm_source','meta');destination.searchParams.set('utm_medium','paid_social');destination.searchParams.set('utm_campaign',b.id);destination.searchParams.set('utm_content',id);
    planned.push({id,angle:a.id,headline:a.headline,layout,format,width:formats[format][0],height:formats[format][1],svg,fingerprint,destination:destination.href,evidenceIds:a.evidenceIds,reviewStatus:'needs-review'});
  }
  // Validate and rasterize the full batch before creating any destination.
  for(const p of planned) p.png=new Resvg(p.svg).render().asPng();
  await fs.mkdir(outDir,{recursive:true});
  for(const p of planned) await Promise.all([fs.writeFile(path.join(outDir,p.id+'.svg'),p.svg),fs.writeFile(path.join(outDir,p.id+'.png'),p.png)]);
  const entries=planned.map(({svg,png,...p})=>p);
  await fs.writeFile(path.join(outDir,'brief.json'),JSON.stringify(b,null,2));
  await fs.writeFile(path.join(outDir,'manifest.json'),JSON.stringify({version:1,brandSnapshot:'2026-09-07',campaign:b,assets:{logo:hash(logo),illustration:hash(art)},reviewStatus:'needs-review',creatives:entries},null,2));
  const cards=entries.map(p=>`<figure data-format="${p.format}"><a href="${p.id}.png"><img src="${p.id}.png" alt="${escape(p.headline)}" loading="lazy"></a><figcaption><b>${escape(p.angle)} · ${p.layout}</b><br>${p.format} · ${p.width} × ${p.height}<br><a href="${p.id}.svg">SVG</a> · <a href="${p.id}.png" download>PNG</a></figcaption></figure>`).join('');
  await fs.writeFile(path.join(outDir,'index.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(b.id)} — Wyatt creative review</title><style>body{margin:0;background:#f5f5f5;color:#19191a;font:16px system-ui}header{padding:40px 4vw 24px;background:white}h1{font-size:36px;margin:0 0 12px}p{max-width:800px;line-height:1.5}nav{display:flex;gap:12px;padding:20px 4vw}button{padding:10px 20px;border:1px solid #ccc;border-radius:6px;background:white;cursor:pointer}button[aria-pressed=true]{background:#6fe567;border-color:#6fe567}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;padding:0 4vw 40px}figure{margin:0}img{width:100%;display:block;background:white}figcaption{padding:12px 0;font-size:13px;line-height:1.7}a{color:inherit}figure[hidden]{display:none}</style><header><h1>${escape(b.id.replaceAll('-',' '))}</h1><p>${escape(b.promise)}</p><p>${b.angles.length} angles × ${b.layouts.length} layouts × ${b.formats.length} formats. Drafts — visual, claim, destination, and placement review required.</p><a href="manifest.json">Manifest</a> · <a href="brief.json">Campaign brief</a> · <a href="contact-sheet.png">Contact sheet</a></header><nav>${['all',...b.formats].map(f=>`<button aria-pressed="${f==='all'}" data-filter="${f}">${f}</button>`).join('')}</nav><main>${cards}</main><script>document.querySelectorAll('button').forEach(b=>b.onclick=()=>{document.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('figure').forEach(f=>f.hidden=b.dataset.filter!=='all'&&f.dataset.format!==b.dataset.filter)})</script></html>`);
  const firstFormat=b.formats[0], thumbs=planned.filter(p=>p.format===firstFormat), tileW=360,tileH=440,cols=3;
  const layers=[];
  for(let i=0;i<thumbs.length;i++){
    const p=thumbs[i], x=(i%cols)*tileW,y=Math.floor(i/cols)*tileH;
    layers.push({input:await sharp(p.png).resize(336,380,{fit:'contain',background:'#ffffff'}).png().toBuffer(),left:x+12,top:y+12});
    const caption=`<svg width="336" height="35"><text x="0" y="20" font-family="sans-serif" font-size="14" fill="#19191a">${escape(p.angle+' / '+p.layout)}</text></svg>`;
    layers.push({input:Buffer.from(caption),left:x+12,top:y+397});
  }
  await sharp({create:{width:cols*tileW,height:Math.ceil(thumbs.length/cols)*tileH,channels:4,background:'#eeeeee'}}).composite(layers).png().toFile(path.join(outDir,'contact-sheet.png'));
  return entries;
}

if(process.argv[1]===fileURLToPath(import.meta.url)) {
  if(process.argv.length!==4) throw Error('Usage: node scripts/render.mjs brief.json new-output-directory');
  const entries=await render(path.resolve(process.argv[2]),path.resolve(process.argv[3]));
  console.log(`Rendered ${entries.length} creatives to ${path.resolve(process.argv[3])}`);
}
