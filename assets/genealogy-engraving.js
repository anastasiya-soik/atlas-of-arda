/* Original woodcut-style drawings built from the atlas's actual relationship records. */
const atlasEngraving=(()=>{
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=s=>[...String(s)].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
const cap=(x,a,b)=>Math.max(a,Math.min(b,x));
const num=n=>(Math.round(n*10)/10);
const mean=list=>list.reduce((a,b)=>a+b,0)/Math.max(1,list.length);
function measure(f,people,links,mode){
 const cfg=mode==='compact'?{w:330,h:76,nodeW:141,gap:9,pad:16,space:126,font:20,dateFont:12}:mode==='slim'?{w:427,h:78,nodeW:177,gap:12,pad:22,space:129,font:20.8,dateFont:12.5}:mode==='middle'?{w:750,h:77,nodeW:172,gap:20,pad:31,space:123,font:20.8,dateFont:12.5}:{w:1110,h:76,nodeW:180,gap:21,pad:39,space:116,font:22,dateFont:13};
 const nodes=[...new Set(f.members)].filter(key=>people[key]);
 const have=new Set(nodes),ord=new Map(nodes.map((x,i)=>[x,i])), seen=new Set(), own=[];
 for(const raw of links){
  if(!have.has(raw.from)||!have.has(raw.to)||raw.from===raw.to||!['parent','spouse','descendant'].includes(raw.kind))continue;
  const direction=raw.kind==='spouse'?[raw.from,raw.to].sort():[raw.from,raw.to],key=[raw.kind,...direction].join('|');
  if(!seen.has(key)){seen.add(key);own.push(raw);}
 }
 const family=own.filter(e=>e.kind==='parent');
 const parents=new Map(nodes.map(id=>[id,[]])),children=new Map(nodes.map(id=>[id,[]]));
 for(const e of family){parents.get(e.to).push(e.from);children.get(e.from).push(e.to);}
 const levels=new Map(nodes.map(id=>[id,0])), pending=new Map(nodes.map(id=>[id,parents.get(id).length]));
 const queue=nodes.filter(id=>!pending.get(id)), processed=new Set();
 for(let i=0;i<queue.length;i++){
  const id=queue[i];processed.add(id);
  for(const child of children.get(id)){
   levels.set(child,Math.max(levels.get(child),levels.get(id)+1));
   const left=pending.get(child)-1;pending.set(child,left);if(!left)queue.push(child);
  }
 }
 const depth=id=>levels.get(id)||0;
 const numLevels=Math.max(0,...nodes.map(depth))+1, ranks=Array.from({length:numLevels},()=>[]);
 nodes.forEach(id=>ranks[depth(id)].push(id));
 const maxRow=Math.max(2,Math.floor((cfg.w-2*cfg.pad+cfg.gap)/(cfg.nodeW+cfg.gap)));
 const pos=new Map(), familiesByLeaf=new Map(), parentMass=new Map();
 function mass(id,path=new Set()){
  if(parentMass.has(id))return parentMass.get(id);
  if(path.has(id))return 1;
  const current=new Set(path).add(id);
  const x=1+children.get(id).reduce((a,c)=>a+mass(c,current),0);
  parentMass.set(id,Math.min(999,x));return Math.min(999,x);
 }
 const roots=nodes.filter(id=>parents.get(id).length===0);
 roots.forEach(id=>mass(id));
 let primary=f.root;
 if(!roots.includes(primary)&&roots.length)primary=[...roots].sort((a,b)=>mass(b)-mass(a)||ord.get(a)-ord.get(b))[0];
 const spine=new Set();let cursor=primary;
 while(cursor&&!spine.has(cursor)){spine.add(cursor);cursor=[...children.get(cursor)].sort((a,b)=>mass(b)-mass(a)||ord.get(a)-ord.get(b))[0];}
 let shelf=0;
 for(let generation=0;generation<ranks.length;generation++){
  const group=ranks[generation];
  const alignment=id=>{
   const known=parents.get(id).map(v=>pos.get(v)?.x).filter(Number.isFinite);
   if(known.length)return mean(known);
   return cfg.w*.5+(ord.get(id)-(nodes.length-1)/2)*.75;
  };
  group.sort((a,b)=>alignment(a)-alignment(b)||ord.get(a)-ord.get(b));
  if(generation===0&&group.includes(primary)){group.splice(group.indexOf(primary),1);group.splice(Math.floor(Math.min(maxRow,group.length+1)/2),0,primary);}
  const rows=Math.ceil(group.length/maxRow);
  for(let ix=0;ix<rows;ix++){
   const row=group.slice(ix*maxRow,(ix+1)*maxRow);
   const count=row.length,step=cfg.nodeW+cfg.gap;
   const mid=count===1&&generation===0?cfg.w*.5:cap(mean(row.map(alignment)),cfg.pad+cfg.nodeW/2+(count-1)*step/2,cfg.w-cfg.pad-cfg.nodeW/2-(count-1)*step/2);
   for(let j=0;j<count;j++){
    const id=row[j],shift=count===1?(hash(id)%17-8)*.7:0;
    const x=cap(mid+(j-(count-1)/2)*step+shift,cfg.pad+cfg.nodeW/2,cfg.w-cfg.pad-cfg.nodeW/2);
    pos.set(id,{x,y:-shelf*cfg.space-(hash(id)%9-4)*.7,depth:generation});
    familiesByLeaf.set(id,generation);
   }
   shelf++;
  }
 }
 const top=117+(shelf-1)*cfg.space, height=top+145;
 for(const v of pos.values())v.y+=top;
 return {cfg,nodes,pos,links:own,children,parents,roots,spine,primary,top,height,processed,levels,mass};
}
const pt=(p,q,r,s,t)=>{
 const u=1-t;return [u*u*u*p[0]+3*u*u*t*q[0]+3*u*t*t*r[0]+t*t*t*s[0],u*u*u*p[1]+3*u*u*t*q[1]+3*u*t*t*r[1]+t*t*t*s[1]];
};
function leaf(x,y,angle,size,k){
 return '<path class="wood-leaf tone-'+k%4+'" transform="translate('+num(x)+' '+num(y)+') rotate('+num(angle)+') scale('+num(size)+')" d="M0 0Q-7-8 0-22Q7-10 0 0Z M0-2v-15"/>';
}
function branch(p,q,r,s,thick,seed,{spray=true,root=false}={}){
 const left=[],right=[],ribs=[],leafs=[];
 for(let i=0;i<=12;i++){
  const t=i/12, coords=pt(p,q,r,s,t),prev=pt(p,q,r,s,Math.max(0,t-.021)),next=pt(p,q,r,s,Math.min(1,t+.021));
  const dx=next[0]-prev[0],dy=next[1]-prev[1],hyp=Math.hypot(dx,dy)||1;
  const amp=thick*(1-.83*t)*(1+Math.sin(t*21+seed%13)*.11),ox=-dy/hyp*amp,oy=dx/hyp*amp;
  left.push(num(coords[0]+ox)+' '+num(coords[1]+oy));right.push(num(coords[0]-ox)+' '+num(coords[1]-oy));
  if(i>=2&&i<=10&&thick>4&&(i+seed)%2===0)ribs.push('M'+num(coords[0]+ox*.06)+' '+num(coords[1]+oy*.06)+'q'+num(ox*.9)+' '+num(oy*.9)+' '+num(ox*.7+dx*.38)+' '+num(oy*.7+dy*.38));
  if(spray&&i>4&&i<11&&(i+seed)%2===0){
   const side=(i+seed)%3===0?1:-1,S=side*(8+(seed+i)%9),lx=coords[0]+(-dy/hyp)*S,ly=coords[1]+dx/hyp*S;
   leafs.push('<path class="wood-twig" d="M'+num(coords[0])+' '+num(coords[1])+'Q'+num((lx+coords[0])/2)+' '+num(ly+5)+' '+num(lx)+' '+num(ly)+'"/>');
   leafs.push(leaf(lx,ly,side*-44+seed%30,.45+(i+seed)%5*.10,seed+i));
  }
 }
 return '<path class="wood-limb'+(root?' wood-root':'')+'" d="M'+left.join('L')+'L'+right.reverse().join('L')+'Z"/><path class="wood-grain" d="'+ribs.join(' ')+'"/>'+leafs.join('');
}
function draw(layout,people,selected,brief,namespace,locale){
 const en=locale==='en', {cfg,nodes,pos,links,children,roots,spine,height,top,primary,processed}=layout, {w,h,nodeW,font}=cfg;
 const desc=en?'Read from the roots upwards. Solid branches show parent and child. Dotted links show spouses; dashed links show more distant descent. The text view lists exact relationships.':'Читай от корней вверх. Сплошные ветви соединяют родителей и детей, точки обозначают супругов, штрихи показывают дальнее родство. Текстовый вид перечисляет точные связи.';
 const label=en?'Illustrated family tree':'Родословное древо в виде гравюры';
 const prefix=esc(namespace), familyEdges=[], nearEdges=[], ornaments=[], ground=[], marks=[];
 const nx=x=>num(x);
 for(const e of links){
  const a=pos.get(e.from),b=pos.get(e.to);if(!a||!b)continue;
  const seed=hash(e.from+'/'+e.to),dx=b.x-a.x,dy=b.y-a.y, straight=e.kind==='parent'&&processed.has(e.from)&&processed.has(e.to)&&b.y<a.y;
  if(straight){
   const size=spine.has(e.to)&&spine.has(e.from)?Math.max(6,18-a.depth*1.04):Math.max(2.4,6-a.depth*.21),wave=(seed%45-22)*.6;
   const p=[a.x,a.y-h*.27],s=[b.x,b.y+h*.31],span=Math.abs(s[1]-p[1]),turn=Math.sign(dx||wave||1);
   const q=[p[0]+dx*.12+wave+turn*10,p[1]-span*.46],r=[s[0]-dx*.14-wave+turn*6,s[1]+span*.39];
   familyEdges.push('<g data-eng-edge="parent" aria-hidden="true">'+branch(p,q,r,s,size,seed)+'</g>');
  }else if(e.kind==='spouse'||e.kind==='descendant'||e.kind==='parent'){
   const same=Math.abs(dy)<h+14, sign=Math.sign(dx)||1;
   const p=same?[a.x+sign*nodeW*.36,a.y]:[a.x,a.y-h*.21],s=same?[b.x-sign*nodeW*.36,b.y]:[b.x,b.y+h*.24];
   const edge=e.kind==='spouse'?'spouse':e.kind==='parent'?'uncertain':'descendant';
   const arch=same?Math.min(a.y,b.y)-h*.75:Math.min(p[1],s[1])+Math.abs(s[1]-p[1])*.38;
   const title=(edge==='spouse'?(en?'Spouses':'Супруги'):edge==='descendant'?(en?'Distant descent':'Дальнее родство'):(en?'Recorded parental link':'Связь из источника'))+' · '+people[e.from].name+' / '+people[e.to].name;
   nearEdges.push('<path data-eng-edge="'+edge+'" class="engraved-relation '+edge+'" d="M'+p.map(nx).join(' ')+'C'+[p[0]+dx*.25,arch,s[0]-dx*.25,arch,s[0],s[1]].map(nx).join(' ')+'"><title>'+esc(title)+'</title></path>');
  }
 }
 for(const id of roots){
  const a=pos.get(id),seed=hash(id),main=id===primary, soil=top+69, rootX=a.x+(seed%17-8)*.9;
  const endY=Math.min(main?Math.max(a.y+68,soil):a.y+68,height-32);
  ground.push('<g data-eng-root="'+esc(id)+'" aria-hidden="true">');
  ground.push(branch([rootX,endY],[a.x+12,a.y+44],[a.x-8,a.y+h*.48],[a.x,a.y+h*.32],main?21:8,seed,{spray:false,root:true}));
  for(let j=0;j<(main?6:3);j++){
   const side=j%2?1:-1, reach=(main?33:15)+j*(main?9:6),tx=cap(rootX+side*reach,11,w-11),yy=endY+14+(j%3)*5;
   ground.push(branch([rootX,endY-4],[rootX+side*10,yy-3],[tx-side*13,yy+3],[tx,yy],main?5.6:2.9,seed+j,{spray:false,root:true}));
  }
  ground.push('</g>');
 }
 for(const id of nodes){
  const a=pos.get(id);if(children.get(id).length)continue;
  const seed=hash(id),startY=a.y-h/2+3;
  for(let j=0;j<3;j++){
   const dx=(j-1)*(cfg.w<480?13:18)+(seed%8-4),dy=23+((seed+j)%3)*7,x=cap(a.x+dx,16,w-16),y=startY-dy;
   ornaments.push('<path class="wood-twig" d="M'+nx(a.x)+' '+nx(startY)+'Q'+nx(a.x+dx*.08)+' '+nx(y+3)+' '+nx(x)+' '+nx(y)+'"/>');
   ornaments.push(leaf(x,y,30*(j-1),.63+(seed+j)%3*.13,seed+j));
  }
 }
 function lines(str){
  const max=Math.floor(nodeW/(font*.55));const result=[];let current='';
  for(const word of String(str).split(/\s+/)){
   if(!current||Array.from(current+' '+word).length<=max)current=current?current+' '+word:word;
   else{result.push(current);current=word;}
  }
  if(current)result.push(current);
  return result;
 }
 const cards=nodes.map(id=>{
  const a=pos.get(id),who=people[id],line=lines(who.name),date=brief(id,true).replace(/Летоисчисление Шира/gu,'Л. Ш.').replace(/Shire Reckoning/gu,'S.R.'),active=id===selected;
  const showDate=Boolean(date&&line.length<=2), len=Math.max(...line.map(v=>Array.from(v).length),1);
  const nameSize=Math.min(font,(nodeW-16)/(len*.56),line.length>=3?(h-11)/(line.length+0.1):line.length===2?font*.89:font);
  const step=nameSize*.98, spacing=(line.length-1)*step, first=-spacing/2+(showDate?-7:2)+nameSize*.18;
  const text=line.map((v,i)=>'<tspan x="0" y="'+nx(first+i*step)+'">'+esc(v)+'</tspan>').join('');
  const dateSize=Math.min(cfg.dateFont,(nodeW-16)/(Math.max(1,Array.from(date).length)*.56));
  const d=showDate?'<text class="wood-date" style="font-size:'+nx(dateSize)+'px" x="0" y="'+nx(h/2-9)+'">'+esc(date)+'</text>':'';
  return '<g class="wood-person" transform="translate('+nx(a.x)+' '+nx(a.y)+')" tabindex="0" role="button" aria-label="'+esc(who.name)+'" aria-pressed="'+active+'" data-tree-node="'+esc(id)+'" data-person="'+esc(id)+'"><rect class="wood-label" x="'+(-nodeW/2)+'" y="'+(-h/2)+'" width="'+nodeW+'" height="'+h+'" rx="4"/><path class="wood-corner" d="M'+(-nodeW/2+8)+' '+(-h/2+6)+'h9m-9 0v7m'+(nodeW-16)+' '+(h-13)+'h-9m9 0v-7"/><text class="wood-name" style="font-size:'+nx(nameSize)+'px">'+text+'</text>'+d+'</g>';
 }).join('');
 const foot=height-14,caption=esc(en?'ROOTS · EARLIEST RECORDED KIN':'КОРНИ · СТАРШИЕ ИЗВЕСТНЫЕ РОДЫ');
 return '<div class="gene-tree-sheet botanical-sheet"><svg class="botanical-engraving" width="'+w+'" height="'+height+'" viewBox="0 0 '+w+' '+height+'" aria-label="'+esc(label)+'"><desc>'+esc(desc)+'</desc>'+
 '<defs><pattern id="'+prefix+'-ink-dot" width="13" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="5" r=".55" fill="#765238" opacity=".22"/><circle cx="10" cy="9" r=".42" fill="#765238" opacity=".16"/></pattern><linearGradient id="'+prefix+'-sheet" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f6e8cd"/><stop offset=".52" stop-color="#efdbb7"/><stop offset="1" stop-color="#e4cba3"/></linearGradient></defs>'+
 '<rect width="100%" height="100%" rx="8" fill="url(#'+prefix+'-sheet)"/><rect width="100%" height="100%" rx="8" fill="url(#'+prefix+'-ink-dot)"/><rect x="7" y="7" width="'+(w-14)+'" height="'+(height-14)+'" rx="5" class="wood-frame"/>'+
 '<g aria-hidden="true">'+ground.join('')+familyEdges.join('')+ornaments.join('')+'</g>'+
 nearEdges.join('')+cards+'<text class="wood-footer" aria-hidden="true" x="'+(w*.5)+'" y="'+foot+'">'+caption+'</text></svg></div>';
}
return {measure,draw};
})();
