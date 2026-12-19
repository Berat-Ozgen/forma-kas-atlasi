FORMA 2  |  3B Kas Atlası

Kurulum
ZIP arşivini aç ve forma klasöründe aşağıdaki komutu çalıştır.

    python3 -m http.server 8080

Tarayıcıda http://localhost:8080 adresini aç. ES modülleri ve fetch
kullanıldığından dosyaları bir HTTP sunucusundan sun. Harici API, veritabanı
ve paket kurulumu gerekmez. Model, küçük resimler, yazı tipi ve Three.js
birlikte gelir. Dışarıdaki kaynak sayfalarını okumak için internet gerekir.

Kendi fitness uygulamana ekleme
Klasörü, örneğin public/forma altına olduğu gibi kopyala. Sayfana bu örnekteki
gibi ekleyebilirsin. Ana uygulaman farklı bir dizin kullanıyorsa yolu güncelle.

    <iframe title="3B egzersiz" src="/forma/#egzersiz=squat&aci=1&evre=3"
      style="display:block;width:100%;height:92dvh;border:0"></iframe>

Adresten başlangıç seçimi
#kas=12                               Ön bacak egzersizleri
#yapi=3                               Küçük göğüs kası
#yapi=70                              Soleus
#kemik=108                            Kürek kemiği
#egzersiz=bench                       Bench press
#egzersiz=squat&evre=3&aci=1          Alt noktada duraklatılmış squat
#egzersiz=bird&taraf=2&katman=iskelet Diğer taraftan bird dog

Egzersiz görünümündeki bağlantı simgesi, hareketin adresini kopyalar.
Duraklatılmış hareketin geçerli evresi 1–4 arası bir sayıyla aktarılır.
Serbest kamera konumu ve milisaniye bilgisi kopyalanmaz. katman alanı
kaslar, iskelet veya odak olabilir. kas parametresi egzersizin bölgelerinden
biriyse mavi vurguyu değiştirir. Kopyalanan adres siteye erişim izni vermez.
Kaydedilen hareketler yalnızca ilgili tarayıcının localStorage alanına yazılır.

Kaynak dosyalar
• index.html ve style.css görünümü, app.js seçimler ve aramayı yönetir.
• data.js 22 kas grubunu, 60 egzersizi, ekipmanları ve kameraları tanımlar.
  regions dizisinin ilk elemanı ana bölge, diğerleri yardımcı bölgelerdir.
• anatomy.js grup ve kemik bilgilerini, structures.js seçilebilen 75 yapının
  Latince adını, bağlantılarını ve işlevini içerir. Yapı numaraları 1–75,
  kemik numaraları 100–119 aralığındadır. Bir yapı bir kas bölümü, bir tendon
  veya birlikte gösterilen birkaç kas olabilir.
• lessons.js egzersize ait evreleri, zamanlamayı, nefes ipuçlarını, hata
  açıklamalarını, arama adlarını, eklem seçimini ve kaynakları tutar.
• atlas.js sahneyi yönetir. init(callback) seçimi (bölge veya kemik kimliği,
  yapı etiketi, odak durumu) ile bildirir. animate('bench',1) örnek hareketi
  başlatır. Bu işlevler index.html içindeki görüntüleyici elemanlarını kullanır.
• pose.js içindeki pose(id,t,lead) ile 19 dönüşüm matrisi ve ekipman üretilir.
  t hareketin iki ucu arasında 0–1 aralığındadır. lead tek taraflı hareketlerde
  1 veya -1 olur. Saatten t değerine geçişi lessons.js içindeki motion yapar.
• draw.js Three.js ve WebGL2 kullanır. WebGL2 bulunmazsa aynı geometriyi
  yazılımla çizer. Büyük yakınlaştırmalarda performans cihaza göre değişir.
  forma.bin gzip ile sıkıştırılmış modeldir. draw.js içindeki unpack okur.
  Bu dosyayı normal ikili dosya olarak sun.
• Yeni egzersiz eklerken data.js, lessons.js, pose.js ve thumbs/<id>.webp
  dosyalarını birlikte güncelle. Yeni modülleri export.js listesine de ekle.

Sınırlar ve kaynaklar
Animasyonlar öğretici amaçla yaklaşık eklem hareketleriyle oluşturuldu.
Model hareket yakalama verisine dayanmaz. Açılar modelin iki segmenti arasındaki
3B açılardır. Renkler kas gruplarını ayırt etmek içindir. Kişisel form analizi,
klinik ölçüm veya kas aktivasyonu ölçümü yapılmaz. Bazı rehberler aynı hareketin
farklı bir varyasyonunu veya genel teknik ilkelerini anlatır. Her bilgi kartında
ilgili bağlantıyı, uygulamanın kullanım rehberinde genel kaynakları bulabilirsin.

Uyarlanmış model ve bu modelden üretilen görseller CC BY-SA 4.0 lisanslıdır.
Katkıları ve değişiklik bildirimlerini koru. Ayrıntılar model-credits.txt
ve CC-BY-SA-4.0.txt dosyalarındadır. Three.js ve Inter lisansları da dahildir.
