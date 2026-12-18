# Maksimum kapasite okuyucu

Pil sağlığı ekran görüntüsünü (iPhone: Ayarlar > Pil > Pil Sağlığı) yükleyince tüm metni
[Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0) ile okuyup
**Maksimum Kapasite** (İngilizce ekranda **Maximum Capacity**) ifadesinden sonra gelen yüzde değerini bulan tek sayfa.
Tanıma tamamen tarayıcıda çalışır; görüntü bir sunucuya gönderilmez.

## Nasıl buluyor
1. Görüntü gri tona çevrilir; koyu temaysa ters çevrilir, genişliği 1000 pikselden küçükse büyütülür.
2. `tur+eng` ile okunur, her kelime konumuyla alınır (`{ blocks: true }`).
3. İfade, OCR hatalarına toleranslı aranır: ı/İ/i farkı ve aksanlar yok sayılır, en fazla 3 karakter hata kabul edilir.
4. Yüzde önce aynı satırda ifadeden sonra, sonra aynı yükseklikte sağda, en son hemen altında aranır.
   `%87`, `87%`, `% 87`, `8O%` gibi yazımlar okunur; değer 1 ile 100 arasında olmalı.
5. Bulunamazsa seyrek metin moduyla (PSM 11) bir kez daha denenir. Sonuç yine yoksa açıkça "bulunamadı" denir.

Bulma fonksiyonu `index.html` içinde `/*FINDER-START*/` ile `/*FINDER-END*/` arasında: `maksimumKapasiteBul(data.blocks, olcek)`.

## Test
```
node test/bulucu.test.js
```
OCR hatası senaryolarını (ı/i, yapışık yazım, O/0, ayrı satır, alttaki değer, dikkat dağıtıcı yüzdeler) dener.
`test/ornekler/` içinde gerçeğe benzer, uydurma örnek ekran görüntüleri var.

## Çalıştırma
Derleme yok. `index.html` dosyasını herhangi bir statik sunucuda (ör. GitHub Pages) açmak yeterli.
İlk okumada tanıma motoru ile Türkçe ve İngilizce dil dosyaları jsDelivr'den bir kez indirilir.
