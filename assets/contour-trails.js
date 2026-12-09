(()=>{'use strict';
/* Earlier chapter paths, curved exactly as drawn, with a matching join below. */
const patterns={
 right:{
  transform:'translate(-1056 7)',
  route:'M 1208 -7 C 1118 55 1229 95 1141 134 S 1078 231 1151 264 S 1082 304 1081 371 S 1152 432 1201 478 C 1223 506 1240 532 1208 553',
  edge:'M 1196 4 C 1187 33 1159 55 1169 78 S 1223 117 1200 153 S 1142 178 1138 229 S 1172 292 1157 319 S 1100 341 1113 382 S 1170 420 1205 451 C 1224 480 1223 531 1196 564',
  points:[[1141,134],[1151,264],[1081,371]]},
 left:{
  transform:'translate(29 18)',
  route:'M -19 -18 C 76 41 13 83 92 126 S 54 212 17 247 S 113 314 74 374 S 25 443 -12 458 C -32 484 -48 522 -19 542',
  edge:'M -7 -12 C 14 29 59 41 56 89 S 3 143 49 177 S 90 223 73 263 S 110 302 97 350 S 37 409 22 447 C 8 481 -44 520 -7 548',
  points:[[92,126],[17,247],[74,374]]}
};
const marks=points=>points.map(([x,y],i)=>{
 const s=i===1?10:7;
 return '<g><circle class="terrain-tool" cx="'+x+'" cy="'+y+'" r="'+(s+4)+'"/><path class="terrain-tool terrain-diamond" d="M '+x+' '+(y-s)+' L '+(x+s/2)+' '+y+' L '+x+' '+(y+s)+' L '+(x-s/2)+' '+y+' Z"/></g>';
}).join('');
const make=(isTrace)=>{
 const rail=document.createElement('div'),c=isTrace?patterns.right:patterns.left,dr=isTrace?-1:1;
 rail.id=isTrace?'atlasTrailRail':'atlasTrailEcho';rail.className='terrain-rail '+(isTrace?'is-trace':'is-echo');rail.setAttribute('aria-hidden','true');
 const contours=[0,12,25,39,55,72].map((x,i)=>'<path class="terrain-line" transform="translate('+(x*dr)+' '+(i*7)+')" d="'+c.edge+'"/>').join('');
 const one='<g transform="'+c.transform+'">'+contours+'<path class="terrain-route terrain-echo" transform="translate('+(dr*10)+' 8)" d="'+c.route+'"/><path class="terrain-route" d="'+c.route+'"/>'+marks(c.points)+'</g>';
 rail.innerHTML='<svg viewBox="0 0 185 1120" preserveAspectRatio="none" focusable="false"><g>'+one+'</g><g transform="translate(0 560)">'+one+'</g></svg>';
 document.body.append(rail);return rail;
};
const rails=[make(true),make(false)];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let pending=false,oldTile=0,oldPhase=NaN,oldFade=NaN,lastY=0,disarm=0;
const draw=()=>{
 pending=false;
 const vh=innerHeight||document.documentElement.clientHeight||1;
 const y=window.scrollY||document.documentElement.scrollTop||0;
 const tile=Math.ceil(vh+135);
 const phase=motion.matches?0:Math.round((y*.72)%tile);
 const fade=motion.matches?.8:Math.max(0,Math.min(.88,(y-vh*.23)/(vh*.47)));
 const intensity=motion.matches?0:Math.min(.19,Math.abs(y-lastY)/550*.19);
 lastY=y;
 if(intensity>.01){
  clearTimeout(disarm);
  disarm=setTimeout(()=>rails.forEach(rail=>rail.style.setProperty('--terrain-scroll','0')),145);
 }
 for(const rail of rails){
  if(tile!==oldTile)rail.style.setProperty('--terrain-height',2*tile+'px');
  if(phase!==oldPhase)rail.style.setProperty('--terrain-shift',-phase+'px');
  if(fade!==oldFade)rail.style.setProperty('--terrain-visibility',fade.toFixed(3));
  if(intensity>.01)rail.style.setProperty('--terrain-scroll',intensity.toFixed(3));
 }
 oldTile=tile;oldPhase=phase;oldFade=fade;
};
const enqueue=()=>{if(!pending){pending=true;requestAnimationFrame(draw);}};
addEventListener('scroll',enqueue,{passive:true});addEventListener('resize',enqueue,{passive:true});
motion.addEventListener?.('change',enqueue);enqueue();
})();
