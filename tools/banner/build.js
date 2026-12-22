// Generates assets/banner.svg, banner.png and banner@2x.png. See CLAUDE.md for usage.
const fs=require('fs'),path=require('path'),ot=require('opentype.js'),{Resvg}=require('@resvg/resvg-js');
const A=path.join(__dirname,'../../assets/');
const load=f=>{const b=fs.readFileSync(path.join(__dirname,'fonts',f));return ot.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))};
const serif=load('newsreader-var.ttf'),sans=load('hanken-grotesk-var.ttf'),mono=load('ibm-plex-mono-500.ttf');
function text(font,str,x,y,size,fill,ls=0,right=false){
  const k=size/font.unitsPerEm,out=[];
  const lay=(x0,draw)=>{let x=x0,prev;for(const c of str){const g=font.charToGlyph(c);if(!g.index)throw Error('missing '+c);
    if(prev)x+=(font===mono?0:font.getKerningValue(prev,g)*k)+ls*size;
    x=Math.round(x*1000)/1000;
    if(draw){const d=g.getPath(x,y,size).toPathData(3);if(d)out.push(`    <path d="${d}"/>`);}
    x+=g.advanceWidth*k;prev=g;}return x;};
  const w=lay(0,false);const x0=right?x-w:x;const end=lay(x0,true);
  if(end>1184.5||x0<72)throw Error('overflow '+str);
  console.log(str,Math.round(x0),Math.round(end));
  return `  <g fill="${fill}">\n${out.join('\n')}\n  </g>\n`;
}
const s=`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="320" viewBox="0 0 1280 320" role="img" aria-label="Khaled Souf, Co-founder &amp; CTO at Togethrust. Selective fractional CTO and technical advisor. 19+ years, 5 countries, 50+ projects.">
  <rect width="1280" height="320" fill="#F5F3EE"/>
  <rect x="0.5" y="0.5" width="1279" height="319" fill="none" stroke="#D8D3C8" stroke-width="1"/>
  <rect x="96" y="45" width="14" height="14" fill="#0E5A48"/>
`+text(mono,'CO-FOUNDER & CTO, TOGETHRUST',124,61,26,'#0E5A48',.08)
+text(mono,'ksouf.com',1184,61,24,'#5E636B',.02,true)
+text(serif,'Khaled Souf',92,164,112,'#14171A',-.015)
+text(sans,'Selective fractional CTO and technical advisor',96,219,38,'#4B5058')
+`  <rect x="96" y="246" width="1088" height="1" fill="#D8D3C8"/>
  <rect x="96" y="245" width="64" height="3" fill="#B3361F"/>
`+text(mono,'19+ YEARS · 5 COUNTRIES · 50+ PROJECTS',96,287,26,'#4B5058',.08)+`</svg>\n`;
if(s.includes('NaN'))throw Error('NaN');
fs.writeFileSync(A+'banner.svg',s);
for(const [w,f] of [[1280,A+'banner.png'],[2560,A+'banner@2x.png'],[320,path.join(__dirname,'proof320.png')]])
 fs.writeFileSync(f,new Resvg(s,{fitTo:{mode:'width',value:w}}).render().asPng());
