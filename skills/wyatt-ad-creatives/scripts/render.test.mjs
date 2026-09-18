import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import {render,validate} from './render.mjs';
import {textBlock} from './typography.mjs';

const example=new URL('../assets/example.json',import.meta.url);
const brief=JSON.parse(await fs.readFile(example,'utf8'));
test('rejects missing evidence, duplicate IDs, unsupported formats and overflow',()=>{
  assert.throws(()=>validate({...brief,angles:[{...brief.angles[0],evidenceIds:['invented']}]}),/evidence/);
  assert.throws(()=>validate({...brief,angles:[brief.angles[0],brief.angles[0]]}),/Duplicate/);
  assert.throws(()=>validate({...brief,formats:['cinema']}),/formats/);
  assert.throws(()=>textBlock('A headline that cannot fit',{x:0,y:0,width:40,height:20,size:100}),/exceeds|overflow/);
  assert.throws(()=>textBlock('🙂',{x:0,y:0,width:400,height:200,size:100}),/Unsupported/);
});
test('exports every format with visible artwork, traceable IDs and no overwrite',async()=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'wyatt-ad-test-'));
  try {
    const input=path.join(root,'brief.json'),out=path.join(root,'out');
    await fs.writeFile(input,JSON.stringify({...brief,angles:[brief.angles[0]]}));
    const entries=await render(input,out);
    assert.equal(entries.length,9);assert.equal(new Set(entries.map(e=>e.id)).size,9);
    for(const e of entries){
      const meta=await sharp(path.join(out,e.id+'.png')).metadata();
      assert.equal(meta.width,e.width);assert.equal(meta.height,e.height);
      assert.equal(new URL(e.destination).searchParams.get('utm_content'),e.id);
      assert.equal(e.reviewStatus,'needs-review');
    }
    const e=entries.find(e=>e.layout==='editorial'&&e.format==='square');
    const pixels=await sharp(path.join(out,e.id+'.png')).extract({left:240,top:616,width:600,height:226}).removeAlpha().raw().toBuffer();
    let green=0;for(let i=0;i<pixels.length;i+=3)if(pixels[i+1]>pixels[i]+40&&pixels[i+1]>pixels[i+2]+40)green++;
    assert.ok(green>500,'Illustration must be visible in PNG, not silently omitted');
    await assert.rejects(render(input,out),/already exists/);
  } finally {await fs.rm(root,{recursive:true,force:true})}
});
