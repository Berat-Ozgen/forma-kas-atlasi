// Numbered as in anatomy.js and forma.bin. Each line names the selected
// structure (or set of meshes), its attachments and its role in movement.
const rows=`
Pectoralis major · pars clavicularis|Köprücük kemiğinin iç yarısından üst kol kemiğine uzanır.|Kolu öne kaldırmaya ve göğüs önünde içe çekmeye yardım eder.
Pectoralis major · pars sternocostalis|Göğüs kemiği ve üst kaburga kıkırdaklarından üst kol kemiğine uzanır.|Üst kolu gövdeye yaklaştırır. Öne kaldırılmış kolu aşağı ve geriye getirmeye de yardım eder.
Pectoralis minor|3–5. kaburgalardan kürek kemiğinin öne uzanan kancamsı çıkıntısına tutunur.|Kürek kemiğini göğüs kafesine yakın tutar. Omzu öne ve aşağı çekmeye yardım eder.
Deltoideus · pars clavicularis|Köprücük kemiğinin dış üçte birinden üst kol kemiğinin dışına uzanır.|Üst kolu öne kaldırır ve içe dönmesine yardım eder.
Deltoideus · pars acromialis|Omuz tepesindeki akromiondan üst kol kemiğinin dışına uzanır.|Üst kolu gövdeden uzaklaştırarak yana kaldırır.
Deltoideus · pars spinalis|Kürek kemiğinin arkasındaki kemik çıkıntıdan üst kola uzanır.|Üst kolu geriye götürür. Kol omuz hizasındayken arkaya açmaya yardım eder.
Biceps brachii · caput longum|Kürek kemiğinde omuz yuvasının üstünden başlar. Diğer başla birlikte radiusa tutunur.|Dirseği büker ve ön kolu avuç yukarı bakacak şekilde döndürür. Tendonu omuz ekleminden geçer.
Biceps brachii · caput breve|Kürek kemiğinin kancamsı çıkıntısından ön koldaki radiusa uzanır.|Uzun başla birlikte dirseği büker ve avucu yukarı çevirir. Üst kolun öne gelmesine de yardım eder.
Brachialis|Üst kol kemiğinin alt yarısından dirsek kemiğinin önüne uzanır.|Bisepsin altında yer alır. Avuç hangi yöne bakarsa baksın dirseği büker.
Triceps brachii · caput longum|Kürek kemiğinde omuz yuvasının altından dirsek ucuna uzanır.|Dirseği açar. Omuz eklemini de geçtiği için kolu geriye ve gövdeye doğru çekmeye yardım eder.
Triceps brachii · caput laterale|Üst kol kemiğinin arka dış tarafından ortak tendonla dirsek ucuna uzanır.|Ön kolu üst koldan uzaklaştırarak dirseği açar.
Triceps brachii · caput mediale|Üst kol kemiğinin arka yüzünün alt bölümünden dirsek ucuna uzanır.|Diğer iki başın derininde bulunur. Dirseğin açılmasına katkı verir.
Anconeus|Üst kol kemiğinin dış dirsek çıkıntısından dirsek kemiğinin arka üst bölümüne uzanır.|Dirseği açarken trisepse yardım eder ve eklemi dengeler.
Brachioradialis|Üst kol kemiğinin dış kenarından radiusun el bileğine yakın ucuna iner.|Özellikle başparmak yukarı bakarken dirseği büker. Bilek eklemini geçmez.
Flexor carpi radialis|Dirseğin iç yanından ikinci ve üçüncü el tarak kemiklerinin tabanına uzanır.|Bileği avuç yönüne büker ve başparmak tarafına çeker.
Flexor carpi ulnaris|Dirseğin iç yanı ve ulnadan, bileğin serçe parmak tarafına uzanır.|Bileği avuç yönüne büker ve serçe parmak tarafına çeker.
Pronator teres|Dirseğin iç yanı ve ulnadan radiusun orta bölümüne çapraz uzanır.|Ön kolu döndürerek avucun aşağı bakmasını sağlar. Dirsek bükmeye de yardım eder.
Palmaris longus|Dirseğin iç yanından avuç içindeki geniş bağ dokusuna uzanır.|Avuç içindeki bağ dokusunu gerer. El bileğini bükmeye de katkı verir.
Flexor digitorum superficialis et profundus|Ön kolun ön tarafından ikinci ila beşinci parmağın orta ve uç kemiklerine uzanırlar.|Yüzeysel kas parmakların orta eklemlerini, derin kas uç eklemlerini büker. Birlikte kavramaya katkı verirler.
Rectus abdominis|Pubis kemiğinden göğüs kemiğinin alt ucuna ve 5–7. kaburga kıkırdaklarına uzanır.|Göğüs kafesini pelvise yaklaştırır. Pelvisin öne doğru devrilmesini de sınırlar.
Obliquus externus abdominis|Alt sekiz kaburgadan karın orta hattına, pubise ve leğen kemiğinin üst kenarına uzanır.|Tek taraflı kasıldığında gövdeyi aynı yana eğer ve karşı tarafa döndürür.
Obliquus internus abdominis|Bel fasyası, leğen kemiği ve kasık bağından alt kaburgalara ve karın orta hattına uzanır.|Tek taraflı çalışırken gövdeyi aynı tarafa döndürür. Karşı taraftaki dış oblikle birlikte çalışır.
Transversus abdominis|Alt kaburgalar, bel fasyası, leğen kemiği ve kasık bölgesinden karın orta hattına yayılır.|Yatay lifleriyle karın duvarını sıkıştırır ve gövdenin dengelenmesine katkı verir.
Latissimus dorsi|Alt sırt, bel fasyası, pelvis ve alt kaburgalardan üst kol kemiğine uzanır.|Üst kolu aşağıya, gövdeye ve arkaya çeker. İç rotasyona yardım eder.
Teres major|Kürek kemiğinin alt köşesinden üst kol kemiğinin ön iç tarafına uzanır.|Kolu gövdeye yaklaştırır, içe döndürür ve geriye götürür.
Trapezius · pars descendens|Kafatası tabanı ve ense bağından köprücük kemiğinin dış ucuna uzanır.|Kürek kemiğini yukarı taşır. Alt liflerle birlikte omuz yuvasının yukarı dönmesine yardım eder.
Trapezius · pars transversa|Alt boyun ve üst sırt omurlarından kürek kemiğinin arka çıkıntısına ve omuz tepesine uzanır.|Kürek kemiğini geriye, omurgaya doğru çeker.
Trapezius · pars ascendens|Alt sırt omurlarından kürek kemiği çıkıntısının iç ucuna uzanır.|Kürek kemiğini aşağı çeker ve kol yükselirken kürek kemiğinin yukarı dönüşünü destekler.
Rhomboideus major|Üst sırt omurlarından kürek kemiğinin omurgaya bakan kenarının alt bölümüne uzanır.|Kürek kemiğini omurgaya yaklaştırır ve aşağı dönmesine katkı verir.
Rhomboideus minor|Boyun ile sırtın birleştiği bölümden kürek kemiğinin iç kenarına uzanır.|Büyük romboidin hemen üstünde yer alır. Kürek kemiğini omurgaya yaklaştırıp dengeler.
Levator scapulae|İlk dört boyun omurundan kürek kemiğinin üst iç köşesine uzanır.|Kürek kemiğini yükseltir. Kürek kemiği sabitken boynun aynı tarafa eğilmesine katkı verir.
Iliocostalis|Pelvis ve sakrumdan kaburgalara, üst lifleriyle boyun omurlarına uzanır.|Omurgayı doğrultan grubun en dış bölümüdür. Gövdeyi aynı tarafa eğmeye de yardım eder.
Longissimus|Sakrum ve omur çıkıntılarından üst omurlara, kaburgalara ve kafatası tabanına uzanır.|İki taraf birlikte omurgayı doğrultur. Tek taraf aynı yana eğilmeyi destekler.
Multifidus|Sakrum ve omur çıkıntıları ile birkaç seviye yukarıdaki omurlar arasında kısa demetler kurar.|Komşu omurlar arasındaki hareketi kontrol eder. Gövdenin doğrulmasına ve karşı yana dönmesine yardım eder.
Quadratus lumborum|Leğen kemiğinin üst kenarından ilk dört bel omuruna ve 12. kaburgaya uzanır.|Gövdeyi yana büker. Solunum sırasında en alt kaburgayı sabitlemeye yardım eder.
Spinalis|Omurların arkadaki çıkıntılarını birbirine bağlayarak sırtın orta hattında ilerler.|Omurgayı doğrultan kasların orta hatta en yakın bölümüdür. Sırtın açılmasına yardım eder.
Gluteus maximus|Pelvisin arka yüzü, sakrum ve kuyruk sokumundan uyluk kemiğine ve dış uyluk bandına uzanır.|Kalçayı açar ve uyluğu dışa döndürür. Oturur konumdan kalkarken kalçanın açılmasına güç sağlar.
Piriformis|Sakrumun ön yüzünden uyluk kemiğinin dış üst çıkıntısına uzanır.|Kalça düzken uyluğu dışa döndürür. Kalça bükülü olduğunda uyluğun yana açılmasına yardım eder.
Rectus femoris|Kalça kemiğinin önünden başlar. Diz kapağı ve diz kapağı bağı üzerinden kaval kemiğine tutunur.|Kuadrisepsin hem kalçayı hem dizi geçen bölümüdür. Dizi açar ve uyluğu gövdeye yaklaştırır.
Vastus lateralis|Uyluk kemiğinin dış yanından diz kapağına, oradan diz kapağı bağı ile kaval kemiğine uzanır.|Dizi açar. Önden bakıldığında uyluğun dış tarafındaki geniş kas kütlesidir.
Vastus medialis|Uyluk kemiğinin iç yanından diz kapağına ve devamında kaval kemiğine ulaşır.|Dizi açar ve diz kapağının hareketi sırasında dengesine katkı sağlar.
Vastus intermedius|Uyluk kemiğinin ön ve dış yüzlerinden ortak kuadriseps tendonuna katılır.|Rectus femorisin hemen altında yer alır. Dizi açar ve kalça eklemini geçmez.
Sartorius|Kalça kemiğinin ön üst çıkıntısından çapraz uzanarak kaval kemiğinin iç üst yüzüne tutunur.|Uyluğu öne ve yana kaldırır, dışa döndürür ve dizi büker. Kuadrisepsin yanından geçen ayrı bir kastır.
Biceps femoris · caput longum|Oturma kemiğinden kamış kemiğinin başına uzanır.|Kalçayı açar ve dizi büker. Diz bükülüyken alt bacağı dışa çevirmeye de yardım eder.
Biceps femoris · caput breve|Uyluk kemiğinin arka yüzünden kamış kemiğinin başına uzanır.|Dizi büker ve bükülü alt bacağı dışa döndürür. Kalça eklemini geçmez.
Semitendinosus|Oturma kemiğinden kaval kemiğinin iç üst yüzüne uzanır. Alt bölümünde uzun bir tendon bulunur.|Kalçayı açar, dizi büker ve bükülü alt bacağı içe çevirir.
Semimembranosus|Oturma kemiğinden kaval kemiğinin üst iç bölümünün arkasına uzanır.|Kalçayı açar, dizi büker ve diz bükülüyken alt bacağın içe dönmesine yardım eder.
Adductor longus|Pubis kemiğinden uyluk kemiğinin arka yüzünün orta bölümüne uzanır.|Uyluğu gövdenin orta hattına yaklaştırır. Kalçanın bükülmesine de katkı verir.
Adductor brevis|Pubis kemiğinden uyluk kemiğinin arka üst bölümüne uzanır.|Uzun yaklaştırıcının derininde bulunur. Uyluğu içeri çeker ve kalçanın bükülmesini destekler.
Adductor magnus|Pubis ve oturma kemiğinden uyluk kemiğinin arka yüzü boyunca dizin iç üst tarafına kadar yayılır.|Uyluğu orta hatta çeker. Oturma kemiğinden başlayan lifleri kalçanın açılmasına da yardım eder.
Gracilis|Pubis kemiğinden başlayarak dizi geçer ve kaval kemiğinin iç yüzüne ulaşır.|Uyluğu içeri çeker, dizi büker ve bükülü alt bacağı içe döndürür.
Pectineus|Pubis kemiğinin üst kenarından uyluk kemiğinin arka üst bölümüne uzanır.|Uyluğu hem öne kaldırır hem de orta hatta yaklaştırır.
Gastrocnemius · caput mediale|Uyluk kemiğinin dize yakın iç tarafından Aşil tendonu üzerinden topuğa uzanır.|Topuğu yükseltir. Diz eklemini geçtiği için dizi bükmeye de katkı verir.
Gastrocnemius · caput laterale|Uyluk kemiğinin dize yakın dış tarafından Aşil tendonu üzerinden topuğa uzanır.|İç başla birlikte topuğu yükseltir. Dizin bükülmesine de yardım eder.
Plantaris|Uyluk kemiğinin dış alt bölümünden çok uzun ve ince bir tendonla topuğa uzanır.|Ayak bileğinde topuk kaldırmaya ve dizin bükülmesine küçük bir katkı sağlar.
Tendo calcaneus|Gastroknemius ve soleus kaslarını topuk kemiğinin arkasına bağlar.|Bu tendon kasların ürettiği kuvveti topuğa aktarır. Kendi başına kasılmaz.
Tibialis anterior|Kaval kemiğinin dış yüzünden ayağın iç tarafındaki ilk tarak kemiğine ve iç kama kemiğine uzanır.|Ayağın ön kısmını kaldırır ve tabanı içe çevirir.
Extensor digitorum longus|Kaval ve kamış kemiklerinden ayağın dıştaki dört parmağına uzanır.|İkinci ila beşinci ayak parmaklarını açar. Ayak önünü kaldırmaya yardım eder.
Extensor hallucis longus|Kamış kemiğinin ön yüzünden ayak başparmağının uç kemiğine uzanır.|Ayak başparmağını yukarı kaldırır. Ayak bileğinde ayağın öne doğru kalkmasına katkı verir.
Supraspinatus|Kürek kemiğinin arka çıkıntısının üstünden üst kol kemiğinin büyük çıkıntısına uzanır.|Kolun yana kaldırılmasına, özellikle hareketin başlamasına yardım eder. Omuz eklemini dengeler.
Infraspinatus|Kürek kemiğinin arka çıkıntısının altından üst kol kemiğinin büyük çıkıntısına uzanır.|Üst kolu dışa döndürür ve üst kol kemiğinin başını omuz yuvasında dengeler.
Teres minor|Kürek kemiğinin dış kenarından üst kol kemiğinin büyük çıkıntısına uzanır.|Üst kolu dışa döndürür. Rotator manşetin bir parçası olarak omuz eklemini dengeler.
Subscapularis|Kürek kemiğinin göğüs kafesine bakan yüzünden üst kol kemiğinin küçük çıkıntısına uzanır.|Üst kolu içe döndürür. Omuz hareket ederken üst kol kemiğinin başını dengeler.
Serratus anterior|Üst sekiz veya dokuz kaburgadan kürek kemiğinin iç kenarının ön yüzüne uzanır.|Kürek kemiğini göğüs kafesine yakın tutarken öne kaydırır. Kol yukarı kalkarken kürek kemiğinin dönüşüne katkı verir.
Gluteus medius|Leğen kemiğinin dış yüzünden uyluk kemiğinin büyük çıkıntısının dışına tutunur.|Uyluğu yana kaldırır. Tek ayak üzerinde dururken pelvisin karşı tarafa düşmesini sınırlar.
Gluteus minimus|Leğen kemiğinin dış yüzünden uyluk kemiğinin büyük çıkıntısının önüne tutunur.|Orta kalça kasının derininde bulunur. Uyluğu yana açar, içe döndürür ve pelvisi dengeler.
Tensor fasciae latae|Leğen kemiğinin ön dış kenarından uyluğun dışındaki iliotibial banda uzanır.|Uyluğun öne, yana ve içe dönüş hareketlerine yardım eder. Bağ dokusunu gererek bacağın dengesini destekler.
Psoas major|Son sırt omuru ile bel omurlarından uyluk kemiğinin küçük çıkıntısına uzanır.|Uyluğu gövdeye yaklaştırır. Bacak sabitken gövdenin kalçadan öne gelmesine yardım eder.
Iliacus|Leğen kemiğinin iç çukurundan büyük psoas ile birleşerek uyluk kemiğinin küçük çıkıntısına uzanır.|Büyük psoas ile birlikte iliopsoası oluşturur. Kalçayı bükerek dizi yukarı taşır.
Soleus|Kaval ve kamış kemiklerinin arkasından Aşil tendonu ile topuk kemiğine tutunur.|Topuğu kaldırır. Dizi geçmediği için diz bükülüyken de ayak bileğine kuvvet uygular.
Extensor carpi radialis longus|Üst kol kemiğinin dış alt kenarından ikinci el tarak kemiğinin tabanına uzanır.|Bileği elin sırtına doğru açar ve başparmak tarafına çeker.
Extensor carpi radialis brevis|Dirseğin dış çıkıntısından üçüncü el tarak kemiğinin tabanına uzanır.|Bileği açar. Kavrama sırasında bileğin konumunu korumaya da yardım eder.
Extensor carpi ulnaris|Dirseğin dış yanı ve ulnanın arkasından beşinci el tarak kemiğine uzanır.|Bileği açar ve serçe parmak tarafına doğru çeker.
Extensor digitorum|Dirseğin dış yanından el sırtındaki dört parmağın açıcı tendonlarına uzanır.|İkinci ila beşinci parmakları açar ve bilek açmaya katkı verir.
Extensor indicis ve extensor digiti minimi|İşaret parmağının açıcısı ulnadan, serçe parmağının açıcısı dirseğin dış yanından başlar.|İşaret ve serçe parmaklarının diğer parmaklardan bağımsız açılmasına yardım ederler.
`.trim().split('\n')
export const structures=Object.fromEntries(rows.map((row,i)=>{
 const [latin,attachments,action]=row.split('|')
 return [i+1,{latin,attachments,action}]
}))
