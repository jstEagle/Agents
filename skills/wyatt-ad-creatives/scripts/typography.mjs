import { openSync } from 'fontkit';
import { fileURLToPath } from 'node:url';

export const fonts = {
  heading: openSync(fileURLToPath(new URL('../assets/ABCGaisyr-Light.woff2', import.meta.url))),
  body: openSync(fileURLToPath(new URL('../assets/Inter-Latin.woff2', import.meta.url))),
};
export const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));

export function textBlock(value, {x, y, width, height, size, font='body', color='#19191A', maxLines=4}) {
  const face = fonts[font], scale = size / face.unitsPerEm;
  for (const ch of value.replace(/\s/g,'')) {
    if (!face.hasGlyphForCodePoint(ch.codePointAt(0))) throw Error(`Unsupported ${font} glyph: ${ch}`);
  }
  const measure = str => face.layout(str).positions.reduce((n,p)=>n+p.xAdvance,0)*scale;
  const lines=[];
  for (const para of value.split('\n')) {
    let line='';
    for (const word of para.split(/\s+/).filter(Boolean)) {
      if(measure(word)>width) throw Error(`Word exceeds text box: ${word}`);
      const next=line ? `${line} ${word}` : word;
      if(measure(next)>width) {lines.push(line);line=word;} else line=next;
    }
    lines.push(line);
  }
  const leading=size*1.12;
  if(lines.length>maxLines || lines.length*leading>height) throw Error(`Text overflow (${lines.length} lines): ${value}`);
  let svg='';
  for(let row=0;row<lines.length;row++) {
    const run=face.layout(lines[row]);let cursor=x;
    const baseline=y+face.ascent*scale+row*leading;
    for(let i=0;i<run.glyphs.length;i++) {
      const g=run.glyphs[i], p=run.positions[i];
      const gx=cursor+p.xOffset*scale, gy=baseline-p.yOffset*scale;
      const box=g.bbox;
      if(g.path.commands.length && (gx+box.minX*scale<x-2 || gx+box.maxX*scale>x+width+2 || gy-box.maxY*scale<y-2 || gy-box.minY*scale>y+height+2)) throw Error(`Glyph exceeds box: ${value}`);
      svg+=`<path d="${g.path.toSVG()}" transform="translate(${gx},${gy}) scale(${scale},${-scale})" fill="${color}"/>`;
      cursor+=p.xAdvance*scale;
    }
  }
  return svg;
}
