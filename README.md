# FORMA · 3B Kas Atlası

Bir kas grubuna dokun, o bölgeyle ilişkili egzersizleri bul ve seçtiğin hareketin tekniğini aynı üç boyutlu model üzerinde izle. Türkçe arayüz, Three.js ve WebGL2 ile çalışır.

![Bench press](thumbs/bench.webp) ![Squat](thumbs/squat.webp) ![Bird dog](thumbs/bird.webp)

## Özellikler

- 22 kas grubu, bağımsız incelenebilen 75 anatomik yapı ve 20 kemik bölgesi
- 60 hareket, dört evreli oynatıcı, yavaşlatma ve nefes ipuçları
- 54 harekette model üzerinden hesaplanan eklem açısı, 13 harekette taraf değiştirme
- Türkçe ve Latince kas araması, ekipman ve seviye filtreleri
- Derin kasları iskelet üzerinde gösteren Odak görünümü
- Tarayıcıya kaydedilen favoriler ve belirli bir hareket evresine bağlantı

## Yerel çalıştırma

Projeyi indirdikten sonra klasör içinde şu komutu çalıştır.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

[Kas atlasını aç](http://127.0.0.1:8080/). Paket kurulumu ve harici API gerekmez. Modeli yüklemek için bir HTTP sunucusu gerekir.

## Kendi sayfana ekle

Web dosyalarını sitendeki `/forma/` yolundan sunuyorsan aşağıdaki örnek squat hareketini alt noktada, açı katmanı açık şekilde gösterir.

```html
<iframe title="3B egzersiz" src="/forma/#egzersiz=squat&evre=3&aci=1"
        style="width:100%;height:92dvh;border:0"></iframe>
```

Diğer örnekleri ve modüllerin görevlerini [geliştirici rehberinde](README.txt) bulabilirsin.

## Testler

Node.js 22 veya üstüyle `node --test tests/atlas.test.mjs` komutunu çalıştır. Testler model dosyasını açar, kas ve kemik eşleştirmelerini, hareket evrelerini ve sağ-sol geçişlerini kontrol eder.

## Kaynaklar ve kapsam

Eğitim amaçlı canlandırmalar eklem dönüşümleriyle üretilir. Model, kişisel teknik değerlendirmesi veya kas aktivitesi ölçümü yapmaz. Ekranda gösterilen açılar modelin geometrisine aittir. Anatomi ve egzersiz kartları ilgili kaynaklara bağlantı içerir.

Model [Écorché](https://github.com/Charleeh/ecorche), BodyParts3D ve Z-Anatomy verilerinden uyarlanmıştır. Uyarlanmış model ve bu modelden üretilen görseller [CC BY-SA 4.0](CC-BY-SA-4.0.txt) lisanslıdır. [Katkılar ve değişiklikler](model-credits.txt) · [Three.js lisansı](three-license.txt) · [Inter lisansı](inter-license.txt)
