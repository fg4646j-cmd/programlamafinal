# OOP Sınav Kampı · 50 Soru

Python nesne yönelimli programlama (OOP) sınavına hazırlık için etkileşimli bir soru sitesi.
Sorular dersteki konuları kapsıyor ve hocanın sınav tarzında hazırlandı:

- **Boşluk doldurma** — koddaki boşlukları doldur, ardından programın çıktısını yaz.
- **Çıktı bulma** — kodu kafanda çalıştır, ekrana ne yazılacağını bul.
- **Hata bulma** — orijinal ve düzeltilmiş çıktıyı yaz, hatalı satırı düzelt, hatanın sebebini seç.

Yanlış cevap verdiğinde site nerede hata yaptığını gösteriyor: çıktıyı satır satır karşılaştırıyor ve sık yapılan yanlışlar için özel açıklama veriyor. Her soruda 2 ipucu ve tam bir çözüm açıklaması var. İlerlemen tarayıcına kaydediliyor.

## Bilgi kartları

Sitede ayrıca 10 konuyu anlatan **57 bilgi kartı** var (ana sayfadaki "Bilgi Kartları" düğmesi ya da üst çubuktaki kart simgesi).

- **Deste** modu: kartın önünde soru, arkasında ayrıntılı anlatım, örnek kod, çıktısı ve "Sınavda dikkat" notu var. Karta dokunarak çevir, "Biliyorum" ya da "Tekrar et" diye işaretle.
- **Liste** modu: bütün kartlar açık, konu konu ders notu gibi okunur.
- Konuya göre filtrele, desteyi karıştır, bildiğin kartları gizleyip sadece eksiklerine çalış.
- Kısayollar: `Boşluk` çevir, `←` `→` gez, `B` biliyorum, `T` tekrar et.

Kartlardaki örnek kodların çıktıları da `derle.py` tarafından gerçekten çalıştırılarak üretilir.

## Konular

| # | Konu | Soru |
|---|------|------|
| 1 | Sınıf ve Nesne (`__init__`, `self`, metot) | 4 |
| 2 | Kapsülleme (`__private`, `_protected`, getter/setter, `@property`) | 9 |
| 3 | Nesne İlişkileri (association, aggregation, composition) | 5 |
| 4 | Kalıtım (`super()`, override, `isinstance`, MRO) | 7 |
| 5 | Polimorfizm ve duck typing | 4 |
| 6 | Soyut Sınıflar (`ABC`, `@abstractmethod`) | 4 |
| 7 | Dunder Metotlar (`__str__`, `__repr__`, `__add__`, `__eq__`, `__len__` …) | 6 |
| 8 | Sınıf Değişkenleri, `@classmethod`, `@staticmethod` | 5 |
| 9 | Hata Yönetimi (`try/except/else/finally`, `raise`, özel istisna) | 5 |
| 10 | Modüller (`import`, `as`, `from`) | 1 |

## Çıktı yazım kuralları

- Her `print` çağrısı ayrı bir satırdır.
- Kod bir noktada hata verip duruyorsa, o ana kadarki çıktıları yaz ve son satıra yalnızca hatanın türünü yaz (ör. `TypeError`).

## GitHub Pages ile yayınlama

1. Bu klasörü bir GitHub deposuna yükle (`index.html` deponun kök dizininde olmalı).
2. Depoda **Settings → Pages** bölümüne gir.
3. **Source** olarak `Deploy from a branch`, branch olarak `main` ve klasör olarak `/ (root)` seç, kaydet.
4. Birkaç dakika içinde site `https://<kullanici-adi>.github.io/<depo-adi>/` adresinde açılır.

Site tamamen statiktir; sunucu veya kurulum gerektirmez. `index.html` dosyasına çift tıklayarak bilgisayarda da açılabilir.

## Soru eklemek veya değiştirmek

Sorular `araclar/sorular.py`, bilgi kartları `araclar/kartlar.py` dosyasında yazılıdır. Değişiklikten sonra şunu çalıştır:

```bash
python araclar/derle.py      # doğrular, js/sorular.js ve js/kartlar.js dosyalarını üretir
python araclar/derle.py -v   # her sorunun çıktısını da ekrana yazar
```

`derle.py` her sorunun kodunu gerçekten çalıştırır ve doğru çıktıyı oradan alır; boşluk cevaplarını ve hata düzeltmelerini tek tek deneyerek hepsinin aynı sonucu verdiğini kontrol eder. Bu yüzden cevap anahtarında hesap hatası olamaz. `js/sorular.js` ve `js/kartlar.js` dosyalarını elle düzenleme.

## Dosyalar

```
index.html          sayfa
css/stil.css        tasarım ve animasyonlar
js/uygulama.js      soru gösterme, kontrol, ipucu, ilerleme, bilgi kartları
js/sorular.js       derlenmiş sorular (otomatik üretilir)
js/kartlar.js       derlenmiş bilgi kartları (otomatik üretilir)
araclar/sorular.py  soru kaynağı
araclar/kartlar.py  bilgi kartı kaynağı
araclar/derle.py    doğrulayıcı ve derleyici
```
