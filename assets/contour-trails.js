(()=>{'use strict';
const data=[
 {selector:'.atlas-section',position:'right',route:'M 1208 -7 C 1118 55 1229 95 1141 134 S 1078 231 1151 264 S 1082 304 1081 371 S 1152 432 1201 478',
  key:[[1141,134],[1151,264],[1081,371]]},
 {selector:'.timeline-section',position:'left',route:'M -19 -18 C 76 41 13 83 92 126 S 54 212 17 247 S 113 314 74 374 S 25 443 -12 458',
  key:[[92,126],[17,247],[74,374]]},
 {selector:'.lineage-section',position:'right',route:'M 1209 1 C 1109 63 1194 94 1097 141 S 1069 226 1147 237 S 1179 332 1111 374 S 1142 456 1211 493',
  key:[[1097,141],[1147,237],[1111,374]]},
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
})();
