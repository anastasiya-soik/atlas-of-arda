(()=>{'use strict';
/* The ends of each tile share a tangent; repeating them never breaks the route at a chapter. */
const route='M 85 0 C 85 63 77 103 63 158 S 68 237 88 284 S 88 364 64 411 S 61 509 88 557 S 94 632 77 680 S 85 753 85 800';
const edge='M 100 0 C 100 63 90 104 79 158 S 85 236 104 284 S 107 365 81 410 S 79 509 103 556 S 107 631 92 679 S 100 753 100 800';
const ticks=[[63,158],[64,411],[88,557]];
const contours=()=>[0,-6,-12,-19,-27,-34].map(x=>'<path class="terrain-line" transform="translate('+x+' 0)" d="'+edge+'"/>').join('');
const markers=()=>ticks.map(([x,y],i)=>{
 const s=i===1?8:6;
 return '<g><circle class="terrain-tool" cx="'+x+'" cy="'+y+'" r="'+(s+4)+'"/><path class="terrain-tool terrain-diamond" d="M '+x+' '+(y-s)+' L '+(x+s/2)+' '+y+' L '+x+' '+(y+s)+' L '+(x-s/2)+' '+y+' Z"/></g>';
}).join('');
const make=(isTrace)=>{
 const rail=document.createElement('div');
 rail.id=isTrace?'atlasTrailRail':'atlasTrailEcho';
 rail.className='terrain-rail '+(isTrace?'is-trace':'is-echo');
 rail.setAttribute('aria-hidden','true');
 const one=contours()+(isTrace?'<path class="terrain-route" d="'+route+'"/>'+markers():'<path class="terrain-route terrain-echo" d="'+route+'"/>');
 rail.innerHTML='<svg viewBox="0 0 112 1600" preserveAspectRatio="none" focusable="false"><g>'+one+'</g><g transform="translate(0 800)">'+one+'</g></svg>';
 document.body.append(rail);return rail;
};
const rails=[make(true),make(false)];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let pending=false,oldTile=0,oldPhase=NaN,oldFade=NaN;
const draw=()=>{
 pending=false;
 const vh=innerHeight||document.documentElement.clientHeight||1;
 const y=window.scrollY||document.documentElement.scrollTop||0;
 const tile=Math.ceil(vh+145);
 const phase=motion.matches?0:Math.round((y*.46)%tile);
 const fade=motion.matches? .82 : Math.max(0,Math.min(.86,(y-vh*.28)/(vh*.55)));
 if(tile===oldTile&&phase===oldPhase&&fade===oldFade)return;
 for(const rail of rails){
  if(tile!==oldTile)rail.style.setProperty('--terrain-height',2*tile+'px');
  if(phase!==oldPhase)rail.style.setProperty('--terrain-shift',-phase+'px');
  if(fade!==oldFade)rail.style.setProperty('--terrain-visibility',fade.toFixed(3));
 }
 oldTile=tile;oldPhase=phase;oldFade=fade;
};
const enqueue=()=>{if(!pending){pending=true;requestAnimationFrame(draw);}};
addEventListener('scroll',enqueue,{passive:true});
addEventListener('resize',enqueue,{passive:true});
motion.addEventListener?.('change',enqueue);enqueue();
})();
