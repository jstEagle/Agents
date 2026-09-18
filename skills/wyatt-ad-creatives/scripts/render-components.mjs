import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import sharp from 'sharp';

// Offline artifact rendering in an isolated headless Helium process. No app
// server, existing browser profile, live product route, or user tab is used.
const [repo,input,out]=process.argv.slice(2).map(x=>path.resolve(x));
if(!repo||!input||!out)throw Error('Usage: node render-components.mjs wyatt-root brief.json new-output');
const req=createRequire(path.join(repo,'web/package.json'));
const {build}=req('esbuild'),{compile}=req('@tailwindcss/node'),{chromium}=req('playwright');
const assets=fileURLToPath(new URL('../assets/',import.meta.url));
const brief=JSON.parse(await fs.readFile(input,'utf8'));
if(!Array.isArray(brief.creatives)||brief.creatives.length!==20)throw Error('Expected exactly 20 creatives');
if(new Set(brief.creatives.map(c=>c.id)).size!==20)throw Error('Duplicate creative ID');
for(const c of brief.creatives)if(!/^[a-z0-9-]+$/.test(c.id)||!(brief.productMode?['editorial','anchored']:['connect','benefits','contrast','question']).includes(c.layout)||!c.headline||!c.support||!c.question)throw Error('Invalid creative');
await fs.mkdir(out); // Fail if the chosen output already exists.
await build({entryPoints:[path.join(assets,brief.productMode?'product-ads.tsx':'component-ads.tsx')],outfile:path.join(out,'components.cjs'),bundle:true,platform:'node',format:'cjs',jsx:'automatic',nodePaths:[path.join(repo,'web/node_modules')],alias:{'@wyatt':path.join(repo,'web'),'@':path.join(repo,'web')}});
const {renderAd}=req(path.join(out,'components.cjs'));
const bodies=brief.creatives.map(renderAd);
const candidates=[...new Set(bodies.flatMap(b=>[...b.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/))))];
let custom=await fs.readFile(path.join(assets,brief.productMode?'product-ads.css':'component-ads.css'),'utf8');
for(const [token,file] of [['FONT_HEADING','ABCGaisyr-Light.woff2'],['FONT_BODY','Inter-Latin.woff2']])custom=custom.replace(token,`data:font/woff2;base64,${(await fs.readFile(path.join(assets,file))).toString('base64')}`);
const compiler=await compile('@import "tailwindcss";\n'+custom,{base:path.join(repo,'web'),onDependency:()=>{}});
const css=compiler.build(candidates),shell=body=>`<!doctype html><html lang="en"><meta charset="utf-8"><style>${css}</style><body>${body}</body></html>`;
const browser=await chromium.launch({executablePath:'/Applications/Helium.app/Contents/MacOS/Helium',headless:true});
const manifest=[];
try{
  const page=await browser.newPage({viewport:{width:540,height:675},deviceScaleFactor:2});
  await page.route('http://**/*',r=>r.abort());await page.route('https://**/*',r=>r.abort());
  for(let i=0;i<bodies.length;i++){
    const c=brief.creatives[i],html=shell(bodies[i]);
    await page.setContent(html);await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});
    const audit=await page.evaluate(()=>{
      const card=document.querySelector('.ad'),button=document.querySelector('button'),h=document.querySelector('h1');
      const errors=[];for(const el of document.querySelectorAll('.copy,.support,.visual,.comparison,.before,.after,.question-text,footer,button')){const r=el.getBoundingClientRect();if(r.left<0||r.top<0||r.right>540.5||r.bottom>675.5||el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2)errors.push(el.className)}
      const visual=document.querySelector('.visual,.comparison');if(visual.getBoundingClientRect().top<document.querySelector('.copy').getBoundingClientRect().bottom)errors.push('copy overlaps visual');
      return {errors,buttonRadius:getComputedStyle(button).borderRadius,buttonHeight:button.getBoundingClientRect().height,buttonBackground:getComputedStyle(button).backgroundColor,headingFont:getComputedStyle(h).fontFamily,buttonSlot:button.dataset.slot,cardCount:document.querySelectorAll('[data-slot=card]').length,badgeCount:document.querySelectorAll('[data-slot=badge]').length,fontsLoaded:document.fonts.check('43px Gaisyr')&&document.fonts.check('14px Inter')};
    });
    if(audit.errors.length||audit.cardCount!==0||audit.badgeCount!==0||audit.buttonRadius!=='12px'||audit.buttonHeight!==44||audit.buttonSlot!=='button'||!audit.fontsLoaded)throw Error(`${c.id}: ${JSON.stringify(audit)}`);
    await fs.writeFile(path.join(out,c.id+'.html'),html);
    await page.screenshot({path:path.join(out,c.id+'.png'),fullPage:false});
    const data=await fs.readFile(path.join(out,c.id+'.png'));
    const destination=new URL(brief.landingUrl);destination.searchParams.set('utm_source','meta');destination.searchParams.set('utm_medium','paid_social');destination.searchParams.set('utm_campaign',brief.id);destination.searchParams.set('utm_content',c.id);
    manifest.push({...c,screenshot:undefined,number:i+1,width:1080,height:1350,sha256:createHash('sha256').update(data).digest('hex'),destination:destination.href,componentAudit:audit,reviewStatus:'needs-visual-review'});
  }
}finally{await browser.close()}
await fs.writeFile(path.join(out,'brief.json'),JSON.stringify({...brief,creatives:brief.creatives.map(({screenshot,...c})=>c)},null,2));
await fs.writeFile(path.join(out,'manifest.json'),JSON.stringify({renderer:'canonical-react-components',sources:['web/components/ui/button.tsx','web/components/brand/WyattWordmark.tsx'],campaign:{...brief,creatives:undefined},creatives:manifest},null,2));
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
await fs.writeFile(path.join(out,'index.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wyatt — knowledge base campaign</title><style>body{margin:0;background:#f3f4f2;color:#19191a;font:15px system-ui}header{padding:40px 4vw;background:white}h1{font-size:34px;letter-spacing:-1px;margin:0 0 12px}p{max-width:800px;line-height:1.6}nav{display:flex;gap:8px;flex-wrap:wrap;padding:24px 4vw}button{background:white;border:1px solid #d9d9d9;border-radius:12px;padding:12px 20px;cursor:pointer}button[aria-pressed=true]{background:#161616;color:white}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:30px;padding:0 4vw 40px}figure{margin:0}img{display:block;width:100%;border-radius:12px;box-shadow:0 2px 12px #00000008}figcaption{padding:12px 0;font-size:13px;line-height:1.6}a{color:inherit}[hidden]{display:none!important}</style><header><h1>Your AI’s knowledge base.</h1><p>20 revised creatives · Wyatt typography · 1080 × 1350 PNGs<br>Five messages × two compositions × two real product crops. Captured from Wyatt’s example documents.</p><a href="research.md">Research & design rationale</a> · <a href="manifest.json">Creative manifest</a></header><nav>${['all',...new Set(manifest.map(c=>c.layout))].map(f=>`<button data-filter="${f}" aria-pressed="${f==='all'}">${f}</button>`).join('')}</nav><main>${manifest.map(c=>`<figure data-family="${c.layout}"><a href="${c.id}.png"><img loading="lazy" src="${c.id}.png" alt="${esc(c.headline)}"></a><figcaption><b>${String(c.number).padStart(2,'0')} · ${esc(c.name)}</b><br>${c.layout} · <a href="${c.id}.png" download>Download PNG</a> · <a href="${c.id}.html">HTML source</a></figcaption></figure>`).join('')}</main><script>document.querySelectorAll('button').forEach(b=>b.onclick=()=>{document.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('figure').forEach(f=>f.hidden=b.dataset.filter!=='all'&&f.dataset.family!==b.dataset.filter)})</script></html>`);
for(let group=0;group<5;group++){
  const layers=[];for(let j=0;j<4;j++){const c=manifest[group*4+j];layers.push({input:await sharp(path.join(out,c.id+'.png')).resize(420,525).png().toBuffer(),left:j%2*444+12,top:Math.floor(j/2)*562+12});layers.push({input:Buffer.from(`<svg width="420" height="25"><text x="0" y="18" font-family="sans-serif" font-size="13">${c.number} · ${c.layout}</text></svg>`),left:j%2*444+12,top:Math.floor(j/2)*562+537})}
  await sharp({create:{width:888,height:1124,channels:4,background:'#ededed'}}).composite(layers).png().toFile(path.join(out,`review-${group+1}.png`));
}
console.log(`Rendered ${manifest.length} creatives with real Wyatt components; button, font and overflow audits passed.`);
