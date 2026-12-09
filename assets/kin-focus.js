/* A reading view: relations to one person only. The full engraving uses the original graph. */
const atlasKinFocus=(()=>{
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function familyOf(id,others){
  const parents=others(id,'parent','in');
  const siblings=[...new Set([...others(id,'sibling'),...parents.flatMap(x=>others(x,'parent','out'))])].filter(x=>x!==id);
  return {parents,spouses:others(id,'spouse'),siblings,children:others(id,'parent','out')};
 }
 function draw(people,id,family,en){
  const l=en?{parent:'Parents',spouse:'Spouses',sibling:'Siblings',child:'Children',none:'No close relatives are listed for this person.',more:'More',center:'Selected person'}:{parent:'Родители',spouse:'Супруги',sibling:'Братья и сестры',child:'Дети',none:'Для этого персонажа в Атласе нет записей о близких родственниках.',more:'Еще',center:'Выбранный персонаж'};
  const card=(other,selected=false)=>'<button type="button" class="kf-person'+(selected?' kf-current':'')+'" data-tree-node="'+esc(other)+'" data-person="'+esc(other)+'" aria-pressed="'+selected+'">'+esc(people[other].name)+'</button>';
  function group(type,ids,max){
   if(!ids.length)return '';
   const more=ids.length-max;
   return '<div class="kf-group kf-'+type+'"><div class="kf-label">'+esc(l[type])+'</div><div class="kf-cards">'+ids.slice(0,max).map(k=>card(k)).join('')+(more>0?'<button class="kf-more" type="button" data-reveal-kin>'+esc(l.more)+' '+more+'</button>':'')+'</div></div>';
  }
  const parents=group('parent',family.parents,2),children=group('child',family.children,3),spouses=group('spouse',family.spouses,1),siblings=group('sibling',family.siblings,2);
  return '<div class="kf-diagram">'+parents+(parents?'<span class="kf-connector" aria-hidden="true"></span>':'')+'<div class="kf-focus"><div class="kf-label">'+esc(l.center)+'</div>'+card(id,true)+'</div>'+(children?'<span class="kf-connector" aria-hidden="true"></span>':'')+children+((spouses||siblings)?'<div class="kf-side">'+spouses+siblings+'</div>':'')+(!parents&&!children&&!spouses&&!siblings?'<p class="kf-empty">'+esc(l.none)+'</p>':'')+'</div>';
 }
 return {familyOf,draw};
})();
