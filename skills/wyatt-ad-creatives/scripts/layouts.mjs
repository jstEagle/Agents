import {textBlock, escape} from './typography.mjs';

export const formats={square:[1080,1080],portrait:[1080,1350],story:[1080,1920]};
export const layouts=['editorial','split','outcomes'];

export function compose(brief, angle, layout, format, assets) {
  const [w,h]=formats[format], story=format==='story';
  const top=story?260:72, bottom=story?360:64, footer=h-bottom-70;
  const head=top+114, available=footer-head-34;
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${escape(angle.headline.replaceAll('\n',' '))}</title><desc>${escape(brief.support+' '+brief.cta)}</desc><rect width="1080" height="${h}" fill="#FFFFFF"/>`;
  svg+=`<image x="78" y="${top}" width="220" height="51" href="${assets.logo}"/>`;
  const text=(value,opts)=>textBlock(value,{x:78,y:head,width:924,height:200,size:100,...opts});
  const art=(x,y,width,height)=>`<image x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" href="${assets.art}"/>`;
  if(layout==='split') {
    const contentTop=head+Math.max(35,(available-430)/2);
    svg+=text(brief.eyebrow,{y:contentTop,width:500,size:23,height:34,maxLines:1});
    svg+=text(angle.headline,{y:contentTop+58,width:530,height:280,size:76,font:'heading',maxLines:3});
    svg+=text(brief.support,{y:contentTop+355,width:470,height:128,size:30,maxLines:3});
    svg+=art(625,contentTop+35,380,450);
  } else {
    svg+=text(brief.eyebrow,{size:23,height:34,maxLines:1});
    svg+=text(angle.headline,{y:head+47,size:108,height:265,font:'heading',maxLines:2});
    svg+=text(brief.support,{y:head+322,size:32,height:80,maxLines:2});
    const lower=head+430, space=footer-lower-34;
    if(layout==='editorial') svg+=art(240,lower,600,space);
    else {
      const rowHeight=Math.min(100,space/3);
      brief.outcomes.forEach((outcome,i)=>{
        const y=lower+i*rowHeight;
        svg+=`<circle cx="99" cy="${y+24}" r="21" fill="#6FE567"/><path d="M90 ${y+24} l6 6 13 -14" fill="none" stroke="#19191A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
        svg+=text(outcome,{x:144,y:y+2,width:810,size:34,height:49,maxLines:1});
      });
    }
  }
  svg+=`<rect x="78" y="${footer}" width="292" height="70" rx="8" fill="#6FE567"/>`;
  svg+=text(brief.cta,{x:101,y:footer+16,width:246,height:40,size:28,maxLines:1});
  svg+=text('wyattworks.ai',{x:767,y:footer+20,width:235,height:35,size:26,maxLines:1});
  return svg+'</svg>';
}
