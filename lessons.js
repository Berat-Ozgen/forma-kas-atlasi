// The clock goes from the beginning of one repetition to the beginning of the next.
// startAtEnd reverses the rig for movements which begin at the top.
const ace=path=>'https://www.acefitness.org/resources/everyone/exercise-library/'+path+'/'
const aaos=path=>'https://orthoinfo.aaos.org/en/recovery/'+path+'-conditioning-program/'
const mayo=path=>'https://www.mayoclinic.org/healthy-lifestyle/fitness/'+path
const general=mayo('in-depth/weight-training/art-20045842'),upper=aaos('rotator-cuff-and-shoulder'),lower=aaos('hip'),spine=aaos('spine'),ankle=aaos('foot-and-ankle')
const push=ace('41/push-up'),chest=mayo('multimedia/chest-press/vid-20084677'),curl=mayo('multimedia/biceps-curl/vid-20084675')
const squat=mayo('multimedia/squat/vid-20084682'),hinge=ace('317/romanian-deadlift'),core='https://health.clevelandclinic.org/best-core-exercises'
const wrist='https://www.orthoinfo.org/globalassets/pdfs/2024-therapeutic-exercise-program-for-lateral-and-medial-epicondylitis.pdf'
const row=mayo('multimedia/bent-over-row/vid-20084680'),nhs='https://www.nhs.uk/live-well/exercise/sitting-exercises/'
const info={}
function add(ids,source,phases,cue,tip,aliases='',joint=''){
 for(const id of ids.split(' '))info[id]={source,phases:phases.split('|'),cue,tip,aliases,joint}
}
const press='İndir|Alt nokta|Yukarı it',bend='Bük|Üst nokta|Uzat',lift='Kaldır|Üst nokta|İndir',legs='Alçal|Alt nokta|Doğrul',draw='Çek|Sıkıştır|Uzat',calf='Yüksel|Üst nokta|Alçal'
add('bench',ace('body-part/chest'),press,'Ön kollarını dik, ayaklarını yerde tut.','Barı göğsünden sektirme. Ağır denemelerde gözcü ve uygun güvenlik desteği kullan.','barbell göğüs presi düz sehpa','elbow')
add('push',push,'Alçal|Alt nokta|Zemini it','Göğüs ve kalça aynı anda yükselsin.','Başını zemine uzatmak yerine boynunu gövdenle aynı hizada tut.','push up pushup','elbow')
add('incline',ace('25/incline-chest-press'),press,'Ağırlıklar üst göğsünün iki yanında olsun.','Dambıllar yükselirken belinin sehpadan daha fazla ayrılmasına izin verme.','üst göğüs eğimli sehpa','elbow')
add('fly',ace('21/lying-chest-fly'),'Yana aç|Açık konum|Birleştir','Dirseğin hafif bükülü açısını koru.','Kollarını omuzlarını zorlayacak kadar geriye götürme. Rahat hareket aralığında kal.','göğüs açış kelebek','elbow')
add('press',chest,press,'İki bileğini dirseklerinin üzerinde tut.','Dambılları yukarıda çarpıştırma. İki kolun da aynı hızda hareket etsin.','dambıl göğüs presi','elbow')
add('knees',push,'Alçal|Alt nokta|Zemini it','Diz, kalça ve omuzların bir çizgide kalsın.','Alçalırken kalçanı topuklarına doğru çekme. Hareket aralığını gerekirse kısalt.','knee push up modifiye şınav','elbow')
add('overhead',ace('186/seated-shoulder-press'),'Yukarı it|Baş üstü|İndir','Bilek ve dirsek aynı doğrultuda olsun.','Kaburgalarını öne çıkarmaktan kaçın. Ağırlığın başının arkasına kaçmasına izin verme.','omuz presi overhead press','elbow')
add('lateral',ace('26/lateral-raise'),lift,'Dirsekler ve eller birlikte yükselsin.','Gövdeni yana sallama. Omuzlarını kulaklarından uzak tut.','yana açış yan omuz','shoulder')
add('front',upper,lift,'Kolların omuz hizasına yaklaşsın.','Dambıllara hız kazandırmak için gövdeni arkaya yatırma.','öne kaldırış ön omuz','shoulder')
add('curl',curl,bend,'Bilekler düz, dirsekler gövdene yakın olsun.','Kaldırışı belinden hız alarak başlatma. Üst kolun konumunu koru.','pazu biseps biceps ön kol','elbow')
add('hammer',ace('10/hammer-curl'),bend,'Başparmakların yukarı bakacak şekilde nötr tutuşu koru.','Elini içe ya da dışa döndürme. Ağırlık omuzuna değmek zorunda değil.','çekiç nötr tutuş','elbow')
add('reversecurl',ace('body-part/arms'),bend,'Elinin sırtı ön kolunla aynı çizgide kalsın.','Bileğini aşağı düşürme. Tutuş bozuluyorsa ağırlığı azalt.','ters tutuş pazu','elbow')
add('kick',mayo('multimedia/triceps-kickback/vid-20084667'),'Geri uzat|Açık dirsek|Geri dön','Üst kolun gövde hizasında sabit kalsın.','Dambılı savurmak yerine yalnızca dirseği aç. Omuzun öne düşmesin.','arka kol geriye açış','elbow')
add('narrow',push,'Alçal|Alt nokta|Yukarı it','Dirseklerini gövdene yakın tut.','Ellerini zorla birleştirme. Bileğini rahat tutan bir aralık seç.','close grip push up dar tutuş','elbow')
add('skull',ace('body-part/arms'),'Dirseği bük|Alt nokta|Dirseği aç','Ağırlıklar yüzünün iki yanında olsun.','Dirsekleri dışarı savurma. Ağırlıkları doğrudan yüzünün üzerine indirme.','skull crusher lying extension','elbow')
add('crunch',spine,'Kıvrıl|Üst nokta|Geri dön','Kürek kemiklerini hafifçe yerden kaldır.','Başını öne çekme. Gövde hareketini boynunla başlatmamaya dikkat et.','crunch karın mekik')
add('raise',core,lift,'Belin zeminden kalkmadan hareketi sınırla.','Bacaklarını savurma. Belini kontrol etmek zorlaşırsa dizlerini hafifçe bük.','leg raise bacak kaldırma','hip')
add('tap',core,'Yana uzan|Topuğa yaklaş|Diğer yana','Kalçanı yerde, omuzlarını hafifçe yukarıda tut.','Topuğa erişmek uğruna boynunu öne itme. Topuklarını biraz yaklaştırabilirsin.','heel touch')
add('side',general,'Yana eğil|Yan konum|Doğrul','Yalnızca rahatça kontrol edebildiğin kadar eğil.','Ağırlığın seni öne veya geriye döndürmesine izin verme.','side bend oblik')
add('row',row,draw,'Dirsekleri alt kaburgalara doğru götür.','Ağırlığı kaldırmak için göğsünü yukarı fırlatma. Gövde açın sabit kalsın.','sırt kürek dambıl row','elbow')
add('underrow',row,draw,'Barı gövdene yakın taşırken bileklerini düz tut.','Belini yuvarlama. Dirseklerini yukarı ve geriye yönelt.','reverse grip barbell row','elbow')
add('reverse',mayo('multimedia/reverse-fly/vid-20084679'),'Yana aç|Açık konum|İndir','Kürek kemiklerini kontrollü yaklaştır.','Dirseklerini giderek daha fazla büküyorsan ağırlığı azalt.','arka omuz ters açış','shoulder')
add('shrug',ace('75/standing-shrug'),lift,'Omuzların düz bir hat üzerinde yükselsin.','Omuzlarını daire şeklinde çevirme. Çeneni ileri itme.','omuz silkme trapez')
add('rdl',hinge,'Kalçayı geriye it|Alt nokta|Kalçayı aç','Ağırlıkları bacaklarına yakın tut.','Daha aşağı inmek için belini yuvarlama. Başlangıç konumunda kalçanı gereğinden fazla ileri itme.','rdl romen deadlift','hip')
add('hinge',hinge,'Kalçayı geri it|Eğik konum|Doğrul','Gövdeni kalçandan bir bütün olarak öne yatır.','Hareketi çömelmeye çevirme. Dizlerde hafif bir esneme yeterli.','hip hinge good morning','hip')
add('bridge',spine,lift,'İtiş topuklardan gelsin, dizlerin paralel kalsın.','Üst noktada belini daha fazla bükerek yükselmeye çalışma.','glute bridge kalça köprüsü','hip')
add('squat',squat,legs,'Dizler ayak parmaklarıyla aynı yönü izlesin.','Topukların kalkıyorsa çömelme derinliğini azalt. Ayağının tamamıyla zemini it.','çömelme bodyweight squat','knee')
add('dbsquat',squat,legs,'Dambıllar bacaklarının iki yanında kalsın.','Omuzları öne düşürüp ağırlıkları dizlerin önünde sallama.','dambılla çömelme','knee')
add('sumo',squat,legs,'Dizlerin dışa dönük ayaklarını izlesin.','Ayaklarını dengeni kaybedecek kadar geniş açma. Dizlerin içe kapanmasın.','geniş çömelme','knee')
add('adduct',lower,'Yana taşı|Açık konum|İçe getir','Pelvisini düz tut ve hafif bir destek kullan.','Bacağını geri savurarak hız alma. Hareket küçük ve kontrollü olabilir.','adduction iç bacak','hip')
add('curlleg',mayo('in-depth/strength-training/art-20046031'),bend,'Dizin gövdenin altında kalsın.','Topuğunu kaldırmak için uyluğunu öne taşıma.','hamstring curl diz bükme','knee')
add('calf',ankle,calf,'Yükü ayağın ön bölümüne dengeli dağıt.','Ayak bileklerini dışa kaçırma. Aşağıda sekmeden yeni tekrara başla.','topuk kaldırma baldır','ankle')
add('dbcalf',mayo('multimedia/calf-raise/vid-20084681'),calf,'Ağırlıkları sabit tutarak dik yüksel.','Dizlerinden yaylanma. Denge bozuluyorsa ağırlıksız çalış.','weighted calf raise','ankle')
add('sitcalf',ankle,calf,'Ayak parmak kökleri zeminde kalsın.','Dizlerinden ivme alma. Yalnızca topuklarını kaldırmaya odaklan.','soleus seated calf raise','ankle')
add('toe sittoe',ankle,lift,'Topukları zeminden ayırmadan ön ayağı kaldır.','Ayak bileğini içe ya da dışa yatırma. Ayak parmaklarını sıkma.','tibialis raise dorsifleksiyon','ankle')
add('pull',ace('191/pull-ups'),'Yukarı çek|Bar hizası|Kontrollü in','Dirseklerini yanlarına ve aşağıya çek.','Bacaklarla hız alma. Çeneni öne uzatmadan çıkabildiğin seviyede dur.','pull up pullup geniş tutuş','elbow')
add('chin',ace('190/chin-ups'),'Yukarı çek|Bar hizası|Kontrollü in','Avuçların yüzüne baksın. Dirsekler aşağı ilerlesin.','Gövdeni savurma. Omuz kontrolünü kaybetmeden alçal.','chin up chinup','elbow')
add('pulldown',ace('158/seated-lat-pulldown'),'Aşağı çek|Göğüs hizası|Geri bırak','Dirseklerin aşağı hareketi bitince dur.','Barı ensene indirme. Gövdeni her tekrarda daha geriye yatırma.','lat pull down kanat çekiş','elbow')
add('cablerow',ace('48/seated-row'),draw,'Kürek kemiklerini birbirine yaklaştır.','Başını öne uzatma. Tutacağı gövdeyi geriye yatırarak çekme.','seated cable row kürek','elbow')
add('pressdown',ace('3/triceps-pressdown'),'Aşağı it|Açık dirsek|Bük','Dirseğin gövdenle aynı hizada dursun.','Omuzlarını öne düşürüp vücut ağırlığınla barın üzerine yüklenme.','arka kol pushdown press down','elbow')
add('barcurl',mayo('multimedia/biceps-curl/vid-20084678'),bend,'Başını ve göğsünü sabit tut.','Barı kaldırmak için kalçanı ileri itme. Bileklerini düz tut.','bar biceps pazu','elbow')
add('cablecurl',ace('body-part/arms'),bend,'Kablo boyunca kesintisiz direnç hisset.','Öne doğru çekiliyorsan makaraya biraz yaklaş veya yükü azalt.','kablo pazu biceps','elbow')
add('wrist',wrist,bend,'Ön kolunun destekle teması kesilmesin.','Hareketi dirseğinden başlatma. Bileği zorlayarak son açıya götürme.','wrist curl el bileği','wrist')
add('extension',wrist,lift,'El sırtını yukarı taşırken parmaklarını rahat tut.','Ön kolunu destekten kaldırma. Elin yana kaçmasın.','reverse wrist curl ekstansiyon','wrist')
add('external',upper,'Dışa çevir|Dış konum|İçe dön','Dirsek bükülü, üst kol gövdenin yanında kalsın.','Bandı çekmek için gövdeni çevirmekten kaçın.','external rotation omuz rotasyon')
add('internal',upper,'İçe çevir|İç konum|Dışa dön','Dirsek yanda ve bilek düz kalsın.','Elin içeri gelirken omuz başını öne yuvarlama.','internal rotation omuz rotasyon')
add('plus','https://www.acefitness.org/certifiednewsarticle/2384/correct-cues-for-scapular-motion/','Yaklaştır|Alt nokta|Uzaklaştır','Kürek kemiklerin göğüs kafesinin üzerinde kayar.','Dirseklerini bükerek klasik şınava geçme. Hareket mesafesi kısadır.','push up plus skapular şınav','elbow')
add('punch',upper,'Uzan|Üst nokta|Geri çek','Dambıllar tavana doğru birkaç santimetre yükselsin.','Kolunu bükerek göğüs presine dönüştürme. Hareket kürek kemiğinden gelir.','serratus punch yumruk','elbow')
add('split','https://www.acefitness.org/resources/pros/expert-articles/5818/5-lunge-variations-you-need-to-try/',legs,'Ön topuk yere bassın. Arka dizin aşağı doğru ilerlesin.','Ayaklarını tek çizgiye koyma. Aralarında denge sağlayacak kadar yan mesafe bırak.','split squat hamle sabit lunge','knee')
add('onebridge',spine,lift,'Serbest bacağın ve gövden aynı doğrultuya yaklaşsın.','Kalçanın bir yanını diğerinden daha yükseğe kaldırma.','single leg glute bridge','hip')
add('onecalf',ankle,calf,'Desteği yalnızca denge için kullan.','Kendini kollarından çekme. Topuk dikey bir çizgide hareket etsin.','tek bacak topuk kaldırma','ankle')
add('abduct',lower,'Yana aç|Dış konum|Geri getir','Destek tarafındaki kalçanı düz tut.','Ayağını dışarı çevirerek ya da gövdeni yana yatırarak mesafeyi artırma.','abduction dış bacak','hip')
add('march sitmarch',nhs,lift,'Dizi gövdene yaklaştırırken gövden dik kalsın.','Dizini yükseltmek için arkaya yaslanma. Gerektiğinde sabit bir destek kullan.','hip marching diz kaldırma','hip')
add('lextend',mayo('multimedia/knee-extension/vid-20084686'),'Dizi aç|Üst nokta|Yavaşça indir','Silindiri ayak bileğinin biraz üzerine yerleştir.','Dizini sertçe kilitleme. Kalçanı oturaktan kaldırma.','leg extension diz ekstansiyon','knee')
add('lcurl',mayo('multimedia/seated-hamstring-curl/vid-20084685'),'Dizi bük|Alt nokta|Uzat','Dizin dönme merkeziyle aynı hizada kalsın.','Kalçanı oturaktan kaldırma ve dirence karşı ani hızlanma.','hamstring leg curl diz fleksiyon','knee')
add('bird',ace('14/bird-dog'),'Uzat|Dengele|Geri getir','Karşı el ve ayağını birbirinden uzaklaştır.','Bacağını belini çukurlaştıracak kadar yükseltme. Pelvisinin dönmesini önle.','bird dog dört ayak kuş köpek','hip')
add('bug',core,'Uzat|Dengele|Topla','Hareket boyunca kaburgalarını ve pelvisini sabit tut.','Belin zeminden ayrılıyorsa kolunu ve bacağını daha kısa mesafeye uzat.','dead bug core','hip')
add('goblet',ace('362/goblet-squat'),legs,'Dambılı göğsüne yakın, dirseklerini aşağıda tut.','Ağırlığın seni öne çekmesine izin verme. Topukların kalkmadan alçal.','dambıl çömelme','knee')
const startsHigh='bench incline fly press skull adduct'.split(' ')
const inhaleFirst='bench push incline fly press knees narrow skull rdl hinge squat dbsquat sumo plus split goblet side adduct'.split(' ')
const unilateral='adduct curlleg side internal external onebridge onecalf abduct march sitmarch split bird bug'.split(' ')
const shorter='wrist extension sittoe toe calf dbcalf sitcalf onecalf shrug punch plus'.split(' ')
const upperStarts={
 bench:['Düz sehpaya uzan. Barı omuzlarından biraz geniş tutarak göğüs üzerinde dengele.','Barı orta göğsüne doğru kontrollü indir.','Kürek kemiklerini sabit tutarak yukarı it.'],
 incline:['Eğimli sehpada sırtını yasla. Dambılları omuzlarının üzerinde dengele.','Ağırlıkları üst göğsünün iki yanına doğru açarak indir.','Bilekler dirseklerin üzerinde kalırken yukarı it.'],
 press:['Düz sehpada dambılları göğsünün üzerinde tut. Ayaklarını yere bas.','Dambılları iki yana kontrollü indir.','İki kolunu aynı anda açarak yukarı it.'],
 adduct:['Ayaklarını birbirine yakın tutarak dik dur.','Çalışan bacağını yana aç.','Gövden sabitken bacağını orta hatta yaklaştır.']
}
export function lesson(e){
 const id=e.id,d=info[id],exhale=!inhaleFirst.includes(id),steps=upperStarts[id]||e.steps
 const names=['Başlangıç',...d.phases],breath=['Rahat nefes',exhale?'Nefes ver':'Nefes al','Nefesi tutma',exhale?'Nefes al':'Nefes ver']
 if(id==='tap')breath.fill('Akıcı nefes')
 const texts=[steps[0],steps[1],d.cue,steps[2]]
 return {...d,names,breath,texts,reversed:startsHigh.includes(id),single:unilateral.includes(id),duration:shorter.includes(id)?3700:['bird','bug','pull','chin','split'].includes(id)?5600:4900}
}
export const marks=[0,.31,.53,.78]
export function phaseAt(f){return f<.08?0:f<.49?1:f<.57?2:3}
export function motion(l,f){
 const part=f<.08?0:f<.49?(f-.08)/.41:f<.57?1:1-(f-.57)/.43
 const t=.5-.5*Math.cos(Math.PI*part)
 return l.reversed?1-t:t
}
export function reference(url){
 return url.includes('acefitness')?'ACE':url.includes('ortho')?'AAOS':url.includes('nhs.uk')?'NHS':url.includes('cleveland')?'Cleveland Clinic':'Mayo Clinic'
}
export {general}
