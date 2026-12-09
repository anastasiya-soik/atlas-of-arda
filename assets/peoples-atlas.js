(()=>{'use strict';
const host=document.querySelector('#peoples');if(!host)return;
const en=document.documentElement.lang.startsWith('en');
const t=(ru,eng)=>en?eng:ru;
const n=(ru,eng,a,b,children=[])=>({title:t(ru,eng),note:t(a,b),children});
const groups=[
 {id:'elves',label:t('Эльфы','Elves'),root:t('Эльфы у Куивиэнен','Elves at Cuiviénen'),
 question:t('Кто ответил на зов Валар и как разделился Великий поход?','Who answered the Valar’s summons, and where did the Great Journey divide?'),
 nodes:[
 n('Авари','Avari','Остались в Средиземье и не присоединились к Великому походу. Это общее название, не имя одного племени.','Did not join the Great Journey. The name covers multiple groups, not a single tribe.'),
 n('Эльдар','Eldar','Приняли зов Валар. Не все дошли до Амана.','Accepted the Valar’s summons. Not all of them reached Aman.',[
 n('Ваньяр','Vanyar','Первый отряд, во главе с Ингвэ. Пришли в Аман; в позднем тексте Толкин связывает их с золотистыми волосами.','The first host, led by Ingwë. They reached Aman; a late account associates them with golden hair.'),
 n('Нолдор','Noldor','Отряд Финвэ. Известны ремеслом и знанием; часть вернулась в Средиземье. В позднем описании преимущественно темноволосы, но были исключения.','Finwë’s host. Renowned for craft and lore; some returned to Middle-earth. Late descriptions generally give them dark hair, with exceptions.'),
 n('Телери','Teleri','Самый многочисленный отряд. Его ветви разошлись в пути, поэтому морской уклад нельзя приписать всем телери.','The largest host. Its branches separated on the journey, so the seafaring culture does not describe all Teleri.',[
 n('Фалмари','Falmari','Телери, достигшие Амана. Пение, морское ремесло и корабли Альквалондэ.','Teleri who reached Aman: song, sea-lore, and the ships of Alqualondë.'),
 n('Синдар','Sindar','Остались в Белерианде. Среди них эльфы Дориата и фалатрим, прибрежный народ Кирдана.','Stayed in Beleriand. Among them were the Elves of Doriath and the Falathrim, Círdan’s coastal people.'),
 n('Нандор','Nandor','Отряд Ленвэ свернул у Мглистых гор; позднее Денетор привел часть нандор в Оссирианд, где их знали как лаиквенди. Нандорское наследие связано и с лесными эльфами.','Lenwë’s group turned aside at the Misty Mountains. Denethor later led some Nandor to Ossiriand, where they were known as the Laiquendi. Nandorin heritage also underlies the Silvan Elves.')
 ])])],
 sources:[t('«Сильмариллион», «Квента Сильмариллион», гл. 3, 5, 10 и 13; «Неоконченные предания», ч. II, приложение А к «Истории Галадриэли и Келеборна».','The Silmarillion, Quenta Silmarillion, chs. 3, 5, 10 and 13; Unfinished Tales, Part II, Appendix A to “The History of Galadriel and Celeborn”.'),t('О внешности: «Народы Средиземья», «Шибболет Феанора», поздний текст. Цвет волос не определяет принадлежность к народу.','Appearance: The Peoples of Middle-earth, “The Shibboleth of Fëanor”, a late text. Hair colour does not determine kindred.')]},
 {id:'men',label:t('Люди','Men'),root:t('Люди Средиземья','Men of Middle-earth'),
 question:t('Несколько ключевых связей Первой, Второй и Третьей эпох. Это не полный список народов.','Selected connections across the First, Second, and Third Ages. This is not a complete list.'),nodes:[
 n('Эдайн Белерианда','Edain of Beleriand','Здесь эдайн в узком смысле: три дома людей, союзных эльфам в Первую эпоху.','Here used in the narrower sense: the Three Houses of Men allied with the Elves in the First Age.',[
 n('Дом Беора','House of Bëor','Первый из трех домов, вошедших в Белерианд. Из него происходила Морвен.','The first of the three houses to enter Beleriand. Morwen came from this house.'),
 n('Народ Халет','People of Haleth','Поселился в лесу Бретиль. Назван в честь своей предводительницы Халет.','Settled in the Forest of Brethil. Named for its leader Haleth.'),
 n('Дом Хадора','House of Hador','Третий дом эдайн, связанный с Дор-ломином. К нему принадлежали Хурин и Хуор.','The third house of the Edain, associated with Dor-lómin. Húrin and Huor belonged to it.'),
 n('Позднее: Нуменор → дунэдайн','Later: Númenor → Dúnedain','После Первой эпохи эдайн получили Нуменор. После его гибели Верные во главе с Элендилем и его сыновьями основали Арнор и Гондор.','After the First Age the Edain were granted Númenor. After its Downfall, the Faithful led by Elendil and his sons founded Arnor and Gondor.')]),
 n('Северяне Рованиона','Northmen of Rhovanion','Не переселенцы из Нуменора. Ветвь северян, эотеод, переселилась под предводительством Эорла и стала народом Рохана.','They were not Númenórean settlers. One Northman branch, the Éothéod, migrated under Eorl and became the people of Rohan.'),
 n('Дунландцы и другие народы','Dunlendings and other peoples','Название «дунландцы» связано с землей Дунланд. «Харадрим» и «истерлинги» обозначают разные группы юга и востока, а не две единые родословные.','The Dunlendings are named for Dunland. “Haradrim” and “Easterlings” cover different peoples of the South and East, not two single bloodlines.')],
 sources:[t('«Сильмариллион», «Квента Сильмариллион», гл. 17 и «Акаллабет»; «Властелин колец», приложение А, разд. I и II.','The Silmarillion, Quenta Silmarillion, ch. 17 and “Akallabêth”; The Lord of the Rings, Appendix A, sections I and II.')]},
 {id:'hobbits',label:t('Хоббиты','Hobbits'),root:t('Хоббиты до переселения на запад','Hobbits before their westward migration'),
 question:t('Толкин считал хоббитов родней людей. Три группы существовали еще до перехода через Мглистые горы; в Эриадоре они перемешались.','Tolkien presents Hobbits as kin to Men. The three groups existed before crossing the Misty Mountains and mingled in Eriador.'),
 nodes:[
 n('Шерстоноги','Harfoots','Самая многочисленная группа, ниже ростом. Любили холмы и нагорья. Раньше других двинулись на запад.','The most numerous group, smaller and drawn to hills and uplands. They moved west before the others.'),
 n('Стуры','Stoors','Коренастее других хоббитов, охотно селились у рек. Часть вернулась в долину Андуина. Смеагол и Деагол были из народа, родственного стурам.','More heavily built and drawn to rivers. Some returned to the Vales of Anduin. Sméagol and Déagol belonged to a people akin to the Stoors.'),
 n('Белоскоры','Fallohides','Менее многочисленные, обычно выше и стройнее. Предпочитали леса и чаще общались с эльфами.','The least numerous, usually taller and slimmer. They favoured woodlands and had more contact with Elves.'),
 n('Позднее: Бри и Шир','Later: Bree and the Shire','Поселения, а не новые племена. В 1601 году Третьей эпохи Мархо и Бланко из Бри перешли Брендивин и основали Шир.','Settlements, not new tribes. In Third Age 1601, Marcho and Blanco crossed the Baranduin from Bree and founded the Shire.')],
 sources:[t('«Властелин колец», пролог, раздел «О хоббитах»; кн. I, гл. 2, «Тень прошлого».','The Lord of the Rings, Prologue, “Concerning Hobbits”; book I, ch. 2, “The Shadow of the Past”.')]},
 {id:'dwarves',label:t('Гномы','Dwarves'),root:t('Семь домов гномов','The Seven Houses of the Dwarves'),
 question:t('Предание о Семи Отцах объясняет происхождение домов. О домах востока известно мало.','The tradition of the Seven Fathers explains the origin of the houses; little is recorded about the eastern houses.'),
 nodes:[
 n('Длиннобороды','Longbeards','Народ Дурина, изначально связанный с Кхазад-думом. В Третью эпоху ветви этого народа жили также в Эреборе и Железных холмах.','Durin’s Folk, originally associated with Khazad-dûm. In the Third Age branches of this people also lived in Erebor and the Iron Hills.'),
 n('Рыжебороды и Широкозады','Firebeards and Broadbeams','Два западных дома, связанных с Синими горами, где находились подземные города Ногрод и Белегост.','Two western houses of the Blue Mountains, where the underground cities of Nogrod and Belegost stood.'),
 n('Четыре дома востока','Four eastern houses','Железнорукие, Жесткобородые, Черноволосые и Камненогие. Названия даны в позднем тексте, подробных историй о них мало.','Ironfists, Stiffbeards, Blacklocks, and Stonefoots. The names come from a late text, with little detail about their histories.')],
 sources:[t('«Сильмариллион», «Об Аулэ и Йаванне»; «Властелин колец», приложение А, разд. III; «Народы Средиземья», гл. 10, «О гномах и людях».','The Silmarillion, “Of Aulë and Yavanna”; The Lord of the Rings, Appendix A, section III; The Peoples of Middle-earth, ch. 10, “Of Dwarves and Men”.')]}
];
const nodes=(list,level=0)=>'<ul class="peoples-branches branch-level-'+level+'">'+list.map(x=>'<li class="peoples-node'+(/^(Позднее|Later):/.test(x.title)?' peoples-node--later':'')+'"><div class="peoples-card"><strong>'+x.title+'</strong><p>'+x.note+'</p></div>'+(x.children.length?nodes(x.children,level+1):'')+'</li>').join('')+'</ul>';
const plates={
 elves:{file:'elf-kindreds',names:[t('Ваньяр','Vanyar'),t('Нолдор','Noldor'),t('Телери: фалмари','Teleri: Falmari')],alt:t('Ваньяр в Амане, нолдор в мастерской и фалмари у моря','Vanyar in Aman, Noldor in a workshop, and Falmari by the sea')},
 men:{file:'human-peoples',names:[t('Эдайн','Edain'),t('Нуменорцы','Númenóreans'),t('Рохиррим','Rohirrim')],alt:t('Эдайн у лесов Белерианда, гавань Нуменора и всадник Рохана','Edain at the forests of Beleriand, a Númenórean haven, and a rider of Rohan')},
 hobbits:{file:'hobbit-kindreds',names:[t('Шерстоноги','Harfoots'),t('Стуры','Stoors'),t('Белоскоры','Fallohides')],alt:t('Шерстоног на холмах, стур у реки и белоскор в лесу','A Harfoot in the hills, a Stoor by a river, and a Fallohide in woodland')},
 dwarves:{file:'dwarf-houses',names:[t('Народ Дурина','Durin’s Folk'),t('Дома Синих гор','Blue Mountain houses'),t('Дома востока','Eastern houses')],alt:t('Ремесленник Кхазад-дума, мастера Синих гор и воображаемый путь к домам востока','A smith in Khazad-dûm, artisans of the Blue Mountains, and an imagined road to the eastern houses')}
};
const art=g=>{
 const a=plates[g.id],base='assets/'+a.file, full=base+'.webp';
 const note=g.id==='dwarves'?t('Художественная интерпретация. Пейзаж восточных домов условный: Толкин мало о них рассказал.','An artistic interpretation. The eastern landscape is imagined: Tolkien tells us little about these houses.'):t('Художественная интерпретация. Одежда и облик не служат признаками народа.','An artistic interpretation. Clothing and appearance are not defining traits.');
 return '<figure class="peoples-art"><a class="peoples-art-link" href="'+full+'" target="_blank" rel="noopener" aria-label="'+t('Открыть иллюстрацию крупнее','Open the full-size illustration')+'"><img src="'+full+'" srcset="'+base+'-small.webp 600w, '+full+' 1200w" sizes="(max-width: 700px) 90vw, 1200px" alt="'+a.alt+'" width="1200" height="800" loading="lazy" decoding="async"></a><div class="peoples-art-labels">'+a.names.map(k=>'<span>'+k+'</span>').join('')+'</div><figcaption>'+note+'</figcaption></figure>';
};
const panel=(g,i)=>'<article id="peoples-panel-'+g.id+'" class="peoples-panel" role="tabpanel" aria-labelledby="peoples-tab-'+g.id+'" tabindex="0"'+(i?' hidden':'')+'><p class="peoples-question">'+g.question+'</p><div class="peoples-root">'+g.root+'</div>'+nodes(g.nodes)+art(g)+'<details class="peoples-sources"><summary>'+t('Источники и оговорки','Sources and notes')+'</summary>'+g.sources.map(s=>'<p>'+s+'</p>').join('')+'</details></article>';
host.setAttribute('aria-labelledby','peoples-title');
host.innerHTML='<div class="peoples-inner"><div class="peoples-heading"><span class="peoples-kicker">'+t('Карта родственных культур','A map of related cultures')+'</span><h2 id="peoples-title">'+t('Народы и племена','Peoples and kindreds')+'</h2><p>'+t('Линии показывают разделение групп и переселения, а не родителей и детей.','The lines trace divisions and migrations, not relationships between parents and children.')+'</p></div><div class="peoples-tabs" role="tablist" aria-label="'+t('Народы Арды','Peoples of Arda')+'">'+groups.map((g,i)=>'<button type="button" id="peoples-tab-'+g.id+'" role="tab" aria-selected="'+(!i)+'" aria-controls="peoples-panel-'+g.id+'" tabindex="'+(!i?0:-1)+'">'+g.label+'</button>').join('')+'</div>'+groups.map(panel).join('')+'</div>';
const tabs=[...host.querySelectorAll('[role="tab"]')];
const select=(i,focus)=>tabs.forEach((tab,j)=>{const active=j===i;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;if(active&&focus)tab.focus();});
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i,false));tab.addEventListener('keydown',e=>{const target={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(target===undefined)return;e.preventDefault();select(target,true);});});
})();
