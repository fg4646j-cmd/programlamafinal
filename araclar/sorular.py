# -*- coding: utf-8 -*-
"""
OOP Sınav Kampı - soru kaynağı.

Her sorunun doğru çıktısı elle yazılmaz: derle.py kodu gerçekten çalıştırır,
çıktıyı oradan alır ve site için ../js/sorular.js dosyasını üretir.

Boşluklar kodda [[1]], [[2]] ... ile işaretlenir.
Tür: "bosluk" (boşluk doldurma + çıktı), "cikti" (çıktı yazma), "hata" (hata bulma).
"""

SORULAR = []


def soru(**k):
    SORULAR.append(k)


def B(*cevap, yon="", yaygin=None):
    """Bir boşluk: kabul edilen cevaplar, yönlendirme, sık yapılan yanlışlar."""
    return {"cevap": list(cevap), "yon": yon, "yaygin": yaygin or {}}


def S(metin, dogru=False, neden=""):
    """Hata sorusu için sebep seçeneği."""
    return {"metin": metin, "dogru": dogru, "neden": neden}


# =====================================================================
# 1) SINIF VE NESNE TEMELLERİ
# =====================================================================

soru(
    konu="Sınıf ve Nesne", tur="bosluk", baslik="Kitap Kartı",
    metin="Kitap sınıfı her nesne için ad ve sayfa sayısını saklıyor. Üç boşluğu doldurun ve programın çıktısını yazın.",
    kod='''
class Kitap:
    def [[1]](self, ad, sayfa):
        self.ad = ad
        self.sayfa = sayfa

    def bilgi([[2]]):
        return f"{self.ad} ({self.sayfa} sayfa)"

k1 = Kitap("Simyacı", 184)
k2 = [[3]]("Sefiller", 1724)
print(k1.bilgi())
print(k2.sayfa - k1.sayfa)
''',
    bosluklar=[
        B("__init__", yon="Nesne oluşturulurken otomatik çalışan özel metodun adı (yapıcı metot).",
          yaygin={"init": "Yapıcı metodun adının iki yanında çift alt çizgi vardır: __init__",
                  "_init_": "Tek alt çizgi değil, iki yanda çift alt çizgi: __init__"}),
        B("self", yon="Metodun içinde self.ad kullanılıyor. self nereden geliyor?"),
        B("Kitap", yon="Nesne, sınıfın adı fonksiyon gibi çağrılarak üretilir.",
          yaygin={"kitap": "Python büyük/küçük harfe duyarlıdır; sınıfın adı Kitap."}),
    ],
    tuzaklar=[(2, "1540 sayfa", "print(k2.sayfa - k1.sayfa) yalnızca sayıyı yazdırır, metin eklemez.")],
    ipuclari=["Yapıcı metot `__init__`, nesne oluşurken kendiliğinden çağrılır.",
              "Her metodun ilk parametresi nesnenin kendisidir: `self`. 1724 - 184 = ?"],
    cozum="`__init__` yapıcı metottur; `Kitap(\"Simyacı\", 184)` yazıldığında çalışır ve özellikleri nesneye bağlar. "
          "`bilgi` bir metot olduğu için ilk parametresi `self` olmalıdır. İkinci satırda 1724 - 184 = 1540 yazdırılır.",
)

soru(
    konu="Sınıf ve Nesne", tur="cikti", baslik="Oyun Karakteri",
    metin="Karakterlerin canı darbelerle azalıyor. Canı 0 veya altına düşen karakter oyundan çıkıyor. Programın çıktısını yazın.",
    kod='''
class Karakter:
    def __init__(self, isim, can):
        self.isim = isim
        self.can = can

    def darbe(self, hasar):
        if self.can <= 0:
            print(f"{self.isim} zaten elendi")
            return
        self.can -= hasar
        if self.can <= 0:
            print(f"{self.isim} oyun dışı!")
        else:
            print(f"{self.isim}: {self.can}")

k1 = Karakter("Okçu", 50)
k2 = Karakter("Şövalye", 80)
k1.darbe(20)
k2.darbe(80)
k1.darbe(30)
k1.darbe(10)
k2.darbe(5)
''',
    tuzaklar=[(2, "Şövalye: 0", "80 - 80 = 0 olur ve `self.can <= 0` koşulu doğrudur; else kısmına geçilmez."),
              (3, "Okçu: 0", "30 - 30 = 0; can 0 olduğunda \"oyun dışı!\" yazdırılır.")],
    cikti_yon="Her nesnenin canını ayrı ayrı takip et: k1 ve k2 birbirini etkilemez.",
    ipuclari=["Bir tablo yap: Okçu 50, Şövalye 80. Her darbeden sonra canı güncelle.",
              "Can 0 olduğunda `self.can <= 0` True olur. Elenmiş karaktere yeni darbe gelirse ilk if'e girer ve `return` ile çıkar."],
    cozum="Okçu: 50→30 (\"Okçu: 30\"). Şövalye: 80→0, \"oyun dışı!\". Okçu: 30→0, \"oyun dışı!\". "
          "Okçu'ya tekrar darbe gelince can zaten ≤ 0 olduğu için \"zaten elendi\" yazılır. Şövalye için de aynısı olur.",
)

soru(
    konu="Sınıf ve Nesne", tur="hata", baslik="Öğrenci Tanıtma",
    metin="`o.tanit()` öğrencinin adını ve bölümünü yazdırmalı. Hatalı metot tanım satırını düzeltin, iki çıktıyı da yazın ve hatanın sebebini seçin.",
    kod='''
class Ogrenci:
    def __init__(self, ad, bolum):
        self.ad = ad
        self.bolum = bolum

    def tanit():
        print(f"{self.ad} - {self.bolum}")

o = Ogrenci("Elif", "Makine")
print("Kayıt tamam")
o.tanit()
''',
    hatali_satir="def tanit():",
    duzeltme=["def tanit(self):"],
    satir_yaygin={"deftanit(ad,bolum):": "Metot verileri parametreden değil, nesneden (self) okuyor. Eksik olan tek şey self."},
    satir_yon="Hatalı olan metot tanımı. Bu metot nesneye ait verilere nasıl ulaşacak?",
    sebepler=[
        S("Metot tanımında `self` parametresi yok; Python `o.tanit()` çağrısında nesneyi kendiliğinden ilk argüman olarak gönderir.", True,
          "Doğru. `o.tanit()` aslında `Ogrenci.tanit(o)` çağrısıdır; parametre almayan metoda 1 argüman gider ve TypeError oluşur."),
        S("f-string metot içinde kullanılamaz.", neden="f-string'ler her yerde kullanılabilir; sorun parametrede."),
        S("`__init__` metodu `return self` yazmalıydı.", neden="`__init__` hiçbir şey döndürmez (None); `return self` yazmak hata verir."),
        S("Nesne oluşturulurken `self` de argüman olarak gönderilmeliydi.", neden="self'i hiçbir zaman elle göndermeyiz; Python kendisi gönderir."),
    ],
    ipuclari=["Program \"Kayıt tamam\" satırına kadar sorunsuz çalışır. Peki sonraki satırda ne olur?",
              "`o.tanit()` çağrısında Python nesneyi gizlice ilk argüman olarak verir. Metot kaç parametre bekliyor?"],
    cozum="Metot tanımında self olmadığı için `o.tanit()` satırı TypeError verir (0 parametre bekleniyor, 1 argüman verildi). "
          "Orijinal çıktı: \"Kayıt tamam\" ve ardından TypeError. `def tanit(self):` yazınca \"Elif - Makine\" yazdırılır.",
)

soru(
    konu="Sınıf ve Nesne", tur="cikti", baslik="Market Sepeti",
    metin="Sepet, Urun nesnelerini bir listede tutuyor. Dikkat: sepete ürünün kopyası değil, kendisi ekleniyor. Programın çıktısını yazın.",
    kod='''
class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat

class Sepet:
    def __init__(self):
        self.urunler = []

    def ekle(self, urun, adet=1):
        for i in range(adet):
            self.urunler.append(urun)

    def toplam(self):
        return sum(u.fiyat for u in self.urunler)

elma = Urun("Elma", 25)
su = Urun("Su", 10)
s = Sepet()
s.ekle(elma, 2)
s.ekle(su)
print(len(s.urunler))
print(s.urunler[-1].ad)
print(s.toplam())
elma.fiyat = 30
print(s.toplam())
''',
    tuzaklar=[(1, "2", "`ekle(elma, 2)` elmayı iki kez ekler, ardından su da eklenir: toplam 3 eleman."),
              (4, "60", "Listede elma nesnesinin kendisi (referansı) iki kez duruyor. `elma.fiyat = 30` sepetteki iki elmayı da etkiler.")],
    ipuclari=["`adet=1` varsayılan değerdir; `s.ekle(su)` suyu bir kez ekler. `[-1]` son elemandır.",
              "Liste nesnenin kopyasını değil, aynı nesneyi tutar. Fiyat değişince sepet de değişmiş olur: 30+30+10."],
    cozum="Liste: [elma, elma, su] → uzunluk 3, son eleman Su. Toplam 25+25+10 = 60. "
          "`elma.fiyat = 30` yapılınca listedeki iki eleman da aynı nesne olduğu için toplam 30+30+10 = 70 olur.",
)

# =====================================================================
# 2) KAPSÜLLEME
# =====================================================================

soru(
    konu="Kapsülleme", tur="bosluk", baslik="Lamba",
    metin="Parlaklık 0 ile 100 arasında olmalı. Geçersiz bir değer gelirse parlaklık değişmemeli. Üç boşluğu doldurun ve çıktıyı yazın.",
    kod='''
class Lamba:
    def __init__(self):
        self.__parlaklik = 40

    def get_parlaklik(self):
        return [[1]]

    def set_parlaklik(self, deger):
        if 0 <= deger <= [[2]]:
            self.__parlaklik = [[3]]

l = Lamba()
l.set_parlaklik(130)
print(l.get_parlaklik())
l.set_parlaklik(75)
print(l.get_parlaklik())
''',
    bosluklar=[
        B("self.__parlaklik", yon="Getter gizli özelliğin değerini döndürür. Özellik __init__ içinde nasıl yazılmış?",
          yaygin={"__parlaklik": "Sınıfın içinde bile özelliğe nesne üzerinden erişilir: self.__parlaklik",
                  "self.parlaklik": "Özellik çift alt çizgiyle (private) tanımlandı: self.__parlaklik. self.parlaklik diye bir özellik yok.",
                  "parlaklik": "Böyle bir yerel değişken yok. Özellik self.__parlaklik olarak saklanıyor.",
                  "40": "40 yazarsan getter her zaman 40 döndürür; set edilen yeni değeri asla göstermez."}),
        B("100", yon="Üst sınır sorunun metninde verilmiş."),
        B("deger", yon="Yeni değer metoda hangi parametreyle geliyor?",
          yaygin={"self.__parlaklik": "Özelliği kendine eşitlemek hiçbir şeyi değiştirmez. Yeni değer parametrede: deger",
                  "75": "Sabit sayı yazarsan her geçerli atamada 75 olur. Parametreyi kullanmalısın."}),
    ],
    tuzaklar=[(1, "130", "130 aralığın dışında; if bloğu çalışmaz ve parlaklık 40 olarak kalır.")],
    ipuclari=["Private özellik sınıf içinde `self.__isim` diye kullanılır.",
              "Setter'da atanacak değer metoda dışarıdan gelen parametredir."],
    cozum="Getter `return self.__parlaklik` olmalı. Koşul `0 <= deger <= 100`, atama `self.__parlaklik = deger`. "
          "130 geçersiz olduğu için ilk çıktı 40, 75 geçerli olduğu için ikinci çıktı 75.",
)

soru(
    konu="Kapsülleme", tur="bosluk", baslik="Termostat",
    metin="Sıcaklığı okumak ve güncellemek için property kullanılıyor. Geçerli aralık 10–30. Üç boşluğu doldurun ve çıktıyı yazın.",
    kod='''
class Termostat:
    def __init__(self):
        self.__sicaklik = 22

    @[[1]]
    def sicaklik(self):
        return self.__sicaklik

    @sicaklik.[[2]]
    def sicaklik(self, yeni_deger):
        if 10 <= yeni_deger <= 30:
            self.__sicaklik = [[3]]
        else:
            print("Geçersiz sıcaklık:", yeni_deger)

t = Termostat()
t.sicaklik = 26
t.sicaklik = 35
print(t.sicaklik)
''',
    bosluklar=[
        B("property", yon="Bir metodu özellik gibi okunabilir yapan dekoratör."),
        B("setter", yon="Yazma (atama) metodu `@<özellik_adı>.______` biçiminde tanımlanır.",
          yaygin={"yeni_deger": "Buraya parametre adı değil, dekoratörün türü gelir: @sicaklik.setter",
                  "set": "Doğru kelime setter: @sicaklik.setter",
                  "getter": "Getter zaten @property ile yazıldı; atama için setter gerekir."}),
        B("yeni_deger", yon="Atanacak değer parametreden gelir.",
          yaygin={"26": "Sabit 26 yazarsan her geçerli atamada sıcaklık 26 olur. Parametreyi kullan: yeni_deger",
                  "self.__sicaklik": "Kendine eşitlemek hiçbir şeyi değiştirmez."}),
    ],
    tuzaklar=[(1, "26", "35 geçersiz olduğu için else bloğu çalışır ve önce bir uyarı yazdırılır."),
              (2, "35", "35 aralık dışında, atama yapılmadı; değer 26 olarak kaldı.")],
    ipuclari=["Okuma metodu `@property`, yazma metodu `@isim.setter` ile işaretlenir.",
              "`t.sicaklik = 35` satırı setter'ı çağırır ve else kısmı çalışır. print kaç satır yazar?"],
    cozum="`@property` getter'ı, `@sicaklik.setter` setter'ı tanımlar; atamada `self.__sicaklik = yeni_deger` kullanılır. "
          "26 geçerli; 35 için \"Geçersiz sıcaklık: 35\" yazılır; son satır 26.",
)

soru(
    konu="Kapsülleme", tur="hata", baslik="Otomat Stoku",
    metin="`set_stok(3)` sonrasında `get_stok()` 3 döndürmeli. Hatalı atama satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Otomat:
    def __init__(self):
        self.__stok = 8

    def get_stok(self):
        return self.__stok

    def set_stok(self, deger):
        if deger >= 0:
            self.stok = deger

o = Otomat()
o.set_stok(3)
print(o.get_stok())
print(o.stok)
''',
    hatali_satir="self.stok = deger",
    duzeltme=["self.__stok = deger"],
    satir_yaygin={"self._stok=deger": "Tek alt çizgi farklı bir özellik olur. __init__ içindeki özellik çift alt çizgili: self.__stok",
                  "__stok=deger": "self. olmadan bu sadece yerel bir değişken olur; nesne değişmez."},
    satir_yon="Atama, __init__'te tanımlanan özellikle aynı isme yapılmalı.",
    sebepler=[
        S("`self.stok` yeni ve herkese açık bir özellik oluşturur; gizli `self.__stok` (aslında `_Otomat__stok`) hiç değişmez.", True,
          "Doğru. Python'da atama, özellik yoksa onu oluşturur. Bu yüzden nesnede iki ayrı özellik olur: stok=3 ve _Otomat__stok=8."),
        S("`deger >= 0` koşulu 3 için False olur.", neden="3 >= 0 True'dur; atama satırı çalışır ama yanlış özelliğe yapılır."),
        S("Getter `return` yerine `print` kullanmalıydı.", neden="Getter'ın değer döndürmesi doğrudur; sorun setter'da."),
        S("Private özelliklere sınıfın içinden de erişilemez.", neden="Sınıfın içinden self.__stok ile rahatça erişilir; kısıtlama dışarıdan erişim içindir."),
    ],
    ipuclari=["Atamadan sonra nesnenin içinde kaç tane stok özelliği var? `__stok` ile `stok` aynı şey mi?",
              "Düzeltmeden sonra `o.stok` diye bir özellik artık hiç oluşmaz. O satır ne yapar?"],
    cozum="Orijinal kodda `self.stok = 3` yeni bir özellik oluşturur; get_stok 8 döndürür, `o.stok` ise 3 yazar. "
          "`self.__stok = deger` ile düzeltince get_stok 3 döndürür; `o.stok` artık hiç yok, bu yüzden AttributeError oluşur.",
)

soru(
    konu="Kapsülleme", tur="hata", baslik="Kahve Makinesi",
    metin="Tüketilen miktar pozitif olmalı ve mevcut kahveyi aşmamalı. Koşulu (if satırını) düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class KahveMakinesi:
    def __init__(self):
        self.__kahve = 5

    def tuket(self, miktar):
        if miktar <= self.__kahve:
            self.__kahve -= miktar
        else:
            print("Yetersiz kahve")

    def get_kahve(self):
        return self.__kahve

k = KahveMakinesi()
k.tuket(-2)
k.tuket(9)
print(k.get_kahve())
''',
    hatali_satir="if miktar <= self.__kahve:",
    duzeltme=["if 0 < miktar <= self.__kahve:", "if miktar > 0 and miktar <= self.__kahve:",
              "if miktar <= self.__kahve and miktar > 0:", "if 0 < miktar and miktar <= self.__kahve:"],
    satir_yaygin={"if0<=miktar<=self.__kahve:": "0 da kabul edilirse koşul \"pozitif\" olmaz. Sıfırı dışarıda bırak: 0 < miktar",
                  "ifmiktar>0:": "Pozitiflik kontrolünü ekledin ama mevcut kahveyi aşmama koşulunu sildin; ikisi birlikte olmalı."},
    satir_yon="İki koşul birlikte sağlanmalı: miktar > 0 ve miktar <= self.__kahve.",
    sebepler=[
        S("Koşul negatif miktarı engellemiyor; `-2` çıkarılınca kahve artıp 7 oluyor.", True,
          "Doğru. 5 - (-2) = 7. Negatif sayılar `miktar <= self.__kahve` koşulunu her zaman geçer."),
        S("`-=` operatörü private özelliklerde çalışmaz.", neden="`-=` sorunsuz çalışır; sorun negatif değerin içeri alınmasında."),
        S("get_kahve metodu yanlış özelliği döndürüyor.", neden="get_kahve doğru özelliği (self.__kahve) döndürüyor."),
        S("else bloğu return içermediği için hata oluşuyor.", neden="else bloğunda return olması gerekmiyor; program hatasız çalışıyor."),
    ],
    ipuclari=["`tuket(-2)` çağrısında: -2 <= 5 doğru mu? 5 - (-2) kaç eder?",
              "Düzeltilmiş kodda `tuket(-2)` hangi bloğa girer? else ne yazdırıyor?"],
    cozum="Orijinal: -2 kabul edilir, kahve 7 olur. 9 > 7 olduğu için \"Yetersiz kahve\" yazılır, sonuç 7. "
          "Düzeltilmiş (`0 < miktar <= self.__kahve`): -2 de else'e düşer, yani iki kez \"Yetersiz kahve\" yazılır ve kahve 5 kalır.",
)

soru(
    konu="Kapsülleme", tur="cikti", baslik="Banka Hesabı ve Name Mangling",
    metin="Private özelliğe dışarıdan atama yapılmaya çalışılıyor. Python'un isim değiştirme (name mangling) kuralını düşünerek çıktıyı yazın.",
    kod='''
class Hesap:
    def __init__(self, sahip, bakiye):
        self.sahip = sahip
        self.__bakiye = bakiye

    def yatir(self, miktar):
        if miktar > 0:
            self.__bakiye += miktar

    def bakiye(self):
        return self.__bakiye

h = Hesap("Deniz", 100)
h.yatir(50)
h.yatir(-30)
h.__bakiye = 9999
print(h.bakiye())
print(h.__bakiye)
print(h._Hesap__bakiye)
print(h.__dict__)
''',
    tuzaklar=[(1, "9999", "Sınıf içindeki `self.__bakiye` aslında `_Hesap__bakiye` demektir. Dışarıdaki `h.__bakiye = 9999` ayrı ve yeni bir özellik oluşturur."),
              (1, "120", "`yatir(-30)` koşulu geçemez (miktar > 0 değil), bakiye değişmez."),
              (2, "AttributeError", "Bir satır önce `h.__bakiye = 9999` ile dışarıda yeni bir özellik oluşturuldu; artık okunabilir.")],
    ipuclari=["Sınıf içinde `__bakiye` yazılan her yer otomatik olarak `_Hesap__bakiye` olur. Sınıf dışında bu dönüşüm yapılmaz.",
              "`__dict__` nesnenin tüm özelliklerini oluşturulma sırasıyla gösterir: sahip, _Hesap__bakiye, sonra dışarıdan eklenen __bakiye."],
    cozum="Bakiye 100+50 = 150 (−30 reddedilir). `h.__bakiye = 9999` sınıf dışında olduğu için isim değiştirilmez; yeni bir özellik oluşur. "
          "Metot gerçek bakiyeyi (150), `h.__bakiye` 9999'u, `h._Hesap__bakiye` 150'yi gösterir. Sözlükte üç anahtar vardır.",
)

soru(
    konu="Kapsülleme", tur="bosluk", baslik="Korumalı (Protected) Maaş",
    metin="Maaş bilgisi alt sınıfların erişebileceği korumalı (protected) bir özellik olarak saklanmalı. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Calisan:
    def __init__(self, ad, maas):
        self.ad = ad
        self.[[1]] = maas

class Yonetici([[2]]):
    def maas_goster(self):
        print(f"{self.ad}: {self._maas} TL")

    def zam_yap(self, oran):
        self._maas = self._maas + self._maas * oran // 100

y = Yonetici("Ahmet", 20000)
y.zam_yap(10)
y.[[3]]()
''',
    bosluklar=[
        B("_maas", yon="Alt sınıfta `self._maas` kullanılıyor. Korumalı özellik tek alt çizgiyle başlar.",
          yaygin={"__maas": "Çift alt çizgi private olur ve adı _Calisan__maas'a dönüşür; Yonetici içindeki self._maas onu bulamaz.",
                  "maas": "Alt sınıf self._maas kullanıyor; isim birebir aynı olmalı: _maas"}),
        B("Calisan", yon="Yonetici, ad ve maaş özelliklerini hangi sınıftan miras alıyor?"),
        B("maas_goster", yon="Ekrana yazdıran metodun adı."),
    ],
    tuzaklar=[(1, "Ahmet: 20000 TL", "Önce `zam_yap(10)` çalıştı: 20000 + 20000*10//100 = 22000.")],
    ipuclari=["Protected: `_isim` (tek alt çizgi). Private: `__isim` (çift alt çizgi, adı değişir).",
              "Kalıtım `class Alt(Ust):` biçiminde yazılır. Zam: 20000 * 10 // 100 = 2000."],
    cozum="Korumalı özellik `self._maas` olarak tanımlanır ve alt sınıf ona doğrudan erişebilir. "
          "`class Yonetici(Calisan)` kalıtımdır. %10 zamdan sonra maaş 22000 olur ve `maas_goster()` \"Ahmet: 22000 TL\" yazdırır.",
)

soru(
    konu="Kapsülleme", tur="cikti", baslik="Yakıt Deposu",
    metin="Deponun kapasitesi 60 litre. Kapasiteyi aşan eklemeler reddediliyor. Çıktıyı yazın. (Karşılaştırma operatörlerine dikkat!)",
    kod='''
class Arac:
    def __init__(self):
        self.__kapasite = 60
        self.__yakit = 45

    def yakit_ekle(self, litre):
        if litre <= 0:
            print("Geçersiz miktar")
        elif self.__yakit + litre > self.__kapasite:
            bos = self.__kapasite - self.__yakit
            print(f"En fazla {bos} litre eklenebilir")
        else:
            self.__yakit += litre
            print(f"Depo: {self.__yakit} L")

a = Arac()
a.yakit_ekle(10)
a.yakit_ekle(10)
a.yakit_ekle(0)
a.yakit_ekle(5)
''',
    tuzaklar=[(2, "Depo: 65 L", "55 + 10 = 65 > 60 olduğu için elif bloğu çalışır; yakıt eklenmez."),
              (2, "En fazla 15 litre eklenebilir", "İlk eklemeden sonra depoda 55 litre var; boş alan 60 - 55 = 5."),
              (4, "En fazla 5 litre eklenebilir", "55 + 5 = 60 ve 60 > 60 False'tur; ekleme yapılır, depo tam dolar.")],
    ipuclari=["Her çağrıdan sonra yakıt miktarını not al: 45 → ?",
              "Son çağrıda: 55 + 5 > 60 mı? Eşitlik büyüklük sayılmaz."],
    cozum="45+10 = 55 → \"Depo: 55 L\". 55+10 = 65 > 60 → \"En fazla 5 litre eklenebilir\". 0 → \"Geçersiz miktar\". "
          "55+5 = 60, `60 > 60` False → \"Depo: 60 L\".",
)

soru(
    konu="Kapsülleme", tur="hata", baslik="Not Property'si (Sonsuz Döngü)",
    metin="Setter, geçerli notu korumalı özelliğe kaydetmeli. Setter içindeki hatalı atama satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Ogrenci:
    def __init__(self, ad, notu):
        self.ad = ad
        self._notu = notu

    @property
    def notu(self):
        return self._notu

    @notu.setter
    def notu(self, deger):
        if 0 <= deger <= 100:
            self.notu = deger
        else:
            print("Geçersiz not")

o = Ogrenci("Ali", 70)
print(o.notu)
o.notu = 150
o.notu = 90
print(o.notu)
''',
    hatali_satir="self.notu = deger",
    duzeltme=["self._notu = deger"],
    satir_yaygin={"self.__notu=deger": "__init__ ve getter `_notu` (tek alt çizgi) kullanıyor. Aynı ismi kullanmalısın.",
                  "notu=deger": "self. olmadan yalnızca yerel bir değişken oluşur; nesne değişmez."},
    satir_yon="Setter, property'nin kendisine değil, verinin saklandığı özelliğe yazmalı.",
    sebepler=[
        S("`self.notu = deger` setter'ı tekrar çağırır; setter kendini sonsuza kadar çağırır ve RecursionError oluşur.", True,
          "Doğru. `notu` bir property olduğu için ona yapılan her atama yeniden setter'a gider. Veri `_notu` içinde saklanmalı."),
        S("150 değeri if koşulunu geçtiği için hata oluşuyor.", neden="150 if'i geçemez ve \"Geçersiz not\" yazılır. Hata 90 atanırken oluşur."),
        S("Getter ve setter aynı isimde olamaz.", neden="Aynı isimde olmaları zorunludur; property böyle çalışır."),
        S("`@notu.setter` yerine `@property.setter` yazılmalıydı.", neden="Doğru yazım `@notu.setter`'dır."),
    ],
    ipuclari=["`o.notu = 150` çağrısında hangi kısım çalışır? Ya `o.notu = 90` çağrısında?",
              "Setter içindeki `self.notu = ...` satırı yine bir atamadır. Bu atama neyi çağırır?"],
    cozum="İlk print 70 yazar. 150 için \"Geçersiz not\" yazılır. 90 geçerli; `self.notu = 90` setter'ı yeniden çağırır ve döngü RecursionError ile biter. "
          "`self._notu = deger` ile düzeltince son satır 90 olur.",
)

soru(
    konu="Kapsülleme", tur="bosluk", baslik="Hoparlör Ses Düzeyi",
    metin="Ses düzeyi 0–100 aralığına sıkıştırılıyor. Marka ise salt okunur (setter'ı yok). İkinci atamada ses düzeyi −5 yapılmak isteniyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Hoparlor:
    def __init__(self, marka):
        self.__marka = marka
        self.__ses = 10

    @property
    def marka(self):
        return self.__marka

    @property
    def ses_duzeyi(self):
        return self.__ses

    @ses_duzeyi.setter
    def ses_duzeyi(self, deger):
        self.__ses = max(0, min(deger, [[1]]))

h = Hoparlor("Tını")
h.ses_duzeyi = 120
print(h.ses_duzeyi)
h.[[2]] = -5
print(h.ses_duzeyi)
print(h.[[3]])
h.marka = "Başka"
''',
    bosluklar=[
        B("100", yon="min(deger, üst_sınır) ifadesi değeri üst sınırla kırpar."),
        B("ses_duzeyi", yon="Setter'ı çağırmak için property'nin adına atama yapılır.",
          yaygin={"__ses": "Dışarıdan `h.__ses` yazmak yeni bir özellik oluşturur, setter çalışmaz.",
                  "ses": "Property'nin adı ses_duzeyi."}),
        B("marka", yon="Markayı okuyan property'nin adı.",
          yaygin={"__marka": "Dışarıdan h.__marka yazılırsa AttributeError oluşur; property adını kullan: marka"}),
    ],
    tuzaklar=[(1, "120", "Setter değeri `min(120, 100)` = 100'e kırpar."),
              (2, "-5", "`max(0, min(-5, 100))` = max(0, -5) = 0."),
              (4, "Başka", "marka property'sinin setter'ı yok; atama yapılınca AttributeError oluşur.")],
    ipuclari=["`max(0, min(x, 100))` ifadesi x'i 0 ile 100 arasına sıkıştırır.",
              "Setter'ı tanımlanmamış bir property'ye atama yapılırsa Python hata verir. Hata adını son satıra yaz."],
    cozum="120 → 100'e kırpılır; −5 → 0'a kırpılır; marka \"Tını\". Setter'ı olmayan `marka` property'sine atama yapılınca AttributeError oluşur.",
)

# =====================================================================
# 3) NESNELER ARASI İLİŞKİLER
# =====================================================================

soru(
    konu="Nesne İlişkileri", tur="cikti", baslik="Departman ve Çalışan (Aggregation)",
    metin="Aggregation'da parça (çalışan) bütünden (departman) bağımsız yaşar ve birden fazla bütüne ait olabilir. Çıktıyı yazın.",
    kod='''
class Calisan:
    def __init__(self, ad):
        self.ad = ad

class Departman:
    def __init__(self, ad):
        self.ad = ad
        self.calisanlar = []

    def ekle(self, c):
        self.calisanlar.append(c)

    def listele(self):
        print(self.ad + ":", ", ".join(c.ad for c in self.calisanlar) or "boş")

ali = Calisan("Ali")
ece = Calisan("Ece")
arge = Departman("AR-GE")
satis = Departman("Satış")
arge.ekle(ali)
arge.ekle(ece)
satis.ekle(ali)
ali.ad = "Ali Can"
arge.listele()
satis.listele()
del arge
print(ece.ad)
Departman("Depo").listele()
''',
    tuzaklar=[(1, "AR-GE: Ali, Ece", "Departmanlar Ali'nin kopyasını değil kendisini tutar; adı \"Ali Can\" olunca her yerde değişir."),
              (2, "Satış: Ali", "Aynı Ali nesnesi; adı artık \"Ali Can\"."),
              (3, "NameError", "`del arge` yalnızca departmanı siler. ece bağımsız bir nesne olduğu için yaşamaya devam eder."),
              (4, "Depo:", "Boş string False sayılır; `\"\" or \"boş\"` ifadesi \"boş\" döndürür.")],
    ipuclari=["Aynı nesne iki listede birden durabilir. Nesne değişince iki liste de bunu görür.",
              "`\", \".join([])` boş string verir; `\"\" or \"boş\"` ise \"boş\" sonucunu verir."],
    cozum="Ali'nin adı değişince iki departman da \"Ali Can\" gösterir. `del arge` yalnızca departmanı siler (aggregation); Ece yaşamaya devam eder. "
          "Boş departman listelenince \"Depo: boş\" yazılır.",
)

soru(
    konu="Nesne İlişkileri", tur="bosluk", baslik="Araba ve Motor (Composition)",
    metin="Composition'da bütün (araba) parçayı (motor) kendi içinde üretir ve sahiplenir. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Motor:
    def __init__(self, hacim):
        self.hacim = hacim

    def calistir(self):
        print(f"{self.hacim}L motor çalıştı")

class Araba:
    def __init__(self, marka, hacim):
        self.marka = marka
        self.motor = [[1]](hacim)

    def sur(self):
        self.[[2]].calistir()
        print(self.marka, "yola çıktı")

a = Araba("Doğan", 1.6)
a.sur()
print(a.motor.[[3]] * 1000, "cc")
''',
    bosluklar=[
        B("Motor", yon="Araba, motor nesnesini kendisi üretiyor. Hangi sınıftan?"),
        B("motor", yon="Arabanın içindeki motor nesnesi hangi özellikte saklanıyor?",
          yaygin={"Motor": "Burada sınıf değil, arabanın kendi motor nesnesi lazım: self.motor"}),
        B("hacim", yon="Motor nesnesinin litre bilgisini tutan özellik."),
    ],
    tuzaklar=[(3, "1600 cc", "1.6 bir float; 1.6 * 1000 = 1600.0 olarak yazdırılır.")],
    ipuclari=["Composition: `self.parca = ParcaSinifi(...)` satırı __init__ içinde yazılır.",
              "Float ile int çarpılınca sonuç float olur: 1.6 * 1000 → 1600.0"],
    cozum="`self.motor = Motor(hacim)` composition'dır. `self.motor.calistir()` motoru çalıştırır. "
          "1.6 * 1000 = 1600.0 olduğu için son satır \"1600.0 cc\" olur.",
)

soru(
    konu="Nesne İlişkileri", tur="cikti", baslik="Müzik Çalar (Çift Yönlü Association)",
    metin="Çalar listeyi, liste de çaları tanıyor (çift yönlü bağ). Çıktıyı yazın.",
    kod='''
class Sarki:
    def __init__(self, ad):
        self.ad = ad

class CalmaListesi:
    def __init__(self, ad):
        self.ad = ad
        self.sarkilar = []
        self.calar = None

class MuzikCalar:
    def __init__(self, ad):
        self.ad = ad
        self.liste = None

    def listeyi_ayarla(self, liste):
        self.liste = liste
        liste.calar = self

    def cal(self):
        if not self.liste or not self.liste.sarkilar:
            print("Çalınacak şarkı yok")
            return
        print(" -> ".join(s.ad for s in self.liste.sarkilar))

liste = CalmaListesi("Sabah")
calar = MuzikCalar("Cep")
calar.cal()
calar.listeyi_ayarla(liste)
calar.cal()
liste.sarkilar.append(Sarki("Yağmur"))
liste.sarkilar.append(Sarki("Rüzgar"))
calar.cal()
print(liste.calar.ad, "|", calar.liste.sarkilar[1].ad)
print(liste.calar.liste.ad)
''',
    tuzaklar=[(2, "Yağmur -> Rüzgar", "Liste bağlandığında henüz şarkı eklenmemişti; `not self.liste.sarkilar` True olur."),
              (5, "Cep", "`liste.calar` çalar nesnesidir; onun `.liste` özelliği tekrar liste nesnesidir ve adı \"Sabah\"tır.")],
    ipuclari=["`not None` True'dur, boş liste de `not []` ile True olur.",
              "`liste.calar.liste` ifadesi bir tur atıp aynı listeye geri döner."],
    cozum="İlk iki cal() çağrısında listede şarkı yoktur (önce liste hiç yok, sonra liste boş). Şarkılar eklenince \"Yağmur -> Rüzgar\" yazılır. "
          "Çift yönlü bağ sayesinde `liste.calar.ad` \"Cep\", `liste.calar.liste.ad` ise \"Sabah\" olur.",
)

soru(
    konu="Nesne İlişkileri", tur="hata", baslik="Ev ve Odalar",
    metin="Ev, odalarını kendi içinde oluşturuyor (composition). `toplam_alan()` 56 döndürmeli. Hatalı return satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Oda:
    def __init__(self, ad, metrekare):
        self.ad = ad
        self.metrekare = metrekare

class Ev:
    def __init__(self, bilgiler):
        self.odalar = [Oda(ad, mk) for ad, mk in bilgiler]

    def oda_sayisi(self):
        return len(self.odalar)

    def toplam_alan(self):
        return sum(o.metrekare for o in odalar)

ev = Ev([("Salon", 28), ("Mutfak", 12), ("Yatak", 16)])
print("Oda:", ev.oda_sayisi())
print("Alan:", ev.toplam_alan())
''',
    hatali_satir="return sum(o.metrekare for o in odalar)",
    duzeltme=["return sum(o.metrekare for o in self.odalar)"],
    satir_yon="Metot içinde nesnenin özelliklerine hangi önekle ulaşılır?",
    sebepler=[
        S("`odalar` bir nesne özelliğidir; metot içinde `self.odalar` yazılmalı. Aksi hâlde Python bu isimde bir değişken arar ve bulamaz.", True,
          "Doğru. self olmadan `odalar` yerel veya global bir değişken sanılır ve NameError oluşur."),
        S("`sum()` generator ifadesiyle kullanılamaz.", neden="`sum(x for x in ...)` geçerli ve yaygın bir kullanımdır."),
        S("Oda nesneleri Ev'in dışında oluşturulmalıydı.", neden="Bu composition örneği; odaları evin içinde üretmek doğrudur."),
        S("List comprehension `__init__` içinde kullanılamaz.", neden="Kullanılabilir; oda_sayisi zaten 3 döndürüyor."),
    ],
    ipuclari=["İlk print sorunsuz çalışır. İkinci metot neden farklı davranıyor? İki metodu karşılaştır.",
              "`len(self.odalar)` ile `for o in odalar` arasındaki fark ne?"],
    cozum="İlk satır \"Oda: 3\" yazar; `toplam_alan` içinde self eksik olduğu için NameError oluşur. "
          "`self.odalar` ile düzeltince 28 + 12 + 16 = 56 → \"Alan: 56\" yazılır.",
)

soru(
    konu="Nesne İlişkileri", tur="bosluk", baslik="Restoran Siparişi",
    metin="Sipariş kalemleri siparişin içinde oluşturuluyor (composition). Kurye siparişi dışarıdan alıp kullanıyor (association). Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class SiparisKalemi:
    def __init__(self, ad, adet, fiyat):
        self.ad = ad
        self.adet = adet
        self.fiyat = fiyat

    def ara_toplam(self):
        return self.adet * self.fiyat

class Siparis:
    def __init__(self, masa):
        self.masa = masa
        self.kalemler = []

    def ekle(self, ad, adet, fiyat):
        self.kalemler.[[1]](SiparisKalemi(ad, adet, fiyat))

    def toplam(self):
        return sum(k.[[2]]() for k in self.kalemler)

class Kurye:
    def __init__(self, ad):
        self.ad = ad

    def teslim_et(self, siparis, adres):
        print(f"{self.ad} -> {adres}: {siparis.[[3]]()} TL")

s = Siparis(5)
s.ekle("Kebap", 2, 300)
s.ekle("Ayran", 3, 30)
Kurye("Yusuf").teslim_et(s, "Park Mah.")
print(len(s.kalemler), s.kalemler[0].ara_toplam())
''',
    bosluklar=[
        B("append", yon="Listenin sonuna eleman ekleyen metot.", yaygin={"add": "Listelerde add yok, append var.", "ekle": "ekle Siparis'in metodu; listeye eleman eklemek için append kullanılır."}),
        B("ara_toplam", yon="Her kalemin adet × fiyat sonucunu veren metot."),
        B("toplam", yon="Siparişin genel toplamını veren metot."),
    ],
    tuzaklar=[(2, "2 690", "`s.kalemler[0]` kebaptır: 2 × 300 = 600.")],
    ipuclari=["Kebap: 2 × 300, Ayran: 3 × 30.",
              "Kurye siparişi parametre olarak alıyor; siparişin toplam metodunu çağırması gerekiyor."],
    cozum="`append` kalemi listeye ekler, `toplam` her kalemin `ara_toplam()` sonucunu toplar: 600 + 90 = 690. "
          "Son satır: 2 kalem var, ilkinin ara toplamı 600.",
)

# =====================================================================
# 4) KALITIM
# =====================================================================

soru(
    konu="Kalıtım", tur="bosluk", baslik="Elektrikli Araç ve super()",
    metin="ElektrikliArac, Arac sınıfından türüyor ve ortak özellikleri üst sınıfın yapıcısına bırakıyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Arac:
    def __init__(self, marka, max_hiz):
        self.marka = marka
        self.max_hiz = max_hiz

    def tanit(self):
        print(f"{self.marka}, azami hız: {self.max_hiz} km/s")

class ElektrikliArac([[1]]):
    def __init__(self, marka, max_hiz, batarya):
        [[2]].__init__(marka, max_hiz)
        self.batarya = batarya

    def menzil(self):
        return round(self.batarya / 0.18)

e = ElektrikliArac("Togg", 180, 88.5)
e.[[3]]()
print("Menzil:", e.menzil(), "km")
''',
    bosluklar=[
        B("Arac", yon="Üst (parent) sınıfın adı."),
        B("super()", yon="Üst sınıfa ulaşan yerleşik fonksiyon. Fonksiyon olduğu için parantez ister.",
          yaygin={"super": "super bir fonksiyondur, parantezle çağrılmalı: super()",
                  "Arac": "Arac.__init__ kullanılsaydı self'i de elle vermek gerekirdi: Arac.__init__(self, ...). Burada super() bekleniyor.",
                  "self": "self.__init__ yazmak alt sınıfın kendi __init__'ini tekrar çağırır; üst sınıf için super() kullan."}),
        B("tanit", yon="Üst sınıftan miras alınan, bilgi yazdıran metot."),
    ],
    tuzaklar=[(2, "Menzil: 491 km", "88.5 / 0.18 = 491.67; round() en yakın tam sayıya yuvarlar: 492.")],
    ipuclari=["Kalıtım: `class Alt(Ust):`. Üst sınıfın yapıcısı: `super().__init__(...)`.",
              "`round(491.67)` kaç eder?"],
    cozum="`class ElektrikliArac(Arac)` ile miras alınır. `super().__init__(marka, max_hiz)` ortak özellikleri ayarlar. "
          "`tanit()` miras alınmıştır. 88.5 / 0.18 ≈ 491.67, yuvarlanınca 492 olur.",
)

soru(
    konu="Kalıtım", tur="cikti", baslik="Kapılar: Override ve super()",
    metin="Alt sınıflar bazı metotları eziyor (override), bazıları ise super() ile üst sınıfın davranışını genişletiyor. Çıktıyı yazın.",
    kod='''
class Kapi:
    def __init__(self, konum):
        self.konum = konum

    def ac(self):
        print(f"{self.konum}: elle açıldı")

    def kapat(self):
        print(f"{self.konum}: kapandı")

class OtomatikKapi(Kapi):
    def ac(self):
        print(f"{self.konum}: sensör algıladı")
        super().ac()

class GarajKapisi(Kapi):
    def kapat(self):
        print(f"{self.konum}: motor indiriyor")

kapilar = [Kapi("Ofis"), OtomatikKapi("Giriş"), GarajKapisi("Garaj")]
for k in kapilar:
    k.ac()
kapilar[2].kapat()
kapilar[1].kapat()
''',
    tuzaklar=[(3, "Garaj: elle açıldı", "OtomatikKapi.ac() içindeki super().ac() üst sınıfın metodunu da çalıştırır; Giriş için iki satır yazılır."),
              (4, "Garaj: motor indiriyor", "GarajKapisi yalnızca kapat()'ı ezer; ac() üst sınıftan gelir ve \"elle açıldı\" yazar.")],
    ipuclari=["OtomatikKapi.ac() önce kendi satırını yazar, sonra super().ac() ile üst sınıfın satırını yazar: iki satır.",
              "Bir alt sınıf bir metodu tanımlamadıysa üst sınıftakini kullanır."],
    cozum="Ofis: 1 satır. Giriş: \"sensör algıladı\" + super ile \"elle açıldı\". Garaj: ac() miras alındığı için \"elle açıldı\". "
          "Garaj kapat() ezildiği için \"motor indiriyor\"; Giriş kapat() miras alındığı için \"kapandı\".",
)

soru(
    konu="Kalıtım", tur="hata", baslik="Daire Şekli",
    metin="Daire, Sekil'den türüyor ve rengi üst sınıfın yapıcısıyla ayarlamak istiyor. Hatalı satırı düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Sekil:
    def __init__(self, renk):
        self.renk = renk

    def tanimla(self):
        print(f"Ben {self.renk} bir şekilim")

class Daire(Sekil):
    def __init__(self, renk, yaricap):
        Sekil.__init__(renk)
        self.yaricap = yaricap

    def alan(self):
        return round(3.14 * self.yaricap ** 2, 2)

print("Başlıyor")
d = Daire("Kırmızı", 5)
print(d.alan())
d.tanimla()
''',
    hatali_satir="Sekil.__init__(renk)",
    duzeltme=["super().__init__(renk)", "Sekil.__init__(self, renk)", "super(Daire, self).__init__(renk)"],
    satir_yaygin={"super.__init__(renk)": "super bir fonksiyondur, parantez gerekir: super().__init__(renk)",
                  "super().__init__(self,renk)": "super() self'i zaten kendisi gönderir; self'i tekrar yazarsan fazladan argüman olur."},
    satir_yon="Üst sınıfın yapıcısını ya super() ile ya da sınıf adıyla birlikte self'i vererek çağır.",
    sebepler=[
        S("Metot sınıf adıyla çağrılınca self kendiliğinden gönderilmez; `renk` self yerine geçer ve bir argüman eksik kalır.", True,
          "Doğru. `Sekil.__init__(renk)` çağrısında \"Kırmızı\" self olur, renk parametresi boş kalır → TypeError. Çözüm: `super().__init__(renk)` veya `Sekil.__init__(self, renk)`."),
        S("Alt sınıflar kendi `__init__` metodunu tanımlayamaz.", neden="Tanımlayabilir; sadece üst sınıfın yapıcısını doğru çağırmaları gerekir."),
        S("`renk` özelliği Daire içinde private olmalıydı.", neden="Erişim belirleyici bu hatayla ilgili değil."),
        S("`alan()` metodu return yerine print kullanmalıydı.", neden="alan() doğru çalışıyor; program oraya kadar gelemiyor bile."),
    ],
    ipuclari=["Hata hangi satırda oluşuyor? \"Başlıyor\" yazıldıktan sonra nesne oluşturulurken.",
              "`Sinif.metot(...)` biçiminde çağırırken self'i senin vermen gerekir."],
    cozum="Orijinal: \"Başlıyor\" yazılır, ardından `Daire(...)` sırasında TypeError oluşur (renk argümanı eksik). "
          "Düzeltince alan 3.14 × 25 = 78.5 olur ve \"Ben Kırmızı bir şekilim\" yazılır.",
)

soru(
    konu="Kalıtım", tur="cikti", baslik="Robot Ailesi: isinstance ve type",
    metin="`isinstance` miras zincirini de hesaba katar, `type(...) is` ise yalnızca tam sınıfı kontrol eder. Çıktıyı yazın.",
    kod='''
class Robot:
    def __init__(self, ad):
        self.ad = ad

class MobilRobot(Robot):
    def __init__(self, ad, teker):
        super().__init__(ad)
        self.teker = teker

class TemizlikRobotu(MobilRobot):
    pass

r = TemizlikRobotu("Süpürgeç", 4)
m = MobilRobot("Gezgin", 6)
print(r.ad, r.teker)
print(isinstance(r, Robot), isinstance(m, TemizlikRobotu))
print(type(r) is MobilRobot, type(m) is MobilRobot)
print(isinstance(r, MobilRobot) and not isinstance(m, Robot))
print(type(r).__name__)
''',
    tuzaklar=[(2, "True True", "m bir MobilRobot'tur; alt sınıf olan TemizlikRobotu değildir. Miras aşağıdan yukarıya doğrudur."),
              (3, "True True", "type(r) TemizlikRobotu'dur; `is MobilRobot` False döner."),
              (4, "True", "m bir Robot olduğu için `not isinstance(m, Robot)` False olur; `True and False` = False.")],
    ipuclari=["TemizlikRobotu kendi __init__'ini yazmadığı için MobilRobot'unkini kullanır (ad, teker).",
              "isinstance(nesne, ÜstSınıf) True'dur. isinstance(nesne, AltSınıf) ise False'tur."],
    cozum="r: TemizlikRobotu → hem MobilRobot hem Robot. m: MobilRobot → TemizlikRobotu değil. "
          "type() tam sınıfı verir. Satırlar: \"Süpürgeç 4\", \"True False\", \"False True\", \"False\", \"TemizlikRobotu\".",
)

soru(
    konu="Kalıtım", tur="bosluk", baslik="Akıllı Sensör: Çoklu Kalıtım ve MRO",
    metin="AkilliSensor iki modülden miras alıyor. `durum()` çağrısının batarya mesajını yazması isteniyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class KablosuzModul:
    def baglan(self):
        print("Wi-Fi bağlandı")

    def durum(self):
        print("Durum: kablosuz")

class BataryaModulu:
    def sarj_et(self):
        print("Şarj ediliyor")

    def durum(self):
        print("Durum: batarya %85")

class AkilliSensor([[1]], KablosuzModul):
    pass

s = AkilliSensor()
s.baglan()
s.durum()
print([c.__name__ for c in AkilliSensor.[[2]]()])
''',
    bosluklar=[
        B("BataryaModulu", yon="İki üst sınıfta aynı isimli metot varsa, parantez içinde ilk yazılan sınıfınki kullanılır.",
          yaygin={"KablosuzModul": "KablosuzModul zaten ikinci sırada. İlk sıraya batarya mesajını yazan sınıf gelmeli."}),
        B("mro", yon="Metot arama sırasını (Method Resolution Order) liste olarak döndüren metot.",
          yaygin={"__mro__": "__mro__ bir özelliktir (tuple), parantezle çağrılmaz. Burada metot hâli lazım: mro"}),
    ],
    tuzaklar=[(3, "['AkilliSensor', 'KablosuzModul', 'BataryaModulu', 'object']", "MRO, parantez içindeki yazılış sırasını izler: önce BataryaModulu.")],
    ipuclari=["`class C(A, B)`: bir metot aranırken önce C'ye, sonra A'ya, sonra B'ye bakılır.",
              "Her sınıfın en sonunda `object` vardır."],
    cozum="`class AkilliSensor(BataryaModulu, KablosuzModul)` olunca durum() BataryaModulu'nden gelir. baglan() yalnızca KablosuzModul'de olduğu için oradan gelir. "
          "`mro()` sonucu: ['AkilliSensor', 'BataryaModulu', 'KablosuzModul', 'object'].",
)

soru(
    konu="Kalıtım", tur="cikti", baslik="Elmas Problemi ve super() Zinciri",
    metin="D sınıfı hem C'den hem B'den türüyor; hepsi super() ile zinciri sürdürüyor. MRO sırasını düşünerek çıktıyı yazın.",
    kod='''
class A:
    def selam(self):
        print("A")

class B(A):
    def selam(self):
        print("B başla")
        super().selam()
        print("B bitti")

class C(A):
    def selam(self):
        print("C")
        super().selam()

class D(C, B):
    def selam(self):
        print("D")
        super().selam()

D().selam()
print([k.__name__ for k in D.mro()])
''',
    tuzaklar=[(3, "A", "C içindeki super(), A'ya değil MRO'da C'den sonraki sınıfa, yani B'ye gider."),
              (4, "B bitti", "B önce super().selam() ile A'yı çağırır. \"B bitti\" ancak A yazdırıldıktan sonra gelir.")],
    ipuclari=["Önce MRO'yu bul: D → C → B → A → object.",
              "super() \"üst sınıf\" değil, MRO'da sıradaki sınıf demektir. B, A'yı çağırdıktan sonra kendi kalan satırını yazar."],
    cozum="MRO: D, C, B, A, object. D yazar → C yazar → C'nin super()'i B'ye gider: \"B başla\" → A → B devam eder: \"B bitti\". "
          "Son satır MRO listesidir.",
)

soru(
    konu="Kalıtım", tur="hata", baslik="Temizlik Robotu Yapıcısı",
    metin="TemizlikRobotu, MobilRobot'tan türüyor ve tekerlek sayısını da üst sınıfa iletmeli. TemizlikRobotu içindeki hatalı super satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Robot:
    def __init__(self, ad):
        self.ad = ad

class MobilRobot(Robot):
    def __init__(self, ad, teker):
        Robot.__init__(self, ad)
        self.teker = teker

class TemizlikRobotu(MobilRobot):
    def __init__(self, ad, teker, hazne):
        super().__init__(ad)
        self.hazne = hazne

m = MobilRobot("Gezgin", 6)
print(m.ad, m.teker)
r = TemizlikRobotu("Süpürgeç", 4, 0.8)
print(r.ad, r.teker, r.hazne)
''',
    hatali_satir="super().__init__(ad)",
    duzeltme=["super().__init__(ad, teker)", "MobilRobot.__init__(self, ad, teker)", "super().__init__(ad=ad, teker=teker)"],
    satir_yaygin={"super().__init__(ad,teker,hazne)": "MobilRobot'un yapıcısı yalnızca ad ve teker alır; hazne'yi alt sınıf kendisi ayarlıyor.",
                  "Robot.__init__(self, ad)": "Robot'a gidersen teker hiç ayarlanmaz ve r.teker AttributeError verir. Doğrudan üst sınıf MobilRobot."},
    satir_yon="Üst sınıf MobilRobot'un __init__ metodu kaç parametre bekliyor?",
    sebepler=[
        S("super() burada MobilRobot.__init__'i çağırır; bu metot (ad, teker) bekler ama yalnızca ad verilmiş.", True,
          "Doğru. Eksik argüman yüzünden TypeError oluşur. Doğru çağrı: `super().__init__(ad, teker)`."),
        S("super() her zaman en üstteki Robot sınıfına gider.", neden="super() bir üstteki sınıfa (MRO'da sıradakine) gider, yani MobilRobot'a."),
        S("Bir sınıfta hem `Robot.__init__` hem `super()` kullanılamaz.", neden="İkisi de geçerlidir; farklı sınıflarda farklı yöntem kullanmak hataya yol açmaz."),
        S("`hazne` özelliği super()'den önce tanımlanmalıydı.", neden="Sıra burada önemli değil; sorun eksik argüman."),
    ],
    ipuclari=["İlk iki satır sorunsuz çalışır. Hata TemizlikRobotu nesnesi oluşturulurken mi, yazdırılırken mi oluşuyor?",
              "MobilRobot'un imzası: `__init__(self, ad, teker)`."],
    cozum="Orijinal: \"Gezgin 6\" yazılır, ardından `TemizlikRobotu(...)` TypeError verir. "
          "`super().__init__(ad, teker)` ile düzeltince \"Süpürgeç 4 0.8\" yazılır.",
)

# =====================================================================
# 5) POLİMORFİZM VE DUCK TYPING
# =====================================================================

soru(
    konu="Polimorfizm", tur="cikti", baslik="Maaş Kartları",
    metin="Aynı `kart()` metodu her sınıfta, o sınıfın kendi `maas()` metodunu çağırıyor. Çıktıyı yazın.",
    kod='''
class Calisan:
    def __init__(self, ad, taban):
        self.ad = ad
        self.taban = taban

    def maas(self):
        return self.taban

    def kart(self):
        return f"{self.ad} ({type(self).__name__}): {self.maas()} TL"

class Muhendis(Calisan):
    def maas(self):
        return self.taban + 15000

class Stajyer(Calisan):
    def maas(self):
        return self.taban // 2

class Teknisyen(Calisan):
    pass

ekip = [Muhendis("Ece", 40000), Stajyer("Can", 20000), Teknisyen("Efe", 30000)]
toplam = 0
for k in ekip:
    print(k.kart())
    toplam += k.maas()
print("Toplam:", toplam)
''',
    tuzaklar=[(1, "Ece (Calisan): 55000 TL", "`type(self)` nesnenin gerçek sınıfını verir: Muhendis."),
              (1, "Ece (Muhendis): 40000 TL", "kart() içindeki `self.maas()` Muhendis'in ezilmiş metodunu çağırır: 40000 + 15000."),
              (3, "Efe (Calisan): 30000 TL", "Teknisyen metotları miras alır ama type(self) yine Teknisyen'dir.")],
    ipuclari=["`self.maas()` her zaman nesnenin kendi sınıfındaki metodu çağırır (polimorfizm).",
              "Stajyer: 20000 // 2 = 10000. Toplamı da sen hesapla."],
    cozum="Ece: 40000 + 15000 = 55000; Can: 20000 // 2 = 10000; Efe: override yok → 30000. "
          "Sınıf adları type(self).__name__ ile gelir. Toplam: 95000.",
)

soru(
    konu="Polimorfizm", tur="bosluk", baslik="Fabrika Hücresi",
    metin="Hücredeki her robot `gorev()` metodunu kendi bildiği gibi yapıyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Robot:
    def __init__(self, kod):
        self.kod = kod

    def gorev(self):
        return "Görev tanımsız"

class KaynakRobotu(Robot):
    def [[1]](self):
        return "kaynak yapıyor"

class BoyaRobotu(Robot):
    def gorev(self):
        return "boya püskürtüyor"

class BakimRobotu(Robot):
    pass

hucre = [KaynakRobotu("KR-1"), BoyaRobotu("BR-2"), BakimRobotu("BK-3")]
for r in [[2]]:
    print(f"{r.kod}: {r.[[3]]()}")
''',
    bosluklar=[
        B("gorev", yon="Üst sınıftaki metodu ezmek için alt sınıfta aynı isimle tanımlanır."),
        B("hucre", yon="Üzerinde dönülecek robot listesinin adı."),
        B("gorev", yon="Her robotta çağrılacak ortak metot."),
    ],
    tuzaklar=[(3, "BK-3: ", "BakimRobotu gorev()'i ezmediği için üst sınıfın metodu çalışır: \"Görev tanımsız\".")],
    ipuclari=["Override = alt sınıfta aynı isimde metot yazmak.",
              "Metodu olmayan alt sınıf, üst sınıfın sürümünü kullanır."],
    cozum="`def gorev(self)` override'dır. Döngü `hucre` listesinde döner ve her robot için `r.gorev()` çağrılır. "
          "BakimRobotu üst sınıfın \"Görev tanımsız\" sonucunu döndürür.",
)

soru(
    konu="Polimorfizm", tur="cikti", baslik="Şarj İstasyonu (Duck Typing)",
    metin="Bu sınıfların ortak bir üst sınıfı yok. Ama hepsinde `sarj_et` metodu olduğu için aynı döngüde kullanılabiliyorlar. Çıktıyı yazın.",
    kod='''
class Drone:
    def __init__(self, kod):
        self.kod = kod
        self.batarya = 20

    def sarj_et(self, dk):
        self.batarya = min(100, self.batarya + dk * 2)
        return f"Drone {self.kod}: %{self.batarya}"

class Togg:
    def __init__(self, plaka):
        self.plaka = plaka
        self.batarya = 35

    def sarj_et(self, dk):
        self.batarya = min(100, self.batarya + dk)
        return f"Togg {self.plaka}: %{self.batarya}"

class Forklift:
    def __init__(self, no):
        self.no = no
        self.aku = 50

    def sarj_et(self, dk):
        self.aku = min(100, self.aku + dk // 4)
        return f"Forklift {self.no}: %{self.aku}"

istasyon = [Drone("D7"), Togg("34 TG 01"), Forklift(3)]
for cihaz in istasyon:
    print(cihaz.sarj_et(45))
print(istasyon[0].sarj_et(10))
''',
    tuzaklar=[(1, "Drone D7: %110", "min(100, 110) = 100; batarya 100'ü aşamaz."),
              (3, "Forklift 3: %61.25", "`//` tam sayı bölmesidir: 45 // 4 = 11. Sonuç 50 + 11 = 61."),
              (4, "Drone D7: %40", "Drone'un bataryası artık 100; min(100, 100 + 20) = 100.")],
    ipuclari=["Drone: 20 + 45×2, ama en fazla 100.",
              "`45 // 4` kaç eder? Nesnelerin durumu (batarya) çağrılar arasında korunur."],
    cozum="Drone 20+90 → 100 ile sınırlanır. Togg 35+45 = 80. Forklift 50 + 45//4 = 50 + 11 = 61. "
          "Drone tekrar şarj edilince hâlâ 100.",
)

soru(
    konu="Polimorfizm", tur="hata", baslik="Bakım Aralığı",
    metin="Genel motorlar 300, dizel motorlar 500, elektrik motorları 2000 saatte bir bakım görmeli. İlk `if` koşulunu düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Motor:
    def __init__(self, model):
        self.model = model

class DizelMotor(Motor):
    pass

class ElektrikMotoru(Motor):
    pass

def bakim_araligi(m):
    if isinstance(m, Motor):
        return 300
    elif isinstance(m, DizelMotor):
        return 500
    elif isinstance(m, ElektrikMotoru):
        return 2000

for m in [Motor("Genel"), DizelMotor("S8000"), ElektrikMotoru("E-150")]:
    print(m.model, bakim_araligi(m))
''',
    hatali_satir="if isinstance(m, Motor):",
    duzeltme=["if type(m) is Motor:", "if type(m) == Motor:", "if type(m).__name__ == 'Motor':"],
    satir_yaygin={"if isinstance(m, DizelMotor):": "Koşulları değiştirirsen sıra da değişmeli. Burada tek satır düzeltiliyor: tam sınıf kontrolü için type(m) is Motor"},
    satir_yon="Yalnızca tam olarak Motor sınıfından olan nesneleri yakalayan bir koşul lazım.",
    sebepler=[
        S("`isinstance` alt sınıfların nesneleri için de True döner; DizelMotor da bir Motor olduğu için ilk koşul hepsini yakalar.", True,
          "Doğru. elif'lere hiç sıra gelmez. Tam sınıf kontrolü için `type(m) is Motor` kullanılır (ya da alt sınıflar önce kontrol edilir)."),
        S("elif bloklarında isinstance kullanılamaz.", neden="Her yerde kullanılabilir; sorun ilk koşulun fazla geniş olması."),
        S("Fonksiyon sınıfın dışında olduğu için nesnelere erişemez.", neden="Nesneler parametre olarak geldiği için erişim sorunu yok."),
        S("pass içeren sınıflardan nesne üretilemez.", neden="pass içeren sınıflardan nesne üretilebilir; bu sınıflar üst sınıfın her şeyini miras alır."),
    ],
    ipuclari=["`isinstance(DizelMotor(...), Motor)` sonucu nedir?",
              "`type(m)` nesnenin tam sınıfını verir; mirası hesaba katmaz."],
    cozum="Orijinalde üç motor da 300 alır, çünkü hepsi bir Motor'dur. `if type(m) is Motor:` ile düzeltince "
          "Genel 300, S8000 500, E-150 2000 olur.",
)

# =====================================================================
# 6) SOYUT SINIFLAR
# =====================================================================

soru(
    konu="Soyut Sınıflar", tur="bosluk", baslik="Ödeme Sistemi",
    metin="Odeme soyut bir sınıf ve her alt sınıf `ode` metodunu yazmak zorunda. tahsil_et yalnızca Odeme türündeki araçları kabul ediyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
from abc import ABC, abstractmethod

class Odeme([[1]]):
    @[[2]]
    def ode(self, tutar):
        pass

class KrediKarti(Odeme):
    def __init__(self, no):
        self.no = no

    def ode(self, tutar):
        print(f"Kart {self.no}: {tutar} TL çekildi")

class Havale(Odeme):
    def __init__(self, iban):
        self.iban = iban

    def ode(self, tutar):
        print(f"IBAN {self.iban}: {tutar} TL gönderildi")

def tahsil_et(arac, tutar):
    if not [[3]](arac, Odeme):
        print("Geçersiz ödeme aracı:", arac)
        return
    arac.ode(tutar)

tahsil_et(KrediKarti("**42"), 250)
tahsil_et("nakit", 100)
tahsil_et(Havale("TR01"), 900)
''',
    bosluklar=[
        B("ABC", yon="Soyut sınıflar abc modülündeki hangi sınıftan türetilir?"),
        B("abstractmethod", yon="Alt sınıfları bu metodu yazmaya zorlayan dekoratör.",
          yaygin={"abstract": "Tam adı abstractmethod.", "property": "property ile metot zorunlu hâle gelmez; gereken abstractmethod."}),
        B("isinstance", yon="Bir nesnenin bir sınıftan (ya da onun alt sınıflarından) olup olmadığını kontrol eden fonksiyon.",
          yaygin={"type": "type() iki argüman alınca başka bir iş yapar. Miras kontrolü için isinstance kullanılır."}),
    ],
    tuzaklar=[(2, "Kart nakit: 100 TL çekildi", "\"nakit\" bir string; Odeme türünden değil, bu yüzden isinstance False döner.")],
    ipuclari=["`from abc import ABC, abstractmethod` satırındaki iki ismi kullan.",
              "\"nakit\" stringi Odeme değildir; uyarı yazılır ve return ile çıkılır."],
    cozum="`class Odeme(ABC)` ve `@abstractmethod` soyut yapıyı kurar. `isinstance(arac, Odeme)` kart ve havale için True, \"nakit\" için False döner.",
)

soru(
    konu="Soyut Sınıflar", tur="hata", baslik="Araç Hiyerarşisi",
    metin="Otomobil tüm soyut metotları tamamlamalı ki nesnesi üretilebilsin. Otomobil'deki hatalı metot tanımını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
from abc import ABC, abstractmethod

class Arac(ABC):
    @abstractmethod
    def hareket_et(self):
        pass

    @abstractmethod
    def yakit_turu(self):
        pass

class KaraAraci(Arac):
    def hareket_et(self):
        return "Tekerlek dönüyor"

class Otomobil(KaraAraci):
    def yakit(self):
        return "Benzin"

print("Program başladı")
o = Otomobil()
print(o.hareket_et(), "-", o.yakit_turu())
''',
    hatali_satir="def yakit(self):",
    duzeltme=["def yakit_turu(self):"],
    satir_yon="Soyut metodun adı neydi? Alt sınıftaki ad birebir aynı olmalı.",
    sebepler=[
        S("Soyut `yakit_turu` metodu aynı isimle yazılmadığı için Otomobil hâlâ soyut kalır ve nesnesi üretilemez.", True,
          "Doğru. `yakit` farklı bir metottur; soyut metot boşta kalır ve `Otomobil()` TypeError verir."),
        S("KaraAraci soyut olduğu için Otomobil ondan türeyemez.", neden="Soyut bir sınıftan türemek serbesttir; eksikleri alt sınıf tamamlar."),
        S("ABC sınıflarında return kullanılamaz.", neden="Böyle bir kural yok."),
        S("hareket_et Otomobil içinde tekrar yazılmalıydı.", neden="hareket_et KaraAraci'dan miras gelir, tekrar yazmaya gerek yok."),
    ],
    ipuclari=["Bir sınıfın nesnesi üretilebilmesi için tüm soyut metotları tamamlanmış olmalı.",
              "Hata `o = Otomobil()` satırında oluşur; ondan önceki print çalışır."],
    cozum="Orijinal: \"Program başladı\" yazılır, ardından TypeError oluşur (soyut sınıftan nesne üretilemez). "
          "`def yakit_turu(self):` ile düzeltince \"Tekerlek dönüyor - Benzin\" yazılır.",
)

soru(
    konu="Soyut Sınıflar", tur="cikti", baslik="Isıtıcılar (Soyut Property)",
    metin="Her ısıtıcının azami gücü soyut bir property. `guc_ayarla` istenen gücü azami güçle sınırlıyor. Çıktıyı yazın.",
    kod='''
from abc import ABC, abstractmethod

class Isitici(ABC):
    @property
    @abstractmethod
    def azami_guc(self):
        pass

    def guc_ayarla(self, istek):
        guc = min(istek, self.azami_guc)
        print(f"{type(self).__name__}: {istek}W istendi -> {guc}W")
        return guc

class Rezistans(Isitici):
    @property
    def azami_guc(self):
        return 3500

class Induksiyon(Isitici):
    @property
    def azami_guc(self):
        return 2000

toplam = 0
for c in (Rezistans(), Induksiyon(), Rezistans()):
    toplam += c.guc_ayarla(2500)
print("Toplam:", toplam)
print(Induksiyon().azami_guc + 1)
''',
    tuzaklar=[(2, "Induksiyon: 2500W istendi -> 2500W", "Induksiyon'un azami gücü 2000; min(2500, 2000) = 2000."),
              (4, "Toplam: 7500", "2500 + 2000 + 2500 = 7000.")],
    ipuclari=["`self.azami_guc` parantezsiz yazılır çünkü bir property'dir.",
              "Fonksiyon değeri hem yazdırıyor hem döndürüyor; toplam döndürülen değerlerle hesaplanıyor."],
    cozum="Rezistans 2500 (≤ 3500), İndüksiyon 2000 ile sınırlanır, sonra tekrar Rezistans 2500 → toplam 7000. Son satır 2000 + 1 = 2001.",
)

soru(
    konu="Soyut Sınıflar", tur="bosluk", baslik="Bilet Türleri",
    metin="Bilet soyut bir sınıf; alt sınıflar kendi türünü üst sınıfın yapıcısına gönderiyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
from abc import ABC, abstractmethod

class Bilet(ABC):
    def __init__(self, tur):
        self.tur = tur

    @abstractmethod
    def fiyat(self):
        pass

class TamBilet(Bilet):
    def __init__(self):
        [[1]]("TAM")

    def fiyat(self):
        return 50

class OgrenciBileti(Bilet):
    def __init__(self):
        super().__init__("ÖĞRENCİ")

    def [[2]](self):
        return 20

biletler = [TamBilet(), OgrenciBileti(), TamBilet()]
gelir = 0
for b in biletler:
    gelir [[3]] b.fiyat()
    print(b.tur, b.fiyat())
print("Gelir:", gelir)
try:
    Bilet("BOŞ")
except TypeError:
    print("Soyut sınıftan nesne üretilemez")
''',
    bosluklar=[
        B("super().__init__", yon="OgrenciBileti'nde aynı iş nasıl yapılmış? Ona bak.",
          yaygin={"super()": "Yalnızca super() yetmez, hangi metodu çağırdığını da yazmalısın: super().__init__",
                  "Bilet.__init__": "Sınıf adıyla çağırırsan self'i de elle vermen gerekir. Burada super().__init__ kullan."}),
        B("fiyat", yon="Soyut metodun adı neydi?"),
        B("+=", yon="Geliri her bilet fiyatı kadar artıran birleşik atama operatörü.",
          yaygin={"=": "= kullanırsan gelir her seferinde son bilet fiyatıyla değiştirilir, toplanmaz."}),
    ],
    tuzaklar=[(4, "Gelir: 50", "+= ile toplanır: 50 + 20 + 50 = 120.")],
    ipuclari=["Alt sınıfın yapıcısından üst sınıfın yapıcısına: `super().__init__(...)`.",
              "Soyut sınıftan nesne üretmeye çalışmak TypeError verir; burada except o hatayı yakalıyor."],
    cozum="`super().__init__(\"TAM\")` türü ayarlar, `def fiyat(self)` soyut metodu tamamlar, `+=` toplar: 120. "
          "`Bilet(\"BOŞ\")` TypeError verir ve except bloğu mesajı yazar.",
)

# =====================================================================
# 7) DUNDER (ÖZEL) METOTLAR
# =====================================================================

soru(
    konu="Dunder Metotlar", tur="cikti", baslik="Süre: __str__ ve __repr__",
    metin="`print()` ve f-string, `__str__` metodunu kullanır. Listeler, `repr()` ve `!r` ise `__repr__` metodunu kullanır. Çıktıyı yazın.",
    kod='''
class Sure:
    def __init__(self, saniye):
        self.saniye = saniye

    def __str__(self):
        dk, sn = divmod(self.saniye, 60)
        return f"{dk} dk {sn:02d} sn"

    def __repr__(self):
        return f"Sure({self.saniye})"

s1 = Sure(125)
s2 = Sure(61)
print(s1)
print(repr(s2))
print([s1, s2])
print(f"Tur: {s2} | ham: {s2!r}")
''',
    tuzaklar=[(1, "2 dk 5 sn", "`:02d` biçimi sayıyı en az 2 haneye tamamlar: 05."),
              (3, "[2 dk 05 sn, 1 dk 01 sn]", "Bir liste yazdırılırken elemanları için __repr__ kullanılır.")],
    ipuclari=["`divmod(125, 60)` = (2, 5).",
              "`{x!r}` f-string içinde repr(x) demektir."],
    cozum="125 sn = 2 dk 05 sn. `repr(s2)` → Sure(61). Liste elemanları repr ile yazılır: [Sure(125), Sure(61)]. "
          "f-string'de `{s2}` str, `{s2!r}` repr kullanır.",
)

soru(
    konu="Dunder Metotlar", tur="bosluk", baslik="Vektör Operatörleri",
    metin="Vektor sınıfı `+`, `-` ve `*` operatörlerini destekliyor ve print edildiğinde okunaklı görünüyor. Boşluklara doğru dunder metot adlarını yazın ve çıktıyı yazın.",
    kod='''
class Vektor:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def [[1]](self, diger):
        return Vektor(self.x + diger.x, self.y + diger.y)

    def [[2]](self, diger):
        return Vektor(self.x - diger.x, self.y - diger.y)

    def __mul__(self, k):
        return Vektor(self.x * k, self.y * k)

    def [[3]](self):
        return f"Vektor({self.x}, {self.y})"

a = Vektor(3, 4)
b = Vektor(1, -2)
print(a + b)
print(a - b)
print((a - b) * 3)
''',
    bosluklar=[
        B("__add__", yon="`+` operatörüne karşılık gelen özel metot.", yaygin={"add": "Özel metotların iki yanında çift alt çizgi olur: __add__", "__topla__": "Python'un tanıdığı isim __add__'dir."}),
        B("__sub__", yon="`-` operatörüne karşılık gelen özel metot (subtract).", yaygin={"__minus__": "Doğrusu __sub__ (subtract)."}),
        B("__str__", "__repr__", yon="print() bir nesneyi metne çevirirken hangi metodu kullanır?"),
    ],
    tuzaklar=[(2, "Vektor(2, -6)", "4 - (-2) = 6."),
              (3, "Vektor(2, 6)", "Parantezin sonucu 3 ile çarpılır: (2×3, 6×3).")],
    ipuclari=["+ → `__add__`, - → `__sub__`, * → `__mul__`.",
              "`print` önce `__str__`'e bakar, yoksa `__repr__`'ı kullanır; ikisi de kabul."],
    cozum="`__add__` ile (4, 2), `__sub__` ile (2, 6), çarpma ile (6, 18). Metne çevirmek için `__str__` (veya `__repr__`) kullanılır.",
)

soru(
    konu="Dunder Metotlar", tur="cikti", baslik="Ürün Karşılaştırma: __eq__ ve __lt__",
    metin="İki ürün barkodları aynıysa eşit sayılıyor; sıralama ise fiyata göre yapılıyor. Çıktıyı yazın.",
    kod='''
class Urun:
    def __init__(self, barkod, ad, fiyat):
        self.barkod = barkod
        self.ad = ad
        self.fiyat = fiyat

    def __eq__(self, diger):
        return self.barkod == diger.barkod

    def __lt__(self, diger):
        return self.fiyat < diger.fiyat

    def __repr__(self):
        return f"{self.ad}({self.fiyat})"

u1 = Urun("12", "Servo", 145)
u2 = Urun("13", "Step", 320)
u3 = Urun("12", "Servo", 139)
print(u1 == u3, u1 != u2)
print(u1 < u2, u3 > u1)
print(sorted([u2, u1, u3]))
print(max(u1, u2, u3))
print(u3 in [u1, u2])
''',
    tuzaklar=[(1, "False True", "Eşitlik barkoda göre: u1 ve u3'ün barkodu aynı (\"12\"), fiyatlarının farklı olması önemli değil."),
              (2, "True True", "`u3 > u1` aslında `u1 < u3` olarak sorulur: 145 < 139 False."),
              (5, "False", "`in` operatörü __eq__ kullanır; u3 == u1 True olduğu için sonuç True.")],
    ipuclari=["`!=` için Python __eq__ sonucunun tersini kullanır. `>` için diğer tarafın __lt__ metodu çağrılır.",
              "`sorted` ve `max` karşılaştırırken __lt__ (fiyat) kullanır. `in` ise __eq__ (barkod) kullanır."],
    cozum="u1 == u3 True (aynı barkod), u1 != u2 True. u1 < u2 True; u3 > u1 → 145 < 139 False. "
          "Fiyata göre sıralı: [Servo(139), Servo(145), Step(320)], en pahalısı Step(320). u3 in [u1, u2] → True.",
)

soru(
    konu="Dunder Metotlar", tur="hata", baslik="Motor Etiketi (__str__)",
    metin="`print(m)` motorun model ve gücünü yazdırmalı. `__str__` içindeki hatalı satırı düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Motor:
    def __init__(self, model, guc):
        self.model = model
        self.guc = guc

    def __str__(self):
        print(f"{self.model} - {self.guc} kW")

m = Motor("DZ-4000", 75)
print("Motor hazır")
print(m)
''',
    hatali_satir='print(f"{self.model} - {self.guc} kW")',
    duzeltme=['return f"{self.model} - {self.guc} kW"'],
    satir_yaygin={'returnprint(f"{self.model}-{self.guc}kW")': "print() None döndürür; return print(...) yine None döndürür. Metni doğrudan döndür."},
    satir_yon="__str__ ekrana yazdırmamalı, bir metin döndürmeli.",
    sebepler=[
        S("`__str__` bir string döndürmek zorundadır; print kullanıldığı için None döner ve TypeError oluşur.", True,
          "Doğru. İçerideki print satırı yine de çalışır (bu yüzden metin bir kez görünür). Ardından None döndüğü için `print(m)` TypeError verir."),
        S("`__str__` metodu self parametresi almamalı.", neden="Tüm nesne metotları gibi self alır."),
        S("f-string içinde özelliklere erişilemez.", neden="Erişilebilir; zaten metin ekrana yazdırılıyor."),
        S("print(m) yerine m.__str__() yazılmalıydı.", neden="print(m) doğru kullanımdır; sorun metodun ne döndürdüğünde."),
    ],
    ipuclari=["`print(m)` önce `m.__str__()` metodunu çalıştırır. Metot çalışırken ekrana bir şey yazar mı?",
              "Metot hiçbir şey döndürmezse sonuç None olur. print, __str__'den None gelince ne yapar?"],
    cozum="Orijinal: \"Motor hazır\" yazılır; ardından __str__ içindeki print \"DZ-4000 - 75 kW\" yazar ve None döner, bu da TypeError verir. "
          "`return f\"...\"` ile düzeltince \"Motor hazır\" ve \"DZ-4000 - 75 kW\" yazılır.",
)

soru(
    konu="Dunder Metotlar", tur="bosluk", baslik="Çalma Listesi: len, [], in",
    metin="CalmaListesi; `len()`, köşeli parantezle indeksleme (`cl[0]`) ve `in` operatörünü destekliyor. Boşluklara doğru dunder metot adlarını yazın ve çıktıyı yazın.",
    kod='''
class CalmaListesi:
    def __init__(self, ad):
        self.ad = ad
        self.__sarkilar = []

    def ekle(self, sarki):
        self.__sarkilar.append(sarki)

    def [[1]](self):
        return len(self.__sarkilar)

    def [[2]](self, indeks):
        return self.__sarkilar[indeks]

    def [[3]](self, sarki):
        return sarki in self.__sarkilar

cl = CalmaListesi("Ders")
for s in ["Nocturne", "Clair de Lune", "Bolero"]:
    cl.ekle(s)
print(len(cl))
print(cl[0], "|", cl[-1])
print("Bolero" in cl, "Tango" in cl)
''',
    bosluklar=[
        B("__len__", yon="len(nesne) çağrısının arkasındaki metot."),
        B("__getitem__", yon="nesne[i] ile eleman almanın arkasındaki metot.", yaygin={"__index__": "__index__ başka bir iş yapar; köşeli parantez için __getitem__ kullanılır."}),
        B("__contains__", yon="x in nesne ifadesinin arkasındaki metot.", yaygin={"__in__": "`in` için Python __contains__ metodunu arar."}),
    ],
    tuzaklar=[(2, "Nocturne | Clair de Lune", "-1 indeksi son elemandır: Bolero.")],
    ipuclari=["len → `__len__`, [] → `__getitem__`, in → `__contains__`.",
              "`cl[-1]` çağrısı `self.__sarkilar[-1]` olur, yani listenin son elemanı."],
    cozum="Üç dunder metot sınıfı liste gibi davranır hâle getirir. Çıktı: 3; \"Nocturne | Bolero\"; \"True False\".",
)

soru(
    konu="Dunder Metotlar", tur="cikti", baslik="İşlem Süresi: __add__, __mul__, __rmul__",
    metin="`sure * 4` ifadesi `__mul__`'u, `3 * sure` ifadesi ise sağdaki nesnenin `__rmul__` metodunu çağırır. Çıktıyı yazın.",
    kod='''
class IslemSuresi:
    def __init__(self, saniye):
        self.saniye = saniye

    def __add__(self, diger):
        return IslemSuresi(self.saniye + diger.saniye)

    def __mul__(self, adet):
        return IslemSuresi(self.saniye * adet)

    def __rmul__(self, adet):
        return self * adet

    def __str__(self):
        dk, sn = divmod(self.saniye, 60)
        return f"{dk} dk {sn} sn"

kesme = IslemSuresi(45)
delme = IslemSuresi(80)
print(kesme + delme)
print(kesme * 4)
print(3 * delme)
print(2 * kesme + delme)
print((kesme + delme).__dict__)
''',
    tuzaklar=[(1, "125", "Sonuç bir IslemSuresi nesnesidir; print onun __str__ metodunu kullanır."),
              (4, "4 dk 50 sn", "Önce çarpma: 2 × 45 = 90, sonra toplama: 90 + 80 = 170 sn."),
              (5, "{'saniye': 45}", "Toplamın sonucu yeni bir nesnedir: saniye = 125.")],
    ipuclari=["Saniyeleri hesapla, sonra divmod(x, 60) ile dakika-saniyeye çevir.",
              "İşlem önceliği burada da geçerli: önce `*`, sonra `+`."],
    cozum="125 sn → 2 dk 5 sn; 180 → 3 dk 0 sn; 240 → 4 dk 0 sn; 170 → 2 dk 50 sn. __dict__: {'saniye': 125}.",
)

# =====================================================================
# 8) SINIF DEĞİŞKENLERİ, CLASSMETHOD, STATICMETHOD
# =====================================================================

soru(
    konu="Sınıf ve Statik Metotlar", tur="cikti", baslik="Mesai Saati (Sınıf Değişkeni)",
    metin="Sınıf değişkeni tüm nesneler tarafından paylaşılır. Ama nesneye aynı isimle atama yapılırsa nesne kendi kopyasını oluşturur. Çıktıyı yazın.",
    kod='''
class Calisan:
    mesai = 8

    def __init__(self, ad):
        self.ad = ad

    def bilgi(self):
        print(f"{self.ad}: {self.mesai} saat")

c1 = Calisan("Ali")
c2 = Calisan("Ayşe")
Calisan.mesai = 7
c1.mesai = 9
c1.bilgi()
c2.bilgi()
print(Calisan.mesai, c1.__dict__)
del c1.mesai
c1.bilgi()
Calisan.mesai = 6
c2.bilgi()
''',
    tuzaklar=[(2, "Ayşe: 9 saat", "`c1.mesai = 9` yalnızca c1'e ait bir özellik oluşturur; c2 sınıf değişkenini (7) görür."),
              (3, "9 {'ad': 'Ali', 'mesai': 9}", "Sınıf değişkeni 7 olarak kaldı; 9 yalnızca c1'in sözlüğünde."),
              (4, "Ali: 8 saat", "c1'in kendi mesai özelliği silinince yeniden sınıf değişkeni görünür; o da artık 7.")],
    ipuclari=["Python önce nesnenin __dict__'ine, bulamazsa sınıfa bakar.",
              "`del c1.mesai` yalnızca nesnenin kendi kopyasını siler."],
    cozum="c1: 9 (kendi kopyası), c2: 7 (sınıf). Sınıf 7, c1.__dict__ {'ad': 'Ali', 'mesai': 9}. "
          "Silince c1 tekrar 7 görür. Sınıf 6 olunca c2: 6.",
)

soru(
    konu="Sınıf ve Statik Metotlar", tur="bosluk", baslik="Sensör Sayacı",
    metin="Her yeni sensör oluşturulduğunda ortak sayaç bir artmalı. Sayaç bir sınıf metoduyla okunuyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Sensor:
    toplam = 0

    def __init__(self, ad):
        self.ad = ad
        [[1]].toplam += 1

    @[[2]]
    def kac_tane(cls):
        return [[3]].toplam

    @classmethod
    def sifirla(cls):
        cls.toplam = 0

s1 = Sensor("Sıcaklık")
s2 = Sensor("Basınç")
print(Sensor.kac_tane(), s1.kac_tane())
Sensor.sifirla()
s3 = Sensor("Nem")
print(Sensor.kac_tane(), s1.toplam)
print(s3.__dict__)
''',
    bosluklar=[
        B("Sensor", "type(self)", "self.__class__", yon="Sayaç sınıfa ait. Ona sınıf adı üzerinden ulaşılmalı.",
          yaygin={"self": "self.toplam += 1 nesneye yeni bir özellik yazar; sınıftaki ortak sayaç artmaz.",
                  "cls": "__init__ normal bir metottur; burada cls diye bir parametre yok."}),
        B("classmethod", yon="İlk parametresi cls olan metotları işaretleyen dekoratör.",
          yaygin={"staticmethod": "staticmethod cls parametresi almaz. cls alan metot classmethod'dur."}),
        B("cls", "Sensor", yon="Sınıf metodunda sınıfın kendisi hangi parametreyle gelir?"),
    ],
    tuzaklar=[(2, "3 3", "sifirla() sayacı 0 yaptı, ardından yalnızca bir sensör (Nem) eklendi: 1."),
              (3, "{'ad': 'Nem', 'toplam': 1}", "Sayaç sınıfta tutulur; nesnenin sözlüğünde yalnızca ad vardır.")],
    ipuclari=["Ortak sayacı artırmak için `SinifAdi.degisken += 1` yazılır.",
              "Sınıf metodu nesne üzerinden de çağrılabilir: `s1.kac_tane()` aynı sonucu verir."],
    cozum="`Sensor.toplam += 1` ortak sayacı artırır. `@classmethod` + `cls.toplam` sınıf düzeyinde okur. "
          "Çıktı: \"2 2\", sıfırlama ve yeni sensörden sonra \"1 1\", s3'ün sözlüğü {'ad': 'Nem'}.",
)

soru(
    konu="Sınıf ve Statik Metotlar", tur="hata", baslik="Mesai Güncelleme",
    metin="Mesai güncellemesi tüm çalışanları etkilemeli (ortak sınıf değişkeni). Metot içindeki hatalı atama satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class Calisan:
    mesai = 8

    def __init__(self, ad):
        self.ad = ad

    def mesai_guncelle(self, yeni):
        if 1 <= yeni <= 12:
            self.mesai = yeni

    def bilgi(self):
        print(f"{self.ad}: {self.mesai}")

c1 = Calisan("Ali")
c2 = Calisan("Ece")
c1.mesai_guncelle(7)
c1.bilgi()
c2.bilgi()
c2.mesai_guncelle(15)
print(Calisan.mesai)
''',
    hatali_satir="self.mesai = yeni",
    duzeltme=["Calisan.mesai = yeni", "type(self).mesai = yeni", "self.__class__.mesai = yeni"],
    satir_yaygin={"cls.mesai=yeni": "Bu metot @classmethod değil; burada cls tanımlı değil. Sınıfa adıyla ulaş: Calisan.mesai"},
    satir_yon="Değişiklik nesneye değil, sınıfa yapılmalı.",
    sebepler=[
        S("`self.mesai = ...` nesnenin kendi sözlüğüne yeni bir özellik yazar ve sınıf değişkenini yalnızca o nesne için gölgeler.", True,
          "Doğru. Yalnızca c1 değişir; c2 ve sınıf 8'de kalır. Sınıf değişkenini değiştirmek için `Calisan.mesai = yeni` yazılır."),
        S("15 değeri koşulu geçtiği için mesai 15 olur.", neden="15 > 12 olduğu için koşul False döner, atama yapılmaz."),
        S("bilgi() metodu sınıf değişkenini okuyamaz.", neden="self.mesai önce nesneye, sonra sınıfa bakar; okuma sorunsuz çalışır."),
        S("Sınıf değişkenleri __init__ içinde tanımlanmalıdır.", neden="Sınıf değişkenleri metotların dışında, sınıfın gövdesinde tanımlanır."),
    ],
    ipuclari=["`c1.mesai_guncelle(7)` çağrısından sonra c1.__dict__ içinde ne olur?",
              "c2.mesai_guncelle(15) koşulu geçer mi?"],
    cozum="Orijinal: Ali 7, Ece 8, Calisan.mesai 8. Düzeltilmiş (`Calisan.mesai = yeni`): Ali 7, Ece 7, sınıf 7. "
          "15 iki durumda da reddedilir.",
)

soru(
    konu="Sınıf ve Statik Metotlar", tur="cikti", baslik="Sıcaklık Birimi",
    metin="Birim, sınıf metoduyla bütün nesneler için değiştiriliyor. Dönüşüm hesabını statik metot yapıyor. Çıktıyı yazın.",
    kod='''
class Sicaklik:
    birim = "C"

    def __init__(self, c):
        self.c = c

    def goster(self):
        if self.birim == "F":
            print(f"{Sicaklik.f_yap(self.c)} F")
        else:
            print(f"{self.c} C")

    @classmethod
    def birim_degistir(cls, yeni):
        if yeni in ("C", "F"):
            cls.birim = yeni
        else:
            print("Geçersiz birim:", yeni)

    @staticmethod
    def f_yap(c):
        return c * 9 / 5 + 32

s1 = Sicaklik(25)
s2 = Sicaklik(100)
s1.goster()
Sicaklik.birim_degistir("F")
s1.goster()
s2.goster()
s2.birim_degistir("K")
print(Sicaklik.f_yap(0), s1.birim)
''',
    tuzaklar=[(2, "77 F", "`/` bölmesi her zaman float döndürür: 25*9/5 + 32 = 77.0"),
              (3, "212 F", "100*9/5 + 32 = 212.0 (float)."),
              (5, "32.0 C", "Birim sınıf düzeyinde F yapıldı; \"K\" reddedildiği için F olarak kaldı.")],
    ipuclari=["`/` operatörünün sonucu hep float'tır: 77.0 gibi.",
              "Sınıf metodu nesne üzerinden çağrılsa da (`s2.birim_degistir`) sınıfı değiştirir."],
    cozum="25 C → F'ye geçildikten sonra 77.0 F ve 212.0 F. \"K\" geçersiz. f_yap(0) = 32.0, birim F.",
)

soru(
    konu="Sınıf ve Statik Metotlar", tur="bosluk", baslik="Motor Karşılaştırma",
    metin="`karsilastir` ne nesneye ne sınıfa ihtiyaç duyan bir yardımcı metot. Motor sayısı ise sınıf metoduyla okunuyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Motor:
    sayac = 0

    def __init__(self, model, guc):
        self.model = model
        self.guc = guc
        Motor.sayac += 1

    @classmethod
    def kac_motor(cls):
        return cls.sayac

    @[[1]]
    def karsilastir(m1, m2):
        if m1.guc > m2.guc:
            return f"{m1.model} daha güçlü"
        if m1.guc < m2.guc:
            return f"{m2.[[2]]} daha güçlü"
        return "Eşit güç"

e1 = Motor("X5", 220)
e2 = Motor("X7", 336)
e3 = Motor("S8", 220)
print(Motor.[[3]]())
print(Motor.karsilastir(e1, e2))
print(Motor.karsilastir(e3, e1))
''',
    bosluklar=[
        B("staticmethod", yon="self veya cls almayan metotları işaretleyen dekoratör.",
          yaygin={"classmethod": "classmethod ilk parametre olarak cls alır; burada m1 bir motor olurdu ve kayma olurdu. Doğrusu staticmethod."}),
        B("model", yon="Motorun adını tutan özellik."),
        B("kac_motor", yon="Sayacı döndüren sınıf metodunun adı.", yaygin={"sayac": "sayac bir değişkendir, çağrılamaz; metot adı kac_motor."}),
    ],
    tuzaklar=[(3, "S8 daha güçlü", "220 ile 220 eşit; iki if de False olur ve \"Eşit güç\" döner.")],
    ipuclari=["self/cls almayan metot: `@staticmethod`.",
              "Üç nesne oluşturuldu; sayaç her __init__'te bir arttı."],
    cozum="`@staticmethod` karsilastir'ı yardımcı metot yapar. İkinci return'de `m2.model` kullanılır. "
          "`Motor.kac_motor()` → 3, X7 daha güçlü, S8 ile X5 eşit güçte.",
)

# =====================================================================
# 9) HATA YÖNETİMİ
# =====================================================================

soru(
    konu="Hata Yönetimi", tur="cikti", baslik="Not Ortalaması: try / except / else / finally",
    metin="Her derste farklı bir hata oluşabiliyor. `finally` bloğu her durumda, return'den önce bile çalışır. Çıktıyı yazın.",
    kod='''
notlar = {"fizik": [70, 85, 90], "kimya": [], "python": [88, "yok"]}

def ortalama(ders):
    try:
        liste = notlar[ders]
        sonuc = round(sum(liste) / len(liste), 1)
    except KeyError:
        print(ders, "bulunamadı")
        return None
    except ZeroDivisionError:
        print(ders, "için not yok")
        return 0
    except TypeError:
        print(ders, "listesi bozuk")
        return -1
    else:
        print(ders, "hesaplandı")
        return sonuc
    finally:
        print("--", ders, "bitti")

print(ortalama("fizik"))
print(ortalama("tarih"))
print(ortalama("kimya"))
print(ortalama("python"))
''',
    tuzaklar=[(1, "-- fizik bitti", "Fonksiyonun içindeki print'ler, dönen değerin yazdırılmasından önce çalışır: önce \"hesaplandı\"."),
              (3, "-- fizik bitti", "finally, return değeri dışarıda yazdırılmadan önce çalışır."),
              (3, "81.66", "round(..., 1) bir ondalık basamağa yuvarlar: 81.7")],
    ipuclari=["Sıra: fonksiyonun içindeki print'ler → finally → dışarıdaki print(dönen değer).",
              "fizik: 245/3 ≈ 81.67 → 81.7. tarih: KeyError. kimya: boş liste → ZeroDivisionError. python: 88 + \"yok\" → TypeError."],
    cozum="Her ders için önce ilgili except/else mesajı, sonra finally (\"-- ders bitti\"), en son dışarıdaki print dönen değeri yazar: 81.7, None, 0, -1.",
)

soru(
    konu="Hata Yönetimi", tur="bosluk", baslik="raise ile Not Doğrulama",
    metin="Setter geçersiz bir not gelince hata fırlatıyor. Döngü bu hatayı yakalıyor ve başarılı güncellemeleri ayrıca bildiriyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
class Ogrenci:
    def __init__(self, ad, notu):
        self.ad = ad
        self.__notu = notu

    @property
    def notu(self):
        return self.__notu

    @notu.setter
    def notu(self, yeni):
        if not 0 <= yeni <= 100:
            [[1]] ValueError(f"Not 0-100 arası olmalı: {yeni}")
        self.__notu = yeni

o = Ogrenci("Zeynep", 85)
for yeni in (95, 120, 60):
    try:
        o.notu = yeni
    except [[2]] as e:
        print("Reddedildi:", e)
    [[3]]:
        print("Güncellendi:", o.notu)
print("Son not:", o.notu)
''',
    bosluklar=[
        B("raise", yon="Hatayı bilerek fırlatan anahtar kelime.", yaygin={"return": "return hata fırlatmaz; bir değer döndürür ve except çalışmaz.", "throw": "Python'da throw yok, raise var."}),
        B("ValueError", "Exception", yon="Hangi hata türü fırlatılıyor?"),
        B("else", yon="try bloğu hatasız biterse çalışan blok.", yaygin={"finally": "finally hata olsa da çalışır; o zaman 120 için de \"Güncellendi\" yazardı."}),
    ],
    tuzaklar=[(2, "Güncellendi: 120", "120 için raise çalışır; hata fırlatılınca atama satırına hiç gelinmez."),
              (3, "Güncellendi: 95", "60 geçerli; not 60 olur.")],
    ipuclari=["`raise HataTuru(\"mesaj\")` hatayı fırlatır; ondan sonraki satırlar çalışmaz.",
              "`else` yalnızca try içinde hata OLMAZSA çalışır."],
    cozum="`raise ValueError(...)` fırlatır, `except ValueError as e` yakalar, `else` başarılı durumda çalışır. "
          "95 → Güncellendi, 120 → Reddedildi + mesaj, 60 → Güncellendi; son not 60.",
)

soru(
    konu="Hata Yönetimi", tur="hata", baslik="Fırın Sıcaklık Hatası (Özel İstisna)",
    metin="SicaklikHatasi kendi tanımladığımız bir hata türü olmalı ve except ile yakalanabilmeli. Hatalı sınıf tanım satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
class SicaklikHatasi:
    pass

class Firin:
    def __init__(self):
        self.hedef = 20

    def hedef_ayarla(self, derece):
        if derece > 400:
            raise SicaklikHatasi(f"{derece} derece sınırı aşıyor")
        self.hedef = derece

f = Firin()
for d in (250, 450, 300):
    try:
        f.hedef_ayarla(d)
        print("hedef:", f.hedef)
    except SicaklikHatasi as e:
        print("Fırın hatası:", e)
''',
    hatali_satir="class SicaklikHatasi:",
    duzeltme=["class SicaklikHatasi(Exception):", "class SicaklikHatasi(ValueError):", "class SicaklikHatasi(BaseException):"],
    satir_yaygin={"class SicaklikHatasi(Error):": "Python'da Error diye bir temel sınıf yok. Özel hatalar Exception'dan türetilir."},
    satir_yon="Özel bir hata sınıfı, Python'un hangi temel hata sınıfından türemeli?",
    sebepler=[
        S("Özel hata sınıfları Exception'dan (BaseException ailesinden) türemelidir; türemeyen bir sınıf raise ile fırlatılamaz ve except ile yakalanamaz.", True,
          "Doğru. Python'da ancak BaseException'dan türeyen sınıflar fırlatılıp yakalanabilir. Burada TypeError oluşur."),
        S("pass içeren sınıf hata mesajı taşıyamaz.", neden="Exception'dan türerse pass'li sınıf da mesaj taşıyabilir; mesajı üst sınıf saklar."),
        S("raise yalnızca fonksiyonların dışında kullanılabilir.", neden="raise metotların içinde de kullanılabilir."),
        S("for döngüsü içinde try kullanılamaz.", neden="Kullanılabilir; zaten her derece ayrı ayrı deneniyor."),
    ],
    ipuclari=["250 sorunsuz atanır. 450 geldiğinde `raise SicaklikHatasi(...)` ne yapar?",
              "Özel hata: `class BenimHatam(Exception): pass`."],
    cozum="Orijinal: \"hedef: 250\" yazılır, 450'de TypeError oluşur ve program durur. "
          "`class SicaklikHatasi(Exception):` ile düzeltince 450 yakalanır (\"Fırın hatası: 450 derece sınırı aşıyor\") ve 300 de atanır.",
)

soru(
    konu="Hata Yönetimi", tur="cikti", baslik="Sensör Okumaları",
    metin="Bozuk okumalar ValueError ile atlanıyor. Dikkat: `continue` olsa bile `finally` çalışır. Çıktıyı yazın.",
    kod='''
okumalar = ["24.5", "hata", "26.5", "", "24"]
gecerli = []
bozuk = 0
for ham in okumalar:
    try:
        deger = float(ham)
    except ValueError:
        bozuk += 1
        continue
    else:
        gecerli.append(deger)
    finally:
        print("okundu:", repr(ham))
print(gecerli)
print("Bozuk:", bozuk, "Ortalama:", sum(gecerli) / len(gecerli))
''',
    tuzaklar=[(2, "okundu: '26.5'", "\"hata\" için except çalışır, continue'dan önce finally yine çalışır ve \"okundu: 'hata'\" yazar."),
              (6, "[24.5, 26.5, 24]", "float(\"24\") sonucu 24.0'dır."),
              (7, "Bozuk: 2 Ortalama: 25", "`/` bölmesi float verir: 75 / 3 = 25.0")],
    ipuclari=["float(\"\") de ValueError verir. repr() string'i tırnaklarıyla yazar.",
              "finally, continue'dan önce de olsa her turda çalışır."],
    cozum="Beş okuma için de \"okundu: ...\" yazılır (finally her zaman çalışır). Geçerli olanlar [24.5, 26.5, 24.0]. "
          "Bozuk 2, ortalama 75 / 3 = 25.0.",
)

soru(
    konu="Hata Yönetimi", tur="hata", baslik="Güvenli Bölme",
    metin="Sıfıra bölme programı çökertmemeli; \"Hesaplanamadı\" yazıp None döndürmeli. Hatalı except satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
    kod='''
def bol(a, b):
    try:
        sonuc = a / b
    except ValueError:
        print("Hesaplanamadı")
        return None
    return round(sonuc, 2)

print(bol(10, 4))
print(bol(7, 0))
print("Bitti")
''',
    hatali_satir="except ValueError:",
    duzeltme=["except ZeroDivisionError:", "except ZeroDivisionError as e:", "except (ValueError, ZeroDivisionError):",
              "except Exception:", "except Exception as e:"],
    satir_yaygin={"except:": "Çıplak except her hatayı yakalar ve çalışır, ama hataları gizlediği için kötü bir alışkanlıktır. Hata türünü yaz: except ZeroDivisionError:",
                  "except TypeError:": "Sıfıra bölme TypeError değil, ZeroDivisionError verir."},
    satir_yon="Bir sayıyı sıfıra bölünce Python hangi hata türünü fırlatır?",
    sebepler=[
        S("Sıfıra bölme ValueError değil ZeroDivisionError fırlatır; except yanlış türü beklediği için hata yakalanmaz ve program çöker.", True,
          "Doğru. except yalnızca kendi türünü (ve alt türlerini) yakalar. Yakalanmayan ZeroDivisionError programı durdurur."),
        S("try bloğunda return olmadığı için hata oluşuyor.", neden="return try'ın dışında olabilir; sorun hata türünde."),
        S("round() fonksiyonu 0 ile çalışmaz.", neden="Program round'a hiç gelmiyor; hata bölmede oluşuyor."),
        S("Fonksiyonun içinde try kullanılamaz.", neden="Kullanılabilir; bol(10, 4) zaten sorunsuz çalışıyor."),
    ],
    ipuclari=["`bol(10, 4)` sorunsuz çalışır: 2.5. `7 / 0` hangi hatayı verir?",
              "Düzeltilmiş kodda fonksiyon hem bir şey yazdırır hem de None döndürür; dışarıdaki print o None'u da yazar."],
    cozum="Orijinal: 2.5 yazılır, ardından ZeroDivisionError ile program çöker. "
          "`except ZeroDivisionError:` ile düzeltince 2.5, \"Hesaplanamadı\", None, \"Bitti\" yazılır.",
)

# =====================================================================
# 10) MODÜLLER
# =====================================================================

soru(
    konu="Modüller", tur="bosluk", baslik="Birim Dönüşümleri (import)",
    metin="math modülü `m` takma adıyla içe aktarılıyor, karekök fonksiyonu ise doğrudan `kok` adıyla alınıyor. Boşlukları doldurun ve çıktıyı yazın.",
    kod='''
import [[1]] as m
from math import [[2]] as kok

def rpm_to_rad_s(devir):
    return devir * 2 * m.pi / 60

def hipotenus(a, b):
    return kok(a ** 2 + b ** 2)

print(round(rpm_to_rad_s(3000), 2))
print(hipotenus(3, 4))
print(round(m.[[3]], 4))
''',
    bosluklar=[
        B("math", yon="pi ve karekök fonksiyonunu içeren standart modül."),
        B("sqrt", yon="Karekök fonksiyonunun İngilizce kısaltması (square root).", yaygin={"karekok": "Fonksiyonun math modülündeki adı sqrt."}),
        B("pi", yon="π sayısını tutan sabitin adı. Parantez yok, çünkü bir fonksiyon değil."),
    ],
    tuzaklar=[(2, "5", "math.sqrt her zaman float döndürür: 5.0"),
              (1, "314.15", "3000 × 2π / 60 = 100π ≈ 314.159 → 2 basamakta 314.16.")],
    ipuclari=["`import modul as takma_ad` ve `from modul import isim as takma_ad`.",
              "100π ≈ 314.159..., √25 = 5.0 (float), π ≈ 3.14159..."],
    cozum="`import math as m`, `from math import sqrt as kok`, `m.pi`. Çıktı: 314.16, 5.0, 3.1416.",
)
