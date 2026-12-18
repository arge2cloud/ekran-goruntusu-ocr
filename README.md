# Ekran görüntüsünden metin okuma

Bir ekran görüntüsü yükleyip fare ya da parmakla bir alan seçince, o alandaki yazıyı
[Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0) ile metne çeviren tek sayfalık örnek.
Tanıma tamamen tarayıcıda çalışır; görüntü bir sunucuya gönderilmez.

## Özellikler
- Dosya seçme, sürükle-bırak, panodan yapıştırma (Ctrl+V)
- Fare ve dokunmatik ile dikdörtgen alan seçimi, taşıma ve köşelerden boyutlandırma
- Ekranda ölçeklenmiş görüntüden gerçek piksel koordinatına dönüşüm
- Dil: Türkçe (`tur`), İngilizce (`eng`), Türkçe + İngilizce
- İlerleme göstergesi, güven değeri, kopyala düğmesi
- Küçük yazılar için seçimi 2 kat büyüterek okuma seçeneği

## Çalıştırma
Derleme yok. `index.html` dosyasını herhangi bir statik sunucuda (ör. GitHub Pages) açmak yeterli.
İlk okumada tanıma motoru ve dil dosyası jsDelivr'den bir kez indirilir.

## Kendi kodunda kullanım
```js
const worker = await Tesseract.createWorker('tur');
const { data } = await worker.recognize(dosyaVeyaCanvas, {
  rectangle: { left: 700, top: 250, width: 650, height: 220 } // gerçek piksel
});
console.log(data.text);
await worker.terminate();
```
Ekranda çizilen kutuyu gerçek piksele çevirmek için koordinatları
`img.naturalWidth / img.getBoundingClientRect().width` oranıyla çarp.
