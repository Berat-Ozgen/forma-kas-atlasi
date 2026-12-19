import {structures} from './structures.js'
import {muscles,levels,tools,exercises,byId} from './data.js'
import {icon} from './icons.js'
import {init,setAtlas,stageAction,animate,expand,highlight,layer,seek,stageSettings} from './atlas.js?v=2.1'
import {guide,part,pieces,bones,muscleURL,boneURL} from './anatomy.js'
import {lesson,reference,general} from './lessons.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const sidebar=$('#sidebar'),panel=$('aside'),modal=$('#modal')
all('[data-i]').forEach(b=>b.outerHTML=icon(b.dataset.i))
let tab='map',group=1,startGroup=1,current=null,word='',filter={},draft={},saved=new Set(),toastId,oldScroll=0
try{saved=new Set(JSON.parse(localStorage.getItem('forma.saved.1')||'[]'))}catch{}
function say(msg){
 const el=$('#notice');el.textContent=msg;el.hidden=false
 clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,2300)
}
function meta(e){
 return '<span class="meta"><b aria-hidden="true">'+[0,1,2].map(i=>'<i class="'+(i<=e.level?'filled':'')+'"></i>').join('')+'</b>'+levels[e.level]+'<em></em>'+tools[e.equipment]+'</span>'
}
const normalize=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function list(){
 const q=normalize(word.trim())
 return exercises.filter(e=>(tab!=='map'||e.regions.includes(group))&&(tab!=='saved'||saved.has(e.id))&&
  Object.entries(filter).every(([key,val])=>key==='area'?e.regions.includes(val):e[key]===val)&&
  normalize([e.name,lesson(e).aliases,tools[e.equipment],...e.regions.flatMap(g=>[...muscles[g].slice(0,2),...guide[g][5],...pieces.filter(p=>p.group===g).map(p=>structures[p.id].latin)])].join(' ')).includes(q))
}
function cards(){
 const set=list(),filters=Object.keys(filter).length,empty=tab==='saved'&&!saved.size
 $('#results').innerHTML=(tab==='map'?'':'<div class="listhead"><h2>Egzersizler <span class="count">'+set.length+'</span></h2><button class="filter '+(filters?'on':'')+'" data-act="filter">'+icon('filter')+'Filtrele'+(filters?' ('+filters+')':'')+'</button></div>')+'<div class="cards">'+
 (set.length?set.sort((a,b)=>tab==='map'?Number(b.regions[0]===group)-Number(a.regions[0]===group):0).map(e=>'<button class="card" data-id="'+e.id+'"><span class="thumb"><img src="thumbs/'+e.id+'.webp" alt="" loading="lazy"></span><span class="desc"><span class="name">'+e.name+'</span>'+meta(e)+'</span><span class="round">'+icon('play')+'</span></button>').join(''):
 '<div class="empty">'+icon(empty?'save':'search')+'<strong>'+(empty?'Henüz hareket kaydetmedin':'Eşleşen egzersiz bulunamadı')+'</strong><p>'+(empty?'Bir egzersizi açıp sağ üstteki yer imi simgesine dokun.':'Aramanı veya filtreleri değiştirebilirsin.')+'</p>'+(empty?'<button class="primary" data-tab="all">Egzersizleri keşfet</button>':'<button class="subtle" data-act="clear">Aramayı ve filtreleri temizle</button>')+'</div>')+'</div>'
}
const leadFocus=[20]
let mode='muscles',section='list',bone=108,piece=0,lastPiece=0,fromFocus=false
function isBone(){return mode==='skeleton'&&!current&&tab==='map'}
function link(url,name){return '<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+name+'</a>'}
function anatomy(){
 const [joint,what,attachment,cue,base,parts]=guide[group]
 const selected=mode==='focus',specific=selected&&piece?structures[piece]:null
 const extra=piece===3?['https://pmc.ncbi.nlm.nih.gov/articles/PMC11291263/','Pektoral kaslar • PMC']:
 [5,22].includes(group)?['https://teachmeanatomy.info/upper-limb/muscles/'+(group===5?'anterior':'posterior')+'-forearm/','Ön kol • TeachMeAnatomy']:
 [11,19].includes(group)?['https://teachmeanatomy.info/lower-limb/muscles/gluteal-region/','Kalça • TeachMeAnatomy']:
 group===13?['https://teachmeanatomy.info/lower-limb/muscles/thigh/hamstrings/','Arka bacak • TeachMeAnatomy']:
 group===14?['https://teachmeanatomy.info/lower-limb/muscles/thigh/medial-compartment/','İç bacak • TeachMeAnatomy']:
 group===10?['https://teachmeanatomy.info/'+(piece===35?'encyclopaedia/q/quadratus-lumborum/':'back/muscles/intrinsic/'),'Bel • TeachMeAnatomy']:null
 return '<article class="learn"><div class="partheading"><h3>Modelde incele</h3><button class="micro '+(selected?'on':'')+'" data-act="isolate">'+icon('target')+(selected?'Tüm kaslar':'Odaklan')+'</button></div>'+
 '<div class="chips structures">'+(parts.length>1?'<button class="chip '+(!piece&&selected?'selected':'')+'" data-piece="0">Grubun tamamı</button>':'')+parts.map((p,i)=>'<button data-piece="'+(base+i)+'" class="chip '+(selected&&piece===base+i?'selected':'')+'">'+p+'</button>').join('')+'</div>'+
 '<section class="movement"><span>'+icon('rotate')+(specific?specific.latin:joint)+'</span><p>'+(specific?specific.action:what)+'</p></section>'+
 '<h3>Bağlantı noktaları</h3><p>'+(specific?specific.attachments:attachment)+'</p>'+
 (specific?'<h3>Grubun genel işlevi</h3><p>'+what+'</p>':'')+
 '<h3>Harekette neye bakmalı?</h3><p>'+cue+'</p>'+
 (extra?'<p class="source">'+icon('book')+link(...extra)+'</p>':'')+
 '<p class="source">'+icon('book')+link(muscleURL(group),'OpenStax • Kas anatomisi')+'</p><button class="primary" data-section="list">Grubun egzersizlerini göster</button></article>'
}
function skeletonPage(){
 const [name,latin,info,groups]=bones[bone-100]
 return '<div class="learn boneInfo"><h3>İşlevi</h3><p>'+info+'</p>'+(groups.length?'<h3>İlgili kas grupları</h3><div class="chips">'+groups.map(g=>'<button class="chip" data-related="'+g+'">'+muscles[g][0]+'</button>').join('')+'</div>':'')+
 '<p class="source">'+icon('book')+link(boneURL(bone-100),'OpenStax • İskelet anatomisi')+'</p><h3>Kemikleri keşfet</h3><div class="chips structures">'+bones.map((b,i)=>'<button class="chip '+(bone===100+i?'selected':'')+'" data-bone="'+(100+i)+'">'+b[0]+'</button>').join('')+'</div></div>'
}
function titleBlock(muscle){
 return '<button class="hero" data-act="muscles" aria-haspopup="dialog" aria-label="'+(isBone()?'Kemik seç':'Kas grubunu değiştir')+', '+muscle[0]+'"><span><span class="eyebrow">'+(isBone()?'İskelet atlası':'Seçili kas grubu')+'</span><strong>'+muscle[0]+'</strong><span class="latin">'+(piece&&mode==='focus'?part[piece].name:muscle[1])+'</span></span><span class="drop">'+icon('down')+'</span></button>'
}
function tabs(){
 const show=section==='list',n=Object.keys(filter).length
 return '<div class="listhead subnav"><button data-section="list" class="'+(show?'chosen':'')+'">Egzersizler <span class="count">'+list().length+'</span></button><button data-section="info" class="'+(!show?'chosen':'')+'">Anatomi</button>'+
 (show?'<button aria-label="Filtrele" title="Filtrele" class="filter '+(n?'on':'')+'" data-act="filter">'+icon('filter')+'<span>Filtrele</span>'+(n?' '+n:'')+'</button>':'')+'</div>'
}
function technique(e){
 const l=lesson(e)
 return '<article class="detail"><div class="detailtop"><button data-act="back" class="quiet">'+icon('back')+(tab==='map'?muscles[startGroup][0]+' egzersizleri':tab==='saved'?'Kaydedilenler':'Tüm egzersizler')+'</button><button class="round" style="margin-left:auto" data-act="copy" title="Hareket bağlantısını kopyala" aria-label="Hareket bağlantısını kopyala">'+icon('link')+'</button><button class="round" id="save" data-act="save">'+icon('save')+'</button></div>'+
 '<div class="eyebrow">Hareket tekniği</div><h1 class="heading">'+e.name+'</h1>'+meta(e)+
 '<h2>Hareket evreleri</h2><div class="flow">'+l.texts.map((text,i)=>'<button data-phase="'+i+'"><span class="phaseDot"></span><span class="copy"><strong>'+l.names[i]+'</strong><span>'+text+'</span></span></button>').join('')+'</div>'+
 '<div class="warning">'+icon('info')+'<div><b>Dikkat et</b><p>'+l.tip+'</p></div></div>'+
 '<div class="partheading"><h3>Çalışan kaslar</h3>'+(e.regions.length>1?'<button class="micro selected" id="assists" aria-pressed="true" data-act="assists">Diğerlerini boya</button>':'')+'</div>'+
 '<div class="chips workchips">'+e.regions.map((g,i)=>'<button class="chip '+(group===g?'selected':'')+'" data-highlight="'+g+'"><i></i>'+muscles[g][0]+'</button>').join('')+'</div>'+
 '<p class="supplement">Ana kas grubu <b>'+muscles[e.regions[0]][0]+'</b>. Renkler seçimi ve eşlik eden kasları gösterir. Kasılma şiddetini ölçmez.</p>'+
 (l.joint?'<p class="supplement">Açı, modeldeki iki uzvun arasındaki açıklıktır. Kişisel bir hedef değer değildir.</p>':'')+
 '<p class="source">'+icon('book')+link(l.source,'İlgili rehber • '+reference(l.source))+'</p>'+
 '<button class="subtle" data-act="toAtlas">'+icon('body')+'Kas atlasına dön</button></article>'
}
function render(scroll=0){
 for(const b of all('nav button')){
  b.classList.toggle('active',b.dataset.tab===tab)
  if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
 }
 document.body.classList.toggle('catalogMode',!current&&tab!=='map')
 if(current){
  sidebar.innerHTML=technique(current)
  saveStatus()
 }else if(tab==='map'){
  sidebar.innerHTML=titleBlock(isBone()?bones[bone-100]:muscles[group])+(isBone()?skeletonPage():tabs()+(section==='info'?anatomy():'<div id="results"></div>'))
  if($('#results'))cards()
 }else{
  sidebar.innerHTML='<div class="catalog"><h1 class="heading">'+(tab==='all'?'Egzersiz kütüphanesi':'Kaydedilenler')+'</h1><label class="search">'+icon('search')+'<input id="query" type="search" placeholder="Egzersiz, kas veya ekipman ara" aria-label="Egzersiz veya kas ara" autocomplete="off"></label></div><div id="results"></div>'
  $('#query').value=word;$('#query').oninput=e=>{word=e.target.value;cards()}
  cards()
 }
 panel.scrollTop=scroll
 badge()
}
function badge(){
 const b=$('#focusName')
 b.hidden=mode!=='focus'||!!current
 b.innerHTML=(piece?part[piece].name:muscles[group][0])+icon('down')
}
function setMode(next,tag=0,aim=false){
 mode=next;piece=mode==='focus'?tag:0
 if(!current&&mode==='skeleton'&&tag)bone=tag
 if(!current&&tab!=='map'){tab='map';filter={};word=''}
 if(!current&&mode==='focus')section='info'
 if(!current)render()
 layer(next,next==='skeleton'&&!current?bone:piece,aim)
 badge()
}
function choose(g,aim=true,detail=false){
 group=g;tab='map';current=null;filter={};word='';piece=0;mode='muscles'
 section=detail?'info':'list';expand(false)
 render();setAtlas(group,aim)
 if((leadFocus.includes(g)&&aim)||detail){
  mode='focus';layer(mode);badge()
  if(detail)render()
 }
}
function go(next){
 current=null;word='';filter={};tab=next;mode='muscles';section='list';piece=0;expand(false)
 render();setAtlas(group,next==='map')
}
function detail(id){
 oldScroll=panel.scrollTop;current=byId[id]
 if(tab!=='map')group=filter.area||current.regions[0]
 startGroup=group;fromFocus=mode==='focus';lastPiece=piece
 mode=fromFocus||leadFocus.includes(group)?'focus':'muscles'
 render();animate(id,group)
}
function back(){
 if(!current)return
 group=startGroup;current=null;expand(false);section='list';mode=fromFocus?'focus':'muscles';piece=fromFocus?lastPiece:0
 render(oldScroll);setAtlas(group,true)
 if(fromFocus)layer('focus',piece)
}
function saveStatus(){
 const el=$('#save'),on=saved.has(current.id)
 el.classList.toggle('marked',on);el.setAttribute('aria-pressed',on)
 el.title=on?'Kaydedilenlerden çıkar':'Egzersizi kaydet';el.setAttribute('aria-label',el.title)
}
function bookmark(){
 const id=current.id
 if(saved.has(id))saved.delete(id);else saved.add(id)
 saveStatus()
 try{localStorage.setItem('forma.saved.1',JSON.stringify([...saved]));say(saved.has(id)?'Egzersiz kaydedildi':'Kaydedilenlerden çıkarıldı')}
 catch{say('Değişiklik yalnızca bu oturumda saklanacak.')}
}
function dialog(title,body){
 modal.innerHTML='<div class="modalhead"><h2 id="dialogTitle">'+title+'</h2><button class="round" data-act="close" aria-label="Kapat">'+icon('close')+'</button></div>'+body
 modal.showModal()
}
function groups(){
 if(isBone()){
  dialog('Kemik bölgesi seç','<div class="chips regions">'+bones.map((b,i)=>'<button class="chip '+(bone===100+i?'selected':'')+'" data-bone="'+(100+i)+'">'+b[0]+'</button>').join('')+'</div>');return
 }
 dialog('Kas grubu seç','<label class="search">'+icon('search')+'<input type="search" id="muscleSearch" placeholder="Kas veya bölüm ara" aria-label="Kas veya bölüm ara"></label><div class="chips regions" id="muscleResults"></div>')
 const update=()=>{
  const query=normalize($('#muscleSearch').value.trim())
  let items=muscles.map((m,i)=>i&&normalize(m.slice(0,2).join(' ')).includes(query)?'<button class="chip '+(group===i?'selected':'')+'" data-muscle="'+i+'">'+m[0]+'</button>':'').join('')
  if(query)items+=pieces.filter(a=>normalize(a.name+' '+structures[a.id].latin).includes(query)).map(p=>'<button class="chip" data-direct="'+p.id+'">'+p.name+'</button>').join('')
  $('#muscleResults').innerHTML=items||'<p>Kas bulunamadı.</p>'
 }
 $('#muscleSearch').oninput=update;update()
}
function camera(){
 dialog('Kamera açısı','<div class="chips regions">'+['Önerilen','Ön','Yan','Arka'].map((x,i)=>'<button class="chip" data-cam="'+['default','front','side','back'][i]+'">'+x+'</button>').join('')+'</div><p>Modeli sürükleyerek de farklı açılardan inceleyebilirsin.</p>')
}
function filters(){
 draft={...filter}
 function section(name,key,labels,offset=0){
  return '<h3>'+name+'</h3><div class="chips">'+['Tümü',...labels].map((text,i)=>{
   const val=i?i+offset-1:-1
   return '<button class="chip '+((draft[key]??-1)===val?'selected':'')+'" data-key="'+key+'" data-val="'+val+'">'+text+'</button>'
  }).join('')+'</div>'
 }
 dialog('Egzersizleri filtrele',section('Ekipman','equipment',tools)+section('Seviye','level',levels)+(tab==='map'?'':section('Kas grubu','area',muscles.slice(1).map(m=>m[0]),1))+'<button class="subtle" data-act="resetFilters">Sıfırla</button><button class="primary" data-act="apply">Uygula</button>')
}
function help(){
 dialog('Nasıl kullanılır?','<h3>Kas grubunu seç</h3><p>Kaslar görünümünde modelin bir bölgesine dokun. Kas adına dokunarak 22 bölge arasından da seçim yapabilirsin.</p><h3>Modeli incele</h3><p>Döndürmek için sürükle. İki parmağını açarak veya fare tekerleğiyle yakınlaştır. Yakındayken iki parmakla ya da Shift tuşuyla sürükleyerek görüntüyü kaydır. Anatomi sekmesinde bir bölüm seçerek 75 yapıdan birini iskelet üzerinde gör. Kasları Türkçe veya Latince adlarıyla arayabilirsin. Egzersiz listesi ilgili grubun tamamına aittir. İskelet görünümünde bir kemiğe dokunarak işlevini incele.</p><h3>Hareketi izle</h3><p>Bir egzersiz seç. Hızı değiştirmek için 1× düğmesine dokun. Zaman çubuğunu sürükleyerek hareketi adım adım incele. Bir evreye dokununca model o konumda durur. Açı simgesi modeldeki uzuvlar arasındaki açıyı gösterir. Tek taraflı hareketlerde taraf değiştir düğmesini kullan. Bağlantı simgesi aynı hareketi yeniden açan adresi kopyalar. Duraklatırsan bağlantı seçili evreyi de açar. Kaydettiğin egzersizler bu tarayıcıda tutulur.</p><h3>Renkler ve teknik</h3><p>Mavi seçili kası, turkuaz eşlik eden bölgeleri gösterir. Bunlar aktivasyon ölçümü değildir. Nefes ipuçları genel önerilerdir. Ağrı olursa hareketi durdur. <a href="'+general+'" target="_blank" rel="noopener">Mayo Clinic • Teknik rehberi</a></p><details><summary>Model, lisans ve kaynaklar</summary><p>Hareketler öğretici amaçlı yaklaşık canlandırmalardır. Görselleştirme kişisel teknik değerlendirmesi yapmaz.</p><p><a href="https://github.com/Charleeh/ecorche" target="_blank" rel="noopener">Écorché</a> • BodyParts3D © The Database Center for Life Science (CC BY 4.0) ve Z-Anatomy, Gauthier Kervyn (CC BY-SA 4.0). Anatomi bilgileri için <a href="'+muscleURL(1)+'" target="_blank">OpenStax</a>, TeachMeAnatomy ve PubMed Central, egzersizler için ACE, AAOS, NHS, Cleveland Clinic ve Mayo Clinic kaynakları kullanıldı. Her hareketin sayfasında ilgili referans bulunur. Gösterimler ve varyasyonlar Forma için uyarlandı. Model sadeleştirildi, oranlar ve renkler düzenlendi, hareketli eklemler eklendi. Uyarlanmış model ve görseller <a href="./CC-BY-SA-4.0.txt" target="_blank">CC BY-SA 4.0</a> lisanslıdır. <a href="./model-credits.txt" target="_blank">Tüm katkılar</a> · <a href="three-license.txt" target="_blank">Three.js</a> · <a href="inter-license.txt" target="_blank">Inter</a></p><p>Egzersiz kaynakları &nbsp;<a href="https://www.acefitness.org/resources/everyone/exercise-library/" target="_blank" rel="noopener">ACE</a> · <a href="https://connect.mayoclinic.org/discussion/strength-training-how-to-video-collection/" target="_blank" rel="noopener">Mayo Clinic</a></p></details><button class="primary" data-act="download">Kaynak kodunu indir</button>')
}
modal.addEventListener('click',e=>{
 if(e.target!==modal)return
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
})
document.addEventListener('click',async e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const d=btn.dataset,a=d.act
 if(d.tab)return go(d.tab)
 if(d.id)return detail(d.id)
 if(d.layer)return setMode(d.layer,0,d.layer==='skeleton')
 if(d.bone){modal.close();return setMode('skeleton',+d.bone,true)}
 if(d.related)return choose(+d.related,true,true)
 if(d.direct){modal.close();choose(part[d.direct].group,true,true);return setMode('focus',+d.direct)}
 if(d.piece!==undefined)return setMode('focus',+d.piece)
 if(d.phase!==undefined)return seek(+d.phase)
 if(d.cam){modal.close();return $('[data-face="'+d.cam+'"]').click()}
 if(d.section){
  section=d.section;render();return
 }
 if(d.muscle){modal.close();return choose(+d.muscle)}
 if(d.highlight){
  group=+d.highlight
  for(const b of all('[data-highlight]'))b.classList.toggle('selected',+b.dataset.highlight===group)
  if(mode==='skeleton')mode='muscles'
  if(leadFocus.includes(group)){mode='focus';layer(mode)}
  highlight(group);return
 }
 if(d.key){
  if(+d.val===-1)delete draft[d.key];else draft[d.key]=+d.val
  for(const b of btn.parentElement.children)b.classList.toggle('selected',b===btn)
  return
 }
 switch(a){
 case 'close':modal.close();break
 case 'back':back();break
 case 'isolate':setMode(mode==='focus'?'muscles':'focus');break
 case 'camera':camera();break
 case 'toAtlas':choose(group);break
 case 'reload':location.reload();break
 case 'save':bookmark();break
 case 'copy':copyMovement();break
 case 'muscles':groups();break
 case 'help':help();break
 case 'filter':filters();break
 case 'resetFilters':draft={};for(let b of all('[data-key]'))b.classList.toggle('selected',b.dataset.val==='-1');break
 case 'apply':filter={...draft};modal.close();render();break
 case 'clear':filter={};word='';render();break
 case 'download':
  btn.disabled=true;btn.textContent='Dosyalar hazırlanıyor…'
  try{await (await import('./export.js')).download(exercises);btn.textContent='Kaynak kodunu indir'}
  catch(err){console.error(err);btn.textContent='İndirme başarısız. Tekrar dene'}
  btn.disabled=false;break
 default:if(a)stageAction(a)
 }
})
document.addEventListener('keydown',e=>{
 if(modal.open||['INPUT','BUTTON'].includes(e.target.tagName)&&e.key!=='Escape')return
 if(e.key==='Escape'){
  if(document.body.classList.contains('expanded'))expand(false)
  else back()
 }
 if(e.code==='Space'&&current){e.preventDefault();stageAction('play')}
})
// Deep links only accept IDs from the built-in catalog. A fragment never carries
// the user's saved list or any sign-in and query parameters.
function openLink(){
 const q=new URLSearchParams(location.hash.slice(1))
 const id=q.get('egzersiz'),e=Object.hasOwn(byId,id)?byId[id]:null
 const g=Number(q.get('kas')),tag=Number(q.get('yapi')),boneId=Number(q.get('kemik'))
 if(e){
  choose(e.regions.includes(g)?g:e.regions[0])
  detail(id)
  if(['iskelet','odak','kaslar'].includes(q.get('katman')))setMode(({iskelet:'skeleton',odak:'focus',kaslar:'muscles'})[q.get('katman')])
  if(q.get('taraf')==='2')stageAction('side')
  if(q.get('aci')==='1')stageAction('angles')
  if(/^[1-4]$/.test(q.get('evre')))seek(Number(q.get('evre'))-1)
 }else if(part[tag]){
  choose(part[tag].group,true,true);setMode('focus',tag)
 }else if(bones[boneId-100]){
  go('map');setMode('skeleton',boneId,true)
 }else if(muscles[g])choose(g)
 else if(!location.hash)choose(1)
}
async function copyMovement(){
 if(!current)return
 const opts=stageSettings()
 const q=new URLSearchParams({egzersiz:current.id,kas:group,katman:({skeleton:'iskelet',focus:'odak',muscles:'kaslar'})[mode]})
 if(opts.angle)q.set('aci','1')
 if(opts.lead<0)q.set('taraf','2')
 if(opts.phase!==null)q.set('evre',String(opts.phase+1))
 const url=location.origin+location.pathname+'#'+q.toString()
 try{await navigator.clipboard.writeText(url);say('Hareket bağlantısı kopyalandı')}
 catch{
  dialog('Hareket bağlantısı','<label class="search"><input aria-label="Bağlantı" readonly id="copyLink"></label><p>Bağlantıyı seçip kopyalayabilirsin.</p>')
  const field=$('#copyLink');field.value=url;field.select()
 }
}
window.addEventListener('hashchange',openLink)
render();init((g,tag,focusing)=>{
 if(g>=100){expand(false);setMode('skeleton',g);return}
 if(focusing&&part[tag]){
  expand(false);section='info';setMode('focus',tag);return
 }
 choose(g,false)
}).then(()=>{if(location.hash)openLink()})
