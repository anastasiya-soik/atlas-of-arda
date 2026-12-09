(()=>{'use strict';
/* Original hand-drawn chapter curves. Their ends now join on one page-sized route. */
const chapters=[
 ['.atlas-section',1,'M 1208 -7 C 1118 55 1229 95 1141 134 S 1078 231 1151 264 S 1082 304 1081 371 S 1152 432 1201 478'],
 ['.timeline-section',-1,'M -19 -18 C 76 41 13 83 92 126 S 54 212 17 247 S 113 314 74 374 S 25 443 -12 458'],
 ['.lineage-section',1,'M 1209 1 C 1109 63 1194 94 1097 141 S 1069 226 1147 237 S 1179 332 1111 374 S 1142 456 1211 493'],
 ['.library-section',-1,'M -11 1 C 100 59 3 114 108 146 S 73 219 41 262 S 125 335 85 384 S 34 442 -12 473'],
 ['.sources',1,'M 1215 -3 C 1143 39 1181 96 1111 138 S 1089 225 1162 250 S 1132 314 1126 360 S 1171 452 1214 480']
].map(([selector,side,curve])=>({el:document.querySelector(selector),side,curve})).filter(c=>c.el);
if(!chapters.length)return;
const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
svg.id='atlasJourney';svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
document.body.append(svg);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let pending=false,dirty=true,route,glow,length,height,width,oldOffset=-1;
const clamp=(x,low,high)=>Math.max(low,Math.min(x,high));
const f=x=>+x.toFixed(1), pt=(x,y)=>f(x)+' '+f(y);
const p=(cls,d)=>'<path class="'+cls+'" d="'+d+'"/>';
const star=(x,y,s,rose=false)=>'<g class="journey-star" transform="translate('+pt(x,y)+')">'+
 p('star-core','M 0 '+(-s)+' Q '+(s*.18)+' '+(-s*.18)+' '+s+' 0 Q '+(s*.18)+' '+(s*.18)+' 0 '+s+' Q '+(-s*.18)+' '+(s*.18)+' '+(-s)+' 0 Q '+(-s*.18)+' '+(-s*.18)+' 0 '+(-s)+' Z')+
 (rose?'<circle r="'+f(s*1.52)+'"/>'+p('star-needle','M '+pt(-s*.8,-s*.8)+' L '+pt(s*.8,s*.8)+' M '+pt(s*.8,-s*.8)+' L '+pt(-s*.8,s*.8)):'')+'</g>';
const join=(a,b,i,offset=0)=>{
 const y=a[1]+offset,v=b[1]+offset,h=b[0]-a[0],x=a[0],dy=v-y;
 // Rounded banks and a broad asymmetric bend, with vertical tangents at each seam.
 const bend=(i%2?.24:-.18)*Math.min(dy,90);
 const m=y+dy*.5, l=y+dy*.24, r=y+dy*.76;
 return ' C '+pt(clamp(x+(a[2]||0)*dy*.19,2,width-2),y+dy*.19)+' '+pt(x+h*.045,l-bend)+' '+pt(x+h*.20,l-bend)+
        ' C '+pt(x+h*.355,l-bend)+' '+pt(x+h*.365,m+bend)+' '+pt(x+h*.54,m+bend)+
        ' C '+pt(x+h*.715,m+bend)+' '+pt(x+h*.78,r)+' '+pt(x+h*.90,r)+
        ' C '+pt(x+h*.975,r)+' '+pt(clamp(b[0]-(b[2]||0)*dy*.10,2,width-2),v-dy*.10)+' '+pt(b[0],v);
};
function clearForeground(){
 // Keep the decorative layer off actual foreground surfaces, even after filters reflow the page.
 const selectors='h1,h2,h3,h4,p,li,blockquote,figcaption,button,a,input,select,summary,label,.map-wrap,.tree-paper,.wood-sheet,.gene-sheet,.event-art,.event-persons,.era-toggle,.era-tabs,.lib-card,.library-card,.event-list,.section-kicker,.eyebrow';
 const seen=new Set(),holes=[];
 const sx=scrollX,sy=scrollY, art=svg.querySelector('.journey-art');
 for(const el of document.querySelectorAll(selectors)){
  if(el.closest('dialog,[hidden],header'))continue;
  const closed=el.closest('details:not([open])');
  if(closed&&!closed.querySelector(':scope > summary')?.contains(el))continue;
  const r=el.getBoundingClientRect();const style=getComputedStyle(el);
  if(!r.width||!r.height||style.visibility!=='visible')continue;
  let rects=[r];
  if(el.matches('p,li,h1,h2,h3,h4,figcaption,blockquote,.eyebrow,.section-kicker')&&!el.querySelector('button,input,select')){
   const range=document.createRange();range.selectNodeContents(el);
   const lines=[...range.getClientRects()].filter(t=>t.width>0&&t.height>0);
   if(lines.length)rects=lines;
  }
  for(const t of rects){
   const x=f(Math.max(0,t.left+sx-7)),y=f(Math.max(0,t.top+sy-6));
   const w=f(Math.min(width-x,t.right+sx+7-x)),h=f(t.bottom+sy+6-y);
   if(w<=0||h<=0)continue;
   const key=[x,y,w,h].join(' ');if(seen.has(key))continue;seen.add(key);
   holes.push('<rect class="journey-clear" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="black"/>');
  }
 }
 const defs=document.createElementNS(ns,'defs');
 defs.innerHTML='<mask id="journeyForeground" maskUnits="userSpaceOnUse" x="0" y="0" width="'+width+'" height="'+height+'"><rect width="'+width+'" height="'+height+'" fill="white"/>'+holes.join('')+'</mask>';
 svg.prepend(defs);art.setAttribute('mask','url(#journeyForeground)');
}
function build(){
 dirty=false;oldOffset=-1;
 width=document.documentElement.clientWidth;height=document.documentElement.scrollHeight;
 svg.setAttribute('viewBox','0 0 '+width+' '+height);svg.style.height=height+'px';
 const mobile=width<700, pad=mobile?6:11, amplitude=mobile?.052:clamp(width/2850,.17,.60);
 const ornaments=[],forks=[],contours=[],ends=[];
 const sideX=(v,right)=>right?width-pad+(v-1208)*amplitude:pad+(v+19)*amplitude;
 const box=el=>{const r=el.getBoundingClientRect();return [r.top+scrollY,r.bottom+scrollY];};
 const hero=document.querySelector('.hero'), heroBottom=hero?box(hero)[1]:box(chapters[0].el)[0];
 const sections=chapters.map(({el,side,curve},i)=>{
  const [a,b]=box(el);
  const coords=[...curve.matchAll(/(-?\d+) (-?\d+)/g)];
  const min=+coords[0][2],max=+coords.at(-1)[2];
  const first=el.querySelector('.section-head,h2');
  const labelTop=first?box(first)[0]:a+50;
  const start=a+clamp(labelTop-a-9,mobile?17:24,mobile?29:45);
  const end=b-(mobile?40:70);
  const tr=(x,y)=>[clamp(sideX(x,side===1),pad,width-pad),start+(y-min)/(max-min)*Math.max(1,end-start)];
  const xy=coords.map(c=>tr(+c[1],+c[2]));
  const firstPt=xy[0],lastPt=xy.at(-1),firstHandle=xy[1],lastHandle=xy.at(-2);
  const slope=(a,b)=>clamp((b[0]-a[0])/Math.max(1,b[1]-a[1]),-.42,.42);
  return {d:curve.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>pt(...tr(+x,+y))),
   start:[...firstPt,slope(firstPt,firstHandle)],end:[...lastPt,slope(lastHandle,lastPt)],side,i};
 });
 const opening=[width*(mobile?.68:.53),heroBottom-(mobile?32:77)];
 let d='M '+pt(...opening)+join(opening,sections[0].start,1);
 ornaments.push(star(...opening,mobile?4:6,true));
 for(const section of sections){
  const i=section.i,pre=sections[i-1];
  if(pre){
   d+=join(pre.end,section.start,i);
   // Only small contour fragments at the crossings: no repeated frame around chapters.
   if(!mobile){
    const x=pre.end[0],y=pre.end[1],dx=section.start[0]-x,dy=section.start[1]-y;
    const lace='M '+pt(x+dx*.17,y+dy*.53)+' C '+pt(x+dx*.30,y+dy*.82)+' '+pt(x+dx*.34,y+dy*1.04)+' '+pt(x+dx*.47,y+dy*.74)+
      ' S '+pt(x+dx*.56,y+dy*.25)+' '+pt(x+dx*.67,y+dy*.30);
    contours.push(p('journey-lace',lace));
   }
   ends.push({from:pre.end,to:section.start,style:i});
  }
  d+=section.d.replace(/^M [^A-Z]+/,'');
 }
 const end=sections.at(-1).end,footer=[width*(mobile?.72:.58),Math.min(height-26,end[1]+(mobile?83:130))];
 d+=join(end,footer,sections.length);
 ornaments.push(star(...footer,mobile?4:7,true));
 // Measure the exact joined route to place forks on it, not approximate parallel paths.
 svg.innerHTML=p('journey-main',d);
 route=svg.firstElementChild;length=route.getTotalLength();
 function pointAtY(y){
  let a=0,b=length;
  for(let n=0;n<18;n++){const m=(a+b)/2;if(route.getPointAtLength(m).y<y)a=m;else b=m;}
  return route.getPointAtLength((a+b)/2);
 }
 for(const {start,end,side,i,d:curve} of sections){
  const dir=-side, span=end[1]-start[1], marks=span>1850?[.18,.44,.67,.87]:[.22,.55,.78];
  marks.forEach((n,j)=>{
   const {x,y}=pointAtY(start[1]+span*n);
   const wide=(mobile?[5,9,6,9]:[19,39,23,36])[(i+j)%4],rise=mobile?44:69;
   const ex=clamp(x+dir*wide,pad,width-pad), ey=y+rise*(j%2?1.13:.8);
   const fork='M '+pt(x,y)+' C '+pt(x-dir*wide*.1,y+rise*.28)+' '+pt(x+dir*wide*.52,y+rise*.49)+' '+pt(x+dir*wide*.62,y+rise*.42)+' S '+pt(ex-dir*wide*.12,ey-rise*.13)+' '+pt(ex,ey);
   forks.push(p('journey-fork',fork));
   if(!mobile||j===1){const tx=clamp(ex+dir*wide*.45,pad,width-pad);
    forks.push(p('journey-thread','M '+pt(x+dir*wide*.62,y+rise*.42)+' Q '+pt(ex-dir*wide*.14,y+rise*.19)+' '+pt(tx,y+rise*.13)));
    ornaments.push(star(tx,y+rise*.13,mobile?2.3:3));
   }
   ornaments.push(star(x,y,mobile?3:4.7,false),star(ex,ey,mobile?3.6:6,j===1));
  });
  const seg=(gap,i)=>curve.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>pt(clamp(+x+dir*gap,pad,width-pad),+y+(i+1)*5));
  (mobile?[4]:[7,13,22]).forEach((gap,k)=>contours.push(p('journey-contour',seg(gap,k))));
 }
 for(const {from,to,style} of ends){
  const {x,y}=pointAtY(from[1]+(to[1]-from[1])*.49);
  const shift=style%2?-1:1;
  ornaments.push(star(x,y,mobile?5:7,true),star(x+shift*(mobile?18:32),y-13,mobile?2.4:3.4),star(x-shift*(mobile?21:48),y+17,mobile?2:2.8));
  const dx=(mobile?42:116)*shift, lift=mobile?10:17;
  forks.push(p('journey-thread','M '+pt(x,y)+' C '+pt(x+dx*.27,y)+' '+pt(x+dx*.43,y-lift)+' '+pt(x+dx*.70,y-lift)+' Q '+pt(x+dx*.89,y-lift)+' '+pt(x+dx,y-lift*.57)));
  ornaments.push(star(x+dx,y-lift*.57,mobile?2.1:3.3));
 }
 svg.innerHTML='<g class="journey-art">'+contours.join('')+forks.join('')+p('journey-halo',d)+p('journey-main',d)+p('journey-pulse',d)+ornaments.join('')+'</g>';
 clearForeground();
 route=svg.querySelector('.journey-main');glow=svg.querySelector('.journey-pulse');
}
function redraw(){
 pending=false;if(dirty)build();
 if(reduce.matches){glow.style.opacity=0;return;}
 const y=scrollY+innerHeight*.50;
 let a=0,b=length;
 for(let n=0;n<15;n++){const m=(a+b)/2;if(route.getPointAtLength(m).y<y)a=m;else b=m;}
 const lead=clamp((a+b)/2,0,length), pulse=Math.min(310,innerHeight*.38);
 const offset=Math.max(0,lead-pulse*.63);
 if(Math.abs(oldOffset-offset)<1)return;
 oldOffset=offset;
 const head=Math.min(length,offset+pulse),tail=Math.max(0,offset-pulse*.38);
 glow.style.strokeDasharray=[0,tail,Math.max(0,head-tail),length].join(' ');
 glow.style.opacity=clamp((y-(route.getPointAtLength(0).y-130))/200,0,.92);
}
const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(redraw);}};
const invalidate=()=>{dirty=true;schedule();};
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',invalidate,{passive:true});
reduce.addEventListener?.('change',invalidate);
const observer=new ResizeObserver(invalidate);
chapters.forEach(({el})=>observer.observe(el));const main=document.querySelector('main');observer.observe(main);
const foreground=new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('svg,.map-wrap')))invalidate();});
foreground.observe(main,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','open']});
document.fonts?.ready.then(invalidate);
schedule();
})();
