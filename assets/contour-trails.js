(()=>{'use strict';
const data=[
 {selector:'.atlas-section',position:'right',route:'M 1208 -7 C 1118 55 1229 95 1141 134 S 1078 231 1151 264 S 1082 304 1081 371 S 1152 432 1201 478',
  key:[[1141,134],[1151,264],[1081,371]]},
 {selector:'.timeline-section',position:'left',route:'M -19 -18 C 76 41 13 83 92 126 S 54 212 17 247 S 113 314 74 374 S 25 443 -12 458',
  key:[[92,126],[17,247],[74,374]]},
 {selector:'.lineage-section',position:'right',route:'M 1209 1 C 1109 63 1194 94 1097 141 S 1069 226 1147 237 S 1179 332 1111 374 S 1142 456 1211 493',
  key:[[1097,141],[1147,237],[1111,374]]},
 {selector:'.peoples-section',position:'right',route:'M 1208 -7 C 1118 55 1229 95 1141 134 S 1078 231 1151 264 S 1082 304 1081 371 S 1152 432 1201 478',
  key:[[1141,134],[1151,264],[1081,371]]},
 {selector:'.library-section',position:'left',route:'M -11 1 C 100 59 3 114 108 146 S 73 219 41 262 S 125 335 85 384 S 34 442 -12 473',
  key:[[108,146],[41,262],[85,384]]},
 {selector:'.sources',position:'right',route:'M 1215 -3 C 1143 39 1181 96 1111 138 S 1089 225 1162 250 S 1132 314 1126 360 S 1171 452 1214 480',
  key:[[1111,138],[1162,250],[1126,360]]}
];
const tags=(points)=>points.map(([x,y],i)=>{
 const s=i===1?10:7;
 return '<g data-terrain-point="'+i+'" style="--terrain-marker:0"><circle class="terrain-tool" cx="'+x+'" cy="'+y+'" r="'+(s+4)+'"/><path class="terrain-tool terrain-diamond" d="M '+x+' '+(y-s)+' L '+(x+s/2)+' '+y+' L '+x+' '+(y+s)+' L '+(x-s/2)+' '+y+' Z"/></g>';
}).join('');
const edge='M 1196 4 C 1187 33 1159 55 1169 78 S 1223 117 1200 153 S 1142 178 1138 229 S 1172 292 1157 319 S 1100 341 1113 382 S 1170 420 1205 451';
const contours=(side)=>'<g'+(side==='left'?' transform="translate(1200 0) scale(-1 1)"':'')+'>'+[0,12,25,39,55,72].map((x,i)=>'<path class="terrain-line" transform="translate('+(-x)+' '+(i*7)+')" d="'+edge+'"/>').join('')+'</g>';
const active=[];
for(const d of data){
 const section=document.querySelector(d.selector);if(!section)continue;
 const layer=document.createElement('div');
 layer.className='terrain-trail';layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<svg viewBox="0 0 1200 530" preserveAspectRatio="none" focusable="false">'+contours(d.position)+'<path class="terrain-route terrain-echo" transform="translate('+(d.position==='right'?-10:10)+' 8)" pathLength="1" d="'+d.route+'"/><path class="terrain-route" pathLength="1" d="'+d.route+'"/>'+tags(d.key)+'</svg>';
 section.classList.add('has-terrain');section.prepend(layer);
 active.push({section,layer,points:[...layer.querySelectorAll('[data-terrain-point]')],last:-1});
}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let pending=false;
const draw=()=>{
 pending=false;
 const vh=innerHeight||document.documentElement.clientHeight||1;
 for(const a of active){
  const r=a.section.getBoundingClientRect();
  const travel=Math.max(vh*.7, Math.min(vh*1.35, r.height*.7));
  const progress=motion.matches?1:Math.max(0,Math.min(1,(vh*.84-r.top)/travel));
  if(Math.abs(progress-a.last)<.006&&progress!==0&&progress!==1)continue;
  if(progress===a.last)continue;
  a.last=progress;a.layer.style.setProperty('--terrain-progress',progress.toFixed(3));
  a.points.forEach((point,i)=>point.style.setProperty('--terrain-marker',Math.max(0,Math.min(.78,(progress-[.21,.46,.7][i])*4)).toFixed(2)));
 }
};
const enqueue=()=>{if(!pending){pending=true;requestAnimationFrame(draw);}};
addEventListener('scroll',enqueue,{passive:true});
addEventListener('resize',enqueue,{passive:true});
motion.addEventListener?.('change',enqueue);enqueue();

// Join the original drawings with quiet engraved paths. The old paths are not reshaped.
const svgNS='http://www.w3.org/2000/svg', passages=document.createElementNS(svgNS,'svg');
passages.id='terrainPassages';passages.setAttribute('aria-hidden','true');passages.setAttribute('focusable','false');document.body.append(passages);
let layoutPending=false,flowPending=false,flows=[];
const fixed=x=>Math.round(x*10)/10;
const xy=(x,y)=>fixed(x)+' '+fixed(y);
const path=(c,d)=>'<path class="'+c+'" d="'+d+'"/>';
const tag=(x,y)=>'<g transform="translate('+xy(x,y)+')"><circle class="ink-rose" r="5.6"/>'+path('ink-spark','M 0 -3.2 Q .6 -.7 3.2 0 Q .6 .7 0 3.2 Q -.6 .7 -3.2 0 Q -.6 -.7 0 -3.2 Z')+'</g>';
function furniture(){
 const all=[];
 const sel='h1,h2,h3,h4,p,li,blockquote,figcaption,button,a,input,select,summary,label,.map-wrap,.tree-paper,.wood-sheet,.gene-sheet,.event-art,.event-list,.section-kicker,.eyebrow,.peoples-plate,.peoples-card';
 for(const el of document.querySelectorAll(sel)){
  if(el.closest('dialog,[hidden],header'))continue;
  const closed=el.closest('details:not([open])');
  if(closed&&!closed.querySelector(':scope > summary')?.contains(el))continue;
  const r=el.getBoundingClientRect();
  if(!r.width||!r.height||getComputedStyle(el).visibility!=='visible')continue;
  let pieces=[r];
  if(el.matches('p,li,h1,h2,h3,h4,figcaption,blockquote,.eyebrow,.section-kicker')&&!el.querySelector('button,input,select')){
   const range=document.createRange();range.selectNodeContents(el);
   const lines=[...range.getClientRects()].filter(t=>t.width>0&&t.height>0);
   if(lines.length)pieces=lines;
  }
  for(const q of pieces){const x=q.left+scrollX,y=q.top+scrollY;
   all.push({x,y,r:x+q.width,b:y+q.height});
  }
 }
 return all;
}
function cutouts(boxes,frame,sx=1,sy=1,extra=5){
 const holes=new Set();
 for(const q of boxes){
  const x=Math.max(frame.x,q.x-extra),r=Math.min(frame.r,q.r+extra),y=Math.max(frame.y,q.y-extra),b=Math.min(frame.b,q.b+extra);
  if(r<=x||b<=y)continue;
  holes.add('<rect x="'+fixed((x-frame.x)*sx)+'" y="'+fixed((y-frame.y)*sy)+'" width="'+fixed((r-x)*sx)+'" height="'+fixed((b-y)*sy)+'" fill="black" rx="3"/>');
 }
 return [...holes].join('');
}
function svgMask(id,w,h,holes){
 return '<defs><mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="'+w+'" height="'+h+'"><rect width="'+w+'" height="'+h+'" fill="white"/>'+holes+'</mask></defs>';
}
function place(){
 layoutPending=false;
 const width=document.documentElement.clientWidth,height=document.documentElement.scrollHeight,mobile=width<=680;
 passages.setAttribute('viewBox','0 0 '+width+' '+height);passages.style.height=height+'px';
 const boxes=furniture();
 const box=e=>{const r=e.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,r:r.right+scrollX,b:r.bottom+scrollY,w:r.width,h:r.height};};
 const chapters=active.map((a,i)=>{
  const svg=a.layer.querySelector('svg'),r=box(a.layer),section=box(a.section),d=data.find(z=>a.section.matches(z.selector));
  const maskId='terrainKeepText'+i;
  svg.querySelector('defs')?.remove();
  // Only test against furniture present in this drawing's vertical range.
  const mask=svgMask(maskId,1200,530,cutouts(boxes,r,1200/Math.max(1,r.w),530/Math.max(1,r.h),6));
  const group=svg.querySelector(':scope > .ink-original')||document.createElementNS(svgNS,'g');
  if(!group.parentNode){
   group.setAttribute('class','ink-original');while(svg.firstChild)group.append(svg.firstChild);svg.append(group);
  }
  svg.insertAdjacentHTML('afterbegin',mask);group.setAttribute('mask','url(#'+maskId+')');
  const normal=(x,y)=>[r.x+x/1200*r.w,r.y+y/530*r.h];
  return {r,section,d,first:normal(...d.key[0]),last:normal(...d.key[2])};
 });
 const glyphs=[],drawing=[], flowsMarkup=[];
 const margin=mobile?6:15;
 const edgeX=side=>side==='right'?width-margin:margin;
 function add(d){drawing.push(path('ink-way',d));flowsMarkup.push(path('ink-current',d));}
 function clearY(a,b){
  // Favour a band between editorial blocks; most boxes are far from this boundary.
  let best=a,bestScore=Infinity;
  for(let y=a;y<=b;y+=4){
   let score=Math.abs(y-(a+b)/2)*.21;
   for(const q of boxes)if(q.y-9<y&&q.b+9>y)score+=Math.max(0,Math.min(width-20,q.r)-Math.max(20,q.x));
   if(score<bestScore){bestScore=score;best=y;}
  }
  return best;
 }
 function across(from,to,y,i){
  const span=to-from, s=i%2?1:-1, wave=mobile?7:13;
  let d='M '+xy(from,y-18)+' C '+xy(from,y-5)+' '+xy(from+span*.07,y+s*wave)+' '+xy(from+span*.22,y+s*wave)+
    ' S '+xy(from+span*.46,y-s*wave)+' '+xy(from+span*.55,y-s*wave)+
    ' S '+xy(from+span*.83,y+s*wave*.65)+' '+xy(from+span*.92,y+s*wave*.47)+
    ' Q '+xy(to,y+s*wave*.34)+' '+xy(to,y+20);
  add(d);
  const x=from+span*.55,py=y-s*wave;
  glyphs.push(tag(x,py));
  drawing.push(path('ink-echo','M '+xy(x,py)+' Q '+xy(x+span*.08,py-15)+' '+xy(x+span*.13,py-6)));
 }
 function meander(x,y0,y1,side,i){
  if(y1-y0<18)return;
  const inward=side==='right'?-1:1, ripple=(mobile?5:15)*inward;
  let d='M '+xy(x,y0),y=y0;
  let count=Math.max(1,Math.round((y1-y0)/(mobile?520:690)));
  for(let j=0;j<count;j++){
   const h=(y1-y0)/count;
   const amp=ripple*(j%3===0?1.12:j%3===1?.60:.87);
   d+=' C '+xy(x,y+h*.14)+' '+xy(x+amp*1.72,y+h*.23)+' '+xy(x+amp,y+h*.43)+
      ' S '+xy(x,y+h*.71)+' '+xy(x,y+h);
   if((j+i)%2===0&&h>125){
    glyphs.push(tag(x+amp,y+h*.43));
    drawing.push(path('ink-echo','M '+xy(x+amp,y+h*.43)+' Q '+xy(x+amp*2.35,y+h*.47)+' '+xy(x+amp*1.5,y+h*.62)));
   }
   y+=h;
  }
  add(d);
 }
 for(let i=0;i<chapters.length;i++){
  const c=chapters[i],next=chapters[i+1],side=c.d.position,x=edgeX(side),[cx,cy]=c.last;
  const edgeJoin=cy+(mobile?55:82);
  add('M '+xy(cx,cy)+' C '+xy(cx,cy+18)+' '+xy(x,edgeJoin-26)+' '+xy(x,edgeJoin));
  let crossing=next?clearY(c.section.b-(mobile?34:58),next.section.y+(mobile?39:54)):Math.min(height-35,c.section.b-13);
  const n=next?edgeX(next.d.position):width*.77;
  if(!next||n!==x){
   meander(x,edgeJoin,crossing-18,side,i);across(x,n,crossing,i);
   if(next){
    const [nx,ny]=next.first;
    add('M '+xy(n,crossing+20)+' C '+xy(n,crossing+49)+' '+xy(nx,ny-22)+' '+xy(nx,ny));
   }
  }else if(next){
   const [nx,ny]=next.first,depart=Math.max(edgeJoin,ny-56);
   meander(x,edgeJoin,depart,side,i);add('M '+xy(x,depart)+' Q '+xy(x,ny-21)+' '+xy(nx,ny));
  }
 }
 const first=chapters[0];
 if(first){const h=document.querySelector('.hero'),top=h?box(h).b:first.section.y;
  add('M '+xy(width*.70,top-32)+' C '+xy(width*.84,top-38)+' '+xy(first.first[0],top+40)+' '+xy(...first.first));
 }
 const m=svgMask('passagesClear',width,height,cutouts(boxes,{x:0,y:0,r:width,b:height},1,1,7));
 passages.innerHTML=m+'<g mask="url(#passagesClear)">'+drawing.join('')+flowsMarkup.join('')+glyphs.join('')+'</g>';
 flows=[...passages.querySelectorAll('.ink-current')].map(e=>{
  const l=e.getTotalLength(),b=e.getBBox();return {e,l,y:b.y,b:b.y+b.height};
 });
 reveal();
}
function reveal(){
 flowPending=false;if(motion.matches)return;
 const look=scrollY+innerHeight*.66;
 for(const {e,l,y,b} of flows){
  const f=(look-y)/Math.max(80,b-y);
  if(f<-.15||f>1.17){e.style.display='none';continue;}
  e.style.display='';
  const r=Math.min(l,92),p=Math.max(0,Math.min(l-r,l*f-r*.50));
  e.style.strokeDasharray='0 '+p+' '+r+' '+l;
 }
}
const layout=()=>{if(!layoutPending){layoutPending=true;requestAnimationFrame(place);}};
const flow=()=>{if(!flowPending){flowPending=true;requestAnimationFrame(reveal);}};
addEventListener('scroll',flow,{passive:true});addEventListener('resize',layout,{passive:true});
motion.addEventListener?.('change',flow);
const ro=new ResizeObserver(layout);
for(const a of active)ro.observe(a.section);
const main=document.querySelector('main');
new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('svg,.terrain-trail,.map-wrap')))layout();})
 .observe(main,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','open']});
document.fonts?.ready.then(layout);layout();
})();
