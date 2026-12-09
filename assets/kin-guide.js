(()=>{'use strict';
const host=document.querySelector('#kin-guide');if(!host)return;
const en=document.documentElement.lang.startsWith('en'),t=(ru,eng)=>en?eng:ru;
const sil=t('Сильмариллион','The Silmarillion'),lotr=t('Властелин колец','The Lord of the Rings'),hob=t('Хоббит','The Hobbit');
const p=(id,n,ne,r,re,a='')=>[id,t(n,ne),t(r,re),a];
const chapters=[
[sil,t('Финвэ и его сыновья','Finwë and his sons'),t('«Сильмариллион», гл. 6 и древо I','The Silmarillion, ch. 6 and family tree I'),[
p('finwe','Финвэ','Finwë','Отец Феанора, Финголфина и Финарфина.','Father of Fëanor, Fingolfin and Finarfin.'),
p('feanor','Феанор','Fëanor','Сын Финвэ и Мириэль Сериндэ. Финголфин и Финарфин его братья по отцу.','Son of Finwë and Míriel Serindë. Fingolfin and Finarfin are his paternal half-brothers.','Сильмариллы Silmarils'),
p('fingolfin','Финголфин','Fingolfin','Сын Финвэ и Индис, родной брат Финарфина.','Son of Finwë and Indis, and Finarfin’s full brother.'),
p('finarfin','Финарфин','Finarfin','Сын Финвэ и Индис, отец Галадриэли.','Son of Finwë and Indis, and Galadriel’s father.'),
p('galadriel','Галадриэль','Galadriel','Дочь Финарфина, племянница Феанора и Финголфина.','Finarfin’s daughter, niece of Fëanor and Fingolfin.')]],
[sil,t('Берен, Лутиэн и их потомки','Beren, Lúthien and their descendants'),t('«Сильмариллион», гл. 19, 22 и древо II','The Silmarillion, chs. 19, 22 and family tree II'),[
p('beren','Берен','Beren','Сын Барахира, супруг Лутиэн и отец Диора.','Son of Barahir, husband of Lúthien and father of Dior.'),
p('luthien','Лутиэн','Lúthien','Дочь Тингола и Мелиан, супруга Берена.','Daughter of Thingol and Melian, and Beren’s wife.','Тинувиэль Tinuviel'),
p('dior','Диор','Dior','Сын Берена и Лутиэн, отец Эльвинг.','Son of Beren and Lúthien, and Elwing’s father.'),
p('elwing','Эльвинг','Elwing','Внучка Берена и Лутиэн, мать Элронда и Элроса.','Granddaughter of Beren and Lúthien, and mother of Elrond and Elros.')]],
[sil,t('Дети Хурина','The Children of Húrin'),t('«Сильмариллион», гл. 21 и древо IV','The Silmarillion, ch. 21 and family tree IV'),[
p('hurin','Хурин','Húrin','Брат Хуора, супруг Морвен, отец Турина и Ниэнор.','Brother of Huor, husband of Morwen, and father of Túrin and Niënor.'),
p('turin','Турин','Túrin','Сын Хурина и Морвен. Туор его двоюродный брат: их отцы Хурин и Хуор были братьями.','Son of Húrin and Morwen. Tuor is his first cousin: their fathers, Húrin and Huor, were brothers.','Турамбар Turambar'),
p('nienor','Ниэнор','Niënor','Дочь Хурина и Морвен, младшая сестра Турина.','Daughter of Húrin and Morwen, and Túrin’s younger sister.','Ниниэль Niniel')]],
[sil,t('От Туора к Элронду и Элросу','From Tuor to Elrond and Elros'),t('«Сильмариллион», гл. 23–24 и древо II','The Silmarillion, chs. 23–24 and family tree II'),[
p('tuor','Туор','Tuor','Сын Хуора и Риан. У него и Идриль родился Эарендил.','Son of Huor and Rían. He and Idril are Eärendil’s parents.','Гондолин Gondolin'),
p('earendil','Эарендил','Eärendil','Сын Туора и Идриль. У него и Эльвинг родились Элронд и Элрос.','Son of Tuor and Idril. He and Elwing are the parents of Elrond and Elros.'),
p('elrond','Элронд','Elrond','Брат Элроса. Выбрал судьбу эльфов; отец Арвен.','Brother of Elros, and Arwen’s father. He chose the fate of the Elves.'),
p('elros','Элрос','Elros','Брат Элронда. Выбрал судьбу людей и стал первым королем Нуменора.','Brother of Elrond. He chose the fate of Men and became the first king of Númenor.','Тар-Миньятур Tar-Minyatur')]],
[sil,t('Последние короли Нуменора','The Last Kings of Númenor'),t('«Акаллабет»; «Властелин колец», приложение А I.i','Akallabêth; The Lord of the Rings, Appendix A I.i'),[
p('tar-palantir','Тар-Палантир','Tar-Palantir','Старший брат Гимильхада, отец Тар-Мириэль.','Gimilkhâd’s older brother and Tar-Míriel’s father.','Инзиладун Inziladun'),
p('gimilkhad','Гимильхад','Gimilkhâd','Младший брат Тар-Палантира и отец Ар-Фаразона.','Tar-Palantir’s younger brother and Ar-Pharazôn’s father.'),
p('ar-pharazon','Ар-Фаразон','Ar-Pharazôn','Сын Гимильхада, племянник Тар-Палантира.','Son of Gimilkhâd and nephew of Tar-Palantir.','Ар-Фарзон Тар-Калион Tar-Calion'),
p('tar-miriel','Тар-Мириэль','Tar-Míriel','Дочь Тар-Палантира, двоюродная сестра Ар-Фаразона и законная наследница скипетра.','Daughter of Tar-Palantir, first cousin of Ar-Pharazôn and lawful heir to the sceptre.','Ар-Зимрафель Ar-Zimraphel')]],
[hob,t('Торин и его племянники','Thorin and his nephews'),t('«Хоббит», гл. 1, 18; «Властелин колец», приложение А III','The Hobbit, chs. 1, 18; The Lord of the Rings, Appendix A III'),[
p('thorin-ii','Торин Дубощит','Thorin Oakenshield','Брат Дис. Ее сыновья Фили и Кили приходятся ему племянниками.','Brother of Dís. Fíli and Kíli, her sons, are his nephews.','Эребор Erebor'),
p('fili','Фили','Fíli','Сын Дис, старший брат Кили.','Son of Dís and Kíli’s older brother.'),
p('kili','Кили','Kíli','Сын Дис, младший брат Фили.','Son of Dís and Fíli’s younger brother.')]],
[lotr,t('Бильбо и Фродо','Bilbo and Frodo'),t('«Братство кольца», кн. I, гл. 1; приложение С','The Fellowship of the Ring, book I, ch. 1; Appendix C'),[
p('bilbo','Бильбо','Bilbo','Родственник Фродо по обеим линиям. Взял его к себе и сделал наследником.','Related to Frodo on both sides. He took Frodo in and made him his heir.','Бэггинс Baggins'),
p('frodo','Фродо','Frodo','Сын Дрого Бэггинса и Примулы Брендибак. Бильбо приходится ему старшим кузеном, а не родным дядей.','Son of Drogo Baggins and Primula Brandybuck. Bilbo is an older cousin, not his uncle by blood.','Бэггинс Шир Baggins Shire')]],
[lotr,t('Арагорн и Арвен','Aragorn and Arwen'),t('«Властелин колец», приложение А I.v','The Lord of the Rings, Appendix A I.v'),[
p('aragorn-ii','Арагорн','Aragorn','Сын Араторна и Гильраэн, далекий потомок Элроса.','Son of Arathorn and Gilraen, a distant descendant of Elros.','Элессар Elessar'),
p('arwen','Арвен','Arwen','Дочь Элронда и Келебриан, сестра Элладана и Элрохира.','Daughter of Elrond and Celebrían, and sister of Elladan and Elrohir.','Ундомиэль Undomiel'),
p('elrond','Элронд','Elrond','Отец Арвен. Его брат Элрос стоит у истоков рода, к которому принадлежит Арагорн.','Arwen’s father. His brother Elros founded the royal house from which Aragorn descends.')]]
];
const w={title:t('Кто есть кто','Who’s who'),intro:t('Короткие подсказки для чтения. Нажми на имя, чтобы открыть его в древе.','Quick reading notes. Select a name to open it in the family tree.'),find:t('Найти имя','Find a name'),ph:t('Например: Феанор, Туор, Ар-Фарзон','e.g. Fëanor, Tuor, Ar-Pharazôn'),chapter:t('Выбрать историю','Pick a story'),empty:t('В этой подборке такого имени нет.','No match in this short guide.'),all:t('Поискать в полном справочнике','Search the full index'),open:t('Открыть в древе: ','Open in the family tree: '),results:t('Историй найдено: ','Stories found: ')};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
host.innerHTML='<aside class="kg-sheet" aria-labelledby="kg-title"><div class="kg-heading"><h3 id="kg-title">'+esc(w.title)+'</h3><p>'+esc(w.intro)+'</p></div><div class="kg-controls"><label for="kg-search">'+esc(w.find)+'<input type="search" id="kg-search" placeholder="'+esc(w.ph)+'" autocomplete="off"></label><label for="kg-select">'+esc(w.chapter)+'<select id="kg-select"></select></label></div><div class="kg-live" id="kg-live" role="status" aria-live="polite"></div><div id="kg-answer"></div></aside>';
const input=host.querySelector('#kg-search'), select=host.querySelector('#kg-select'), answer=host.querySelector('#kg-answer'), live=host.querySelector('#kg-live');
let current=0;const keys=chapters.map(c=>norm(c.flat(Infinity).join(' ')));
function render(filter=false){
 const query=norm(input.value), terms=query?query.split(' '):[];
 const options=chapters.map((_,i)=>i).filter(i=>terms.every(t=>keys[i].includes(t)));
 if(!options.includes(current))current=options[0]??-1;
 select.disabled=!options.length;
 select.innerHTML=options.map(i=>'<option value="'+i+'"'+(current===i?' selected':'')+'>'+esc(chapters[i][1])+' · '+esc(chapters[i][0])+'</option>').join('');
 if(filter)live.textContent=w.results+options.length;
 if(current<0){answer.innerHTML='<p class="kg-empty">'+esc(w.empty)+' <a href="#library">'+esc(w.all)+'</a></p>';return;}
 const [book,title,source,rows]=chapters[current];
 const matches=terms.length?rows.filter(row=>terms.every(term=>norm(row.join(' ')).includes(term))):[];
 const visible=matches.length?[...matches,...rows.filter(row=>!matches.includes(row))]:rows;
 answer.innerHTML='<span class="kg-book">'+esc(book)+'</span><h4>'+esc(title)+'</h4><ul class="kg-people">'+visible.map(([id,note,relation])=>'<li><button type="button" data-kg-person="'+esc(id)+'" aria-label="'+esc(w.open+note)+'">'+esc(note)+' <span aria-hidden="true">↗</span></button><span>'+esc(relation)+'</span></li>').join('')+'</ul><p class="kg-source">'+esc(source)+'</p>';
}
input.addEventListener('input',()=>render(true));select.addEventListener('change',()=>{current=Number(select.value);render();});
answer.addEventListener('click',e=>{const b=e.target.closest('[data-kg-person]');if(!b)return;
 document.dispatchEvent(new CustomEvent('atlas:person',{detail:{id:b.dataset.kgPerson}}));
 const detail=document.querySelector('#geneDetail');if(detail){detail.focus({preventScroll:true});detail.scrollIntoView({block:'start',behavior:'instant'});}
});
const initial=new URLSearchParams(location.search).get('person'), idx=chapters.findIndex(c=>c[3].some(row=>row[0]===initial));if(idx>=0)current=idx;
render();
})();
