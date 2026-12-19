# -*- coding: utf-8 -*-
"""
OOP Sınav Kampı - bilgi kartları kaynağı.

Alanlar:
  konu, baslik
  on       : kartın ön yüzündeki soru
  on_kod   : (isteğe bağlı) ön yüzde gösterilen kod; çıktısı arka yüzde "cevap" olur
  arka     : açıklama. Paragraflar boş satırla ayrılır. "- " madde, "|" ile başlayan satırlar tablo.
             `kod` ve **kalın** kullanılabilir.
  kod      : (isteğe bağlı) arka yüzdeki örnek kod; çıktısı otomatik hesaplanır
  calistirma=False : kod çalıştırılmaz (ör. iki dosyalı modül örneği)
  dikkat   : (isteğe bağlı) sınav tuzağı / sık yapılan hata

derle.py tüm kodları çalıştırır, çıktıları ekler ve ../js/kartlar.js dosyasını üretir.
"""

KARTLAR = []


def kart(**k):
    KARTLAR.append(k)


# =====================================================================
# 1) SINIF VE NESNE
# =====================================================================

kart(
    konu="Sınıf ve Nesne", baslik="OOP'nin 4 temel prensibi",
    on="Nesne yönelimli programlamanın 4 temel prensibi nedir? Her biri ne işe yarar?",
    arka="""
OOP, gerçek dünyadaki nesneleri (araba, öğrenci, banka hesabı) yazılıma aktarma fikrine dayanır. Veri ve o veriyi işleyen kod aynı yapıda, **sınıfta**, toplanır.

| Prensip | Kısaca | Python'da |
| Kapsülleme | Veriyi korumak, dışarıya sadece gerekeni göstermek | `_korumali`, `__gizli`, getter/setter, `@property` |
| Kalıtım | Bir sınıfın başka bir sınıftan özellik ve metot alması | `class Alt(Ust):`, `super()` |
| Çok biçimlilik | Aynı metodun farklı sınıflarda farklı çalışması | override, duck typing |
| Soyutlama | Karmaşık işi basit bir arayüzle sunmak | `ABC`, `@abstractmethod` |

Bu dört kavram sınavdaki neredeyse bütün soruların temelidir. Her soruda "burada hangisi kullanılıyor?" diye düşünmek çözümü kolaylaştırır.
""",
)

kart(
    konu="Sınıf ve Nesne", baslik="Sınıf, nesne, özellik, metot",
    on="Sınıf (class), nesne (object), özellik (attribute) ve metot arasındaki fark nedir?",
    arka="""
- **Sınıf**: kalıp, plan. Örneğin `Araba` sınıfı arabaların nasıl olacağını tarif eder.
- **Nesne**: kalıptan üretilmiş somut ürün. `a1 = Araba(...)` bir nesnedir. Bir sınıftan istediğin kadar nesne üretebilirsin.
- **Özellik (attribute)**: nesnenin verisi: `a1.marka`, `a1.hiz`.
- **Metot**: sınıfın içinde tanımlanmış fonksiyon. Nesnenin davranışıdır: `a1.bilgi()`.

Her nesnenin kendi özellikleri vardır. Birini değiştirmek diğerini etkilemez.
""",
    kod='''
class Araba:
    def __init__(self, marka, hiz):
        self.marka = marka
        self.hiz = hiz

    def bilgi(self):
        print(f"{self.marka}: {self.hiz} km/s")

a1 = Araba("Mercedes", 110)
a2 = Araba("Honda", 140)
a1.hiz = 150
a1.bilgi()
a2.bilgi()
print(type(a1).__name__)
''',
    dikkat="Fonksiyon sınıfın içindeyse metot olur ve ilk parametresi `self` olmalıdır.",
)

kart(
    konu="Sınıf ve Nesne", baslik="__init__ (yapıcı metot)",
    on="`__init__` metodu ne zaman çalışır, ne döndürür, ne işe yarar?",
    arka="""
`__init__`, nesne oluşturulurken **kendiliğinden** çağrılan özel metottur (constructor / yapıcı).

- `Kitap("Simyacı", 184)` yazınca Python önce boş bir nesne oluşturur, sonra `__init__(nesne, "Simyacı", 184)` çağırır.
- Görevi, nesnenin başlangıç özelliklerini `self.ozellik = deger` biçiminde ayarlamaktır.
- Hiçbir şey döndürmez (her zaman `None`). İçine `return deger` yazmak hata verir.
- Parametrelere varsayılan değer verilebilir: `def __init__(self, ad, adet=1)`.
""",
    kod='''
class Kitap:
    def __init__(self, ad, sayfa=100):
        print("__init__ çalıştı:", ad)
        self.ad = ad
        self.sayfa = sayfa

k1 = Kitap("Simyacı", 184)
k2 = Kitap("Deneme")
print(k1.sayfa, k2.sayfa)
''',
    dikkat="Adın iki yanında **çift** alt çizgi vardır: `__init__`. `_init_` ya da `init` yazarsan Python onu yapıcı olarak tanımaz; argüman verdiğinde `TypeError` alırsın.",
)

kart(
    konu="Sınıf ve Nesne", baslik="self nedir?",
    on="Bu kod neden hata verir? `self` tam olarak nedir?",
    on_kod='''
class Ogrenci:
    def tanit():
        print("Ben bir öğrenciyim")

o = Ogrenci()
print("Başladı")
o.tanit()
''',
    arka="""
`self`, metodu çağıran **nesnenin kendisidir**. `o.tanit()` yazdığında Python bunu arka planda `Ogrenci.tanit(o)` olarak çalıştırır; yani nesneyi ilk argüman olarak **kendisi** gönderir.

- Metot tanımında `self` yoksa, metot 0 parametre bekler ama 1 argüman gelir → `TypeError`.
- `self` elle gönderilmez: `o.tanit(o)` yazılmaz.
- Metodun içinde nesnenin özelliklerine `self.ad` ile ulaşılır. Sadece `ad` yazarsan Python yerel bir değişken arar → `NameError`.

`self` bir anahtar kelime değil, bir gelenektir. Ama sınavda ve gerçek kodda her zaman `self` yazılır.
""",
    kod='''
class Ogrenci:
    def __init__(self, ad):
        self.ad = ad

    def tanit(self):
        print("Ben", self.ad)

o = Ogrenci("Elif")
o.tanit()
Ogrenci.tanit(o)
''',
    dikkat="Hata sorularında ilk bakılacak yer: metot tanımında `self` var mı, metot içinde özelliklere `self.` ile mi erişiliyor?",
)

kart(
    konu="Sınıf ve Nesne", baslik="Nesne özelliği ve yerel değişken",
    on="`__init__` içinde `self.renk = renk` ile `uzunluk = 10` arasındaki fark nedir?",
    arka="""
- `self.renk = renk` → nesneye bağlı bir **özellik** oluşturur. Nesne yaşadıkça durur; dışarıdan `klm.renk` ile okunur.
- `uzunluk = 10` → sadece `__init__` çalışırken var olan **yerel değişken**dir. Metot bitince yok olur. `klm.uzunluk` → `AttributeError`.

Nesnenin bütün özelliklerini `nesne.__dict__` ile sözlük olarak görebilirsin.
""",
    kod='''
class Kalem:
    def __init__(self, renk):
        self.renk = renk
        uzunluk = 10

k = Kalem("kırmızı")
print(k.renk)
print(k.__dict__)
print(k.uzunluk)
''',
    dikkat="Python'da atama, özellik yoksa onu **oluşturur**. `k.boy = 5` yazmak hata vermez, nesneye yeni bir özellik ekler. Hata sorularındaki \"yanlış isimle atama\" tuzaklarının sebebi budur.",
)

kart(
    konu="Sınıf ve Nesne", baslik="return mü, print mi?",
    on="Bu kod ne yazdırır? Neden ikinci satırda `None` çıkıyor?",
    on_kod='''
class HesapMakinesi:
    def __init__(self, a, b):
        self.a = a
        self.b = b

    def topla(self):
        return self.a + self.b

    def yazdir(self):
        print(self.a + self.b)

h = HesapMakinesi(5, 7)
print(h.topla())
print(h.yazdir())
''',
    arka="""
- `return` değeri **geri verir**. Çağıran onu bir değişkene atayabilir ya da yazdırabilir. `print(h.topla())` → 12.
- `print` değeri **ekrana yazar** ama geri bir şey vermez. Fonksiyonun dönüş değeri `None` olur.
- `print(h.yazdir())`: önce metodun içindeki print 12 yazar, sonra dıştaki print metodun döndürdüğü `None`'u yazar.

Çıktı sorularında "metot print mi ediyor, return mü ediyor?" sorusunu mutlaka sor.
""",
    dikkat="`__str__`, getter ve property metotları **return** etmelidir. İçlerinde print kullanmak sınavın klasik hatalarından biridir.",
)

kart(
    konu="Sınıf ve Nesne", baslik="Nesneler referansla taşınır",
    on="Bir nesneyi listeye eklemek ya da başka bir değişkene atamak onu kopyalar mı?",
    arka="""
Hayır. Python nesneleri **kopyalamaz**, aynı nesneye yeni bir **referans** (etiket) oluşturur.

- `b = a` → `a` ile `b` aynı nesnedir. `b.fiyat = 30` dersen `a.fiyat` da 30 olur.
- Listeye eklenen nesne listenin içinde de aynı nesnedir. Nesne dışarıdan değişirse liste de bunu görür.
- Aynı nesne iki ayrı listede durabilir (aggregation'daki "aynı çalışan iki departmanda" örneği).
""",
    kod='''
class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat

elma = Urun("Elma", 25)
sepet = [elma, elma]
diger = elma
diger.fiyat = 30
print(sum(u.fiyat for u in sepet))
print(sepet[0] is elma, diger is elma)
''',
    dikkat="Çıktı sorularında bir nesne sonradan değiştiriliyorsa, o nesneyi tutan **her yer** değişmiş olur.",
)

# =====================================================================
# 2) KAPSÜLLEME
# =====================================================================

kart(
    konu="Kapsülleme", baslik="Kapsülleme nedir?",
    on="Kapsülleme (encapsulation) nedir ve neden kullanılır?",
    arka="""
Kapsülleme, bir nesnenin verilerini dış dünyadan korumak ve onlara yalnızca **belirli metotlarla** erişilmesine izin vermektir.

**Amaç:** verilerin yanlışlıkla veya kasıtlı olarak bozulmasını engellemek. Örneğin bir banka hesabının bakiyesi negatif yapılamamalı, bir notu 150 olamamalı.

Python'da kapsülleme 3 araçla yapılır:
- İsimlendirme: `_korumali` ve `__gizli`
- Getter/setter metotları: `get_bakiye()`, `set_bakiye()`
- `@property` ve `@x.setter`

Python'da gerçek bir kilit yoktur. Kapsülleme bir **anlaşma** ve isim değiştirme (name mangling) ile sağlanır.
""",
    kod='''
class BankaHesabi:
    def __init__(self, bakiye):
        self.__bakiye = bakiye

    def para_yatir(self, miktar):
        if miktar > 0:
            self.__bakiye += miktar
        else:
            print("Geçersiz miktar")

    def bakiye_goster(self):
        print("Güncel bakiye:", self.__bakiye)

h = BankaHesabi(100)
h.para_yatir(50)
h.para_yatir(-20)
h.bakiye_goster()
''',
)

kart(
    konu="Kapsülleme", baslik="public, _protected, __private",
    on="`ad`, `_maas` ve `__bakiye` isimlendirmeleri arasındaki fark nedir?",
    arka="""
| Yazım | Tür | Anlamı |
| `self.ad` | public (açık) | Her yerden okunur ve değiştirilir. |
| `self._maas` | protected (korumalı) | "Dışarıdan dokunma" anlaşması. Sınıf ve **alt sınıflar** kullanır. Python engellemez. |
| `self.__bakiye` | private (gizli) | Python adını `_Sinif__bakiye` olarak değiştirir. Dışarıdan `nesne.__bakiye` ile okunamaz. |

Korumalı özellik alt sınıfta aynı isimle (`self._maas`) kullanılabilir. Gizli özellikte bu çalışmaz, çünkü adı üst sınıfın adına göre değişmiştir.
""",
    kod='''
class Calisan:
    def __init__(self, ad, maas):
        self.ad = ad
        self._maas = maas
        self.__tc = "123"

class Yonetici(Calisan):
    def goster(self):
        print(self.ad, self._maas)
        print(self.__tc)

Yonetici("Ahmet", 15000).goster()
''',
    dikkat="Alt sınıfta `self.__tc` yazınca Python bunu `_Yonetici__tc` diye arar, ama özellik `_Calisan__tc` adıyla saklanmıştır → `AttributeError`. Alt sınıfın kullanacağı veri `_tek` alt çizgiyle tanımlanmalı.",
)

kart(
    konu="Kapsülleme", baslik="Name mangling (isim değiştirme)",
    on="Bu kodun çıktısı ne olur? `h.__bakiye = 9999` gerçek bakiyeyi değiştirir mi?",
    on_kod='''
class Hesap:
    def __init__(self, bakiye):
        self.__bakiye = bakiye

    def bakiye(self):
        return self.__bakiye

h = Hesap(150)
h.__bakiye = 9999
print(h.bakiye())
print(h.__bakiye)
print(h._Hesap__bakiye)
print(h.__dict__)
''',
    arka="""
Sınıfın **içinde** `__bakiye` yazılan her yer Python tarafından otomatik olarak `_Hesap__bakiye` yapılır. Buna **name mangling** denir.

- Sınıfın **dışında** bu dönüşüm yapılmaz. `h.__bakiye = 9999` gerçek bakiyeye dokunmaz, `__bakiye` adında yeni ve ayrı bir özellik oluşturur.
- Gerçek bakiyeye dışarıdan ulaşmak mümkündür ama önerilmez: `h._Hesap__bakiye`.
- `__dict__` iki ayrı anahtar gösterir: `_Hesap__bakiye` ve `__bakiye`.
""",
    dikkat="Atama yapılmadan doğrudan `print(h.__bakiye)` yazılsaydı `AttributeError` alınırdı. Tuzak, önceki satırda dışarıdan yapılan atamadır.",
)

kart(
    konu="Kapsülleme", baslik="Getter ve setter metotları",
    on="Getter ve setter metotları nedir? Setter içinde neden bir `if` olur?",
    arka="""
- **Getter**: gizli özelliğin değerini **döndürür**: `def get_not(self): return self.__notu`
- **Setter**: gizli özelliğe yeni değer **atar**, ama önce değeri **doğrular**: `def set_not(self, yeni): if 0 <= yeni <= 100: self.__notu = yeni`

Kapsüllemenin bütün amacı setter'daki bu kontroldür. Geçersiz değer gelirse özellik **değişmeden kalır** (ya da bir mesaj yazılır).
""",
    kod='''
class Lamba:
    def __init__(self):
        self.__parlaklik = 40

    def get_parlaklik(self):
        return self.__parlaklik

    def set_parlaklik(self, deger):
        if 0 <= deger <= 100:
            self.__parlaklik = deger
        else:
            print("Geçersiz:", deger)

l = Lamba()
l.set_parlaklik(130)
print(l.get_parlaklik())
l.set_parlaklik(75)
print(l.get_parlaklik())
''',
    dikkat="Boşluk sorularının klasikleri: getter'a `return self.__parlaklik`, setter'da atamaya parametrenin kendisi (`deger`) gelir. Sabit bir sayı ya da `self.parlaklik` (alt çizgisiz) yazmak yanlıştır.",
)

kart(
    konu="Kapsülleme", baslik="@property ve @x.setter",
    on="`@property` ve `@sicaklik.setter` ne işe yarar? Getter/setter metotlarından farkı ne?",
    arka="""
`@property`, bir metodu **özellik gibi** kullanmayı sağlar. Parantez yazılmaz.

- `@property` ile işaretlenen metot **okuma**da çalışır: `print(t.sicaklik)`
- `@sicaklik.setter` ile işaretlenen metot **atama**da çalışır: `t.sicaklik = 26`
- İki metodun adı **aynı** olmak zorundadır (property'nin adı).
- Veri, property ile aynı isimde değil, ayrı bir özellikte saklanır: `self.__sicaklik` veya `self._sicaklik`.

Kullanan kişi sıradan bir özellik kullanıyormuş gibi yazar, ama arka planda doğrulama yapılır.
""",
    kod='''
class Termostat:
    def __init__(self):
        self.__sicaklik = 22

    @property
    def sicaklik(self):
        return self.__sicaklik

    @sicaklik.setter
    def sicaklik(self, yeni_deger):
        if 10 <= yeni_deger <= 30:
            self.__sicaklik = yeni_deger
        else:
            print("Geçersiz sıcaklık:", yeni_deger)

t = Termostat()
t.sicaklik = 26
t.sicaklik = 35
print(t.sicaklik)
''',
    dikkat="Setter dekoratörü `@sicaklik.setter` biçimindedir: önce property'nin adı, sonra `.setter`. `@yeni_deger.setter` veya `@property.setter` yanlıştır.",
)

kart(
    konu="Kapsülleme", baslik="Setter'da sonsuz döngü (RecursionError)",
    on="Bu kod neden `RecursionError` verir? Nasıl düzeltilir?",
    on_kod='''
class Ogrenci:
    def __init__(self, notu):
        self._notu = notu

    @property
    def notu(self):
        return self._notu

    @notu.setter
    def notu(self, deger):
        self.notu = deger

o = Ogrenci(70)
print(o.notu)
o.notu = 90
''',
    arka="""
`notu` bir property'dir. Ona yapılan **her atama** setter'ı çağırır. Setter'ın içinde yine `self.notu = deger` yazıldığı için setter kendini çağırır, o da kendini çağırır... Python bir sınırdan sonra `RecursionError` ile durur.

**Çözüm:** veriyi property'nin adıyla değil, saklandığı özellikle yaz: `self._notu = deger`.

Aynı kural getter için de geçerlidir: getter içinde `return self.notu` yazmak da sonsuz döngüdür.
""",
    dikkat="Property içinde kullanılan isim **alt çizgilidir** (`self._notu` / `self.__notu`), property'nin kendisi alt çizgisizdir (`notu`).",
)

kart(
    konu="Kapsülleme", baslik="Salt okunur property",
    on="Setter'ı tanımlanmamış bir property'ye atama yapılırsa ne olur?",
    arka="""
Sadece `@property` tanımlanıp `@x.setter` tanımlanmazsa, özellik **salt okunur** (read-only) olur. Okunabilir ama değiştirilemez.

Atama yapılmaya çalışılırsa Python `AttributeError` verir. Marka, TC numarası veya seri numarası gibi değişmemesi gereken veriler için kullanılır.
""",
    kod='''
class Hoparlor:
    def __init__(self, marka):
        self.__marka = marka

    @property
    def marka(self):
        return self.__marka

h = Hoparlor("Tını")
print(h.marka)
h.marka = "Başka"
print("buraya gelinmez")
''',
    dikkat="Hata veren satırdan sonraki satırlar çalışmaz. Çıktı sorusunda son satıra hatanın türünü (`AttributeError`) yaz ve orada dur.",
)

kart(
    konu="Kapsülleme", baslik="Sık hata: yanlış isme atama",
    on="Bu setter neden çalışmıyor gibi görünür? Program neden hata vermez?",
    on_kod='''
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
print(o.__dict__)
''',
    arka="""
Setter `self.__stok` yerine `self.stok` yazıyor. Python'da olmayan bir özelliğe atama yapılınca o özellik **oluşturulur**, bu yüzden hata çıkmaz.

Sonuçta nesnede iki ayrı özellik olur: gizli `_Otomat__stok = 8` ve yeni `stok = 3`. Getter gizli olanı okuduğu için hâlâ 8 döner.

**Düzeltme:** `self.__stok = deger`.

Benzer tuzaklar:
- `self._stok` (tek alt çizgi) → yine farklı bir özellik
- `__stok = deger` (self yok) → sadece yerel değişken
""",
    dikkat="Hata bulma sorularında atama satırındaki ismi `__init__`'teki isimle **harf harf** karşılaştır.",
)

# =====================================================================
# 3) NESNE İLİŞKİLERİ
# =====================================================================

kart(
    konu="Nesne İlişkileri", baslik="Association (birliktelik)",
    on="Association nedir? Tek yönlü ve çift yönlü association nasıl kurulur?",
    arka="""
**Association**, iki nesnenin birbirini **kullandığı** ama birbirine **sahip olmadığı** ilişkidir. Yaşam döngüleri bağımsızdır.

- **Tek yönlü**: Kurye, navigasyon uygulamasını kullanır; uygulama kuryeyi bilmez. Nesne genellikle metoda **parametre** olarak gelir.
- **Çift yönlü**: Müzik çalar listeyi tanır, liste de çaları tanır. Bağ kurulurken iki tarafa da referans yazılır: `self.liste = liste` ve `liste.calar = self`.
""",
    kod='''
class Navigasyon:
    def rota(self, a, b):
        return a + " -> " + b

class Kurye:
    def __init__(self, ad):
        self.ad = ad

    def teslimat(self, a, b, nav):
        print(self.ad, "rotayı aldı:", nav.rota(a, b))

class Liste:
    def __init__(self, ad):
        self.ad = ad
        self.calar = None

class Calar:
    def __init__(self, ad):
        self.ad = ad
        self.liste = None

    def bagla(self, liste):
        self.liste = liste
        liste.calar = self

Kurye("Ayşe").teslimat("Depo", "Müşteri", Navigasyon())
c = Calar("Cep")
l = Liste("Sabah")
c.bagla(l)
print(l.calar.ad, c.liste.ad, l.calar.liste.ad)
''',
)

kart(
    konu="Nesne İlişkileri", baslik="Aggregation (toplama)",
    on="Aggregation nedir? Composition'dan en önemli farkı nedir?",
    arka="""
**Aggregation**, bir **parça–bütün** ilişkisidir; ama **parça, bütün olmadan da yaşayabilir**.

Örnekler: Departman–Çalışan, Kitaplık–Kitap, Restoran–Çalışan.

- Parça **dışarıda** oluşturulur ve bütüne **eklenir** (genellikle bir `ekle()` metoduyla).
- Aynı parça birden fazla bütüne ait olabilir.
- Bütün silinince parça yaşamaya devam eder.
""",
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

ali = Calisan("Ali")
arge = Departman("AR-GE")
satis = Departman("Satış")
arge.ekle(ali)
satis.ekle(ali)
ali.ad = "Ali Can"
print(arge.calisanlar[0].ad, satis.calisanlar[0].ad)
del arge
print(ali.ad)
''',
    dikkat="Aynı nesne iki bütünde de durduğu için, nesne değişince her iki bütün de değişikliği görür.",
)

kart(
    konu="Nesne İlişkileri", baslik="Composition (bileşim)",
    on="Composition nedir? Kodda nasıl anlaşılır?",
    arka="""
**Composition** da bir parça–bütün ilişkisidir; ama **parça, bütün olmadan yaşayamaz**. Parçanın yaşam döngüsü bütüne bağlıdır.

Örnekler: Araba–Motor, Ev–Oda, Bilgisayar–CPU, Sipariş–SiparişKalemi.

Kodda tanıma işareti: bütün, parçayı **kendi `__init__`'inde kendisi üretir**:
`self.motor = Motor(hacim)` veya `self.odalar = [Oda(ad, mk) for ad, mk in bilgiler]`

Parça dışarıdan verilmez, bütün onu **sahiplenir**.
""",
    kod='''
class Motor:
    def __init__(self, hacim):
        self.hacim = hacim

    def calistir(self):
        print(f"{self.hacim}L motor çalıştı")

class Araba:
    def __init__(self, marka, hacim):
        self.marka = marka
        self.motor = Motor(hacim)

    def sur(self):
        self.motor.calistir()
        print(self.marka, "yola çıktı")

a = Araba("Doğan", 1.6)
a.sur()
print(a.motor.hacim * 1000)
''',
    dikkat="1.6 bir float olduğu için `1.6 * 1000` sonucu `1600.0` olur, `1600` değil.",
)

kart(
    konu="Nesne İlişkileri", baslik="Üç ilişkinin karşılaştırması",
    on="Association, aggregation ve composition'ı nasıl ayırt ederim?",
    arka="""
| | Association | Aggregation | Composition |
| İlişki | "kullanır" | "sahiptir" (zayıf) | "parçasıdır" (güçlü) |
| Parça nerede oluşur? | Dışarıda, parametreyle gelir | Dışarıda, sonra eklenir | Bütünün `__init__`'inde |
| Bütün silinince parça | Yaşar | Yaşar | Onunla birlikte yok olur |
| Örnek | Kurye–Navigasyon | Departman–Çalışan | Araba–Motor |

Kendine şu soruyu sor: "Parça, bütün olmadan anlamlı mı?"
- Çalışan departmansız da çalışan → **aggregation**
- Motor (bu arabanın motoru) arabasız anlamsız → **composition**
- Sadece bir metot içinde kullanılıyor → **association**
""",
)

kart(
    konu="Nesne İlişkileri", baslik="Dependency injection (bağımlılık verme)",
    on="Bir sınıfın ihtiyaç duyduğu başka bir nesneyi dışarıdan almasına ne denir? Ne kazandırır?",
    arka="""
**Dependency injection**: bir sınıf ihtiyaç duyduğu nesneyi kendi içinde üretmez, onu **dışarıdan** alır.

- **Yapıcı parametresiyle**: `Fatura(musteri, kalemler)`. Fatura müşteriyi saklar.
- **Metot parametresiyle**: `rapor_uret(fatura, servis)`. Servis sadece o anda kullanılır.

**Kazancı:** sınıflar birbirine sıkı bağlanmaz, parçalar kolayca değiştirilir ve test edilir. Global değişken kullanmaya gerek kalmaz.
""",
    kod='''
class Musteri:
    def __init__(self, ad):
        self.ad = ad

class Fatura:
    def __init__(self, musteri, kalemler):
        self.musteri = musteri
        self.kalemler = kalemler

    def toplam(self):
        return sum(fiyat for ad, fiyat in self.kalemler)

class RaporServisi:
    def yaz(self, fatura):
        return f"{fatura.musteri.ad}: {fatura.toplam()} TL"

def rapor_uret(fatura, servis):
    print(servis.yaz(fatura))

f = Fatura(Musteri("Ekin"), [("Danışmanlık", 5000), ("Lisans", 12000)])
rapor_uret(f, RaporServisi())
''',
)

# =====================================================================
# 4) KALITIM
# =====================================================================

kart(
    konu="Kalıtım", baslik="Kalıtım (inheritance) ve is-a ilişkisi",
    on="Kalıtım nedir? `class Kedi(Canli):` satırı ne anlama gelir?",
    arka="""
Kalıtım, bir sınıfın başka bir sınıfın özelliklerini ve metotlarını **miras almasıdır**. Ortak kod bir kez üst sınıfa yazılır, alt sınıflar onu tekrar yazmadan kullanır.

- `class Kedi(Canli):` → Kedi **alt sınıf** (child), Canli **üst sınıf** (parent).
- "Kedi **bir** Canlıdır" cümlesi doğruysa kalıtım uygundur (**is-a** ilişkisi).
- Alt sınıf kendi `__init__`'ini yazmazsa üst sınıfınkini kullanır.
- `pass` ile boş bırakılan alt sınıf, üst sınıfın her şeyini aynen kullanır.
""",
    kod='''
class Canli:
    def __init__(self, isim):
        self.isim = isim

    def ye(self):
        print(self.isim, "yemek yiyor")

class Kedi(Canli):
    def konus(self):
        print(self.isim + ": miyav")

class Fare(Canli):
    pass

k = Kedi("Tekir")
k.ye()
k.konus()
Fare("Minik").ye()
''',
)

kart(
    konu="Kalıtım", baslik="super().__init__()",
    on="Alt sınıf kendi `__init__`'ini yazınca üst sınıfın yapıcısı nasıl çağrılır?",
    arka="""
Alt sınıf `__init__` yazarsa, üst sınıfın `__init__`'i **artık kendiliğinden çalışmaz**. Ortak özelliklerin ayarlanması için onu açıkça çağırmak gerekir:

`super().__init__(ortak, parametreler)`

- `super()` bir fonksiyondur, parantezi unutma.
- `super()` self'i kendisi gönderir: `super().__init__(self, renk)` **yanlıştır**.
- Ardından alt sınıfa özel özellikler eklenir: `self.batarya = batarya`.
""",
    kod='''
class Arac:
    def __init__(self, marka, max_hiz):
        self.marka = marka
        self.max_hiz = max_hiz

    def tanit(self):
        print(f"{self.marka}, azami hız {self.max_hiz}")

class ElektrikliArac(Arac):
    def __init__(self, marka, max_hiz, batarya):
        super().__init__(marka, max_hiz)
        self.batarya = batarya

    def menzil(self):
        return round(self.batarya / 0.18)

e = ElektrikliArac("Togg", 180, 88.5)
e.tanit()
print("Menzil:", e.menzil())
''',
    dikkat="`super().__init__` çağrılmazsa üst sınıfın özellikleri hiç oluşmaz ve onları kullanan ilk satırda `AttributeError` alınır.",
)

kart(
    konu="Kalıtım", baslik="super() mı, Ust.__init__(self) mi?",
    on="`super().__init__(renk)` ile `Sekil.__init__(self, renk)` arasındaki fark nedir? `Sekil.__init__(renk)` neden hata verir?",
    arka="""
İki doğru yol vardır:

| Yazım | self'i kim verir? |
| `super().__init__(renk)` | Python kendisi verir |
| `Sekil.__init__(self, renk)` | Sen elle vermelisin |

`Sekil.__init__(renk)` yazılırsa `"Kırmızı"` stringi self yerine geçer ve `renk` parametresi boş kalır → `TypeError` (eksik argüman).

`super()` çoklu kalıtımda MRO sırasına uyduğu için genellikle tercih edilir.
""",
    kod='''
class Sekil:
    def __init__(self, renk):
        self.renk = renk

class Daire(Sekil):
    def __init__(self, renk, r):
        Sekil.__init__(self, renk)
        self.r = r

class Kare(Sekil):
    def __init__(self, renk, a):
        super().__init__(renk)
        self.a = a

print(Daire("Kırmızı", 5).renk, Kare("Mavi", 4).renk)
''',
)

kart(
    konu="Kalıtım", baslik="Metot ezme (override)",
    on="Override nedir? Alt sınıf bir metodu ezdiğinde hangi metot çalışır?",
    arka="""
**Override**: alt sınıfın, üst sınıftaki bir metodu **aynı isimle** yeniden tanımlamasıdır.

- Nesne hangi sınıftansa, önce **o sınıfın** metoduna bakılır.
- Alt sınıf metodu tanımlamadıysa üst sınıftakine geçilir.
- Override ederken üst sınıfın davranışını da çalıştırmak istersen `super().metot()` çağırılır (genişletme).
""",
    kod='''
class Kapi:
    def __init__(self, konum):
        self.konum = konum

    def ac(self):
        print(self.konum + ": elle açıldı")

class OtomatikKapi(Kapi):
    def ac(self):
        print(self.konum + ": sensör algıladı")
        super().ac()

class GarajKapisi(Kapi):
    pass

for k in [Kapi("Ofis"), OtomatikKapi("Giriş"), GarajKapisi("Garaj")]:
    k.ac()
''',
    dikkat="`super().ac()` içeren override **iki satır** yazar: önce kendi satırını, sonra üst sınıfın satırını. Çıktı sorularında bu satırı atlamak çok yaygın bir hatadır.",
)

kart(
    konu="Kalıtım", baslik="isinstance() ve type()",
    on="Bu kod ne yazdırır? `isinstance` ile `type(...) is` farkı nedir?",
    on_kod='''
class Robot:
    pass

class MobilRobot(Robot):
    pass

class TemizlikRobotu(MobilRobot):
    pass

r = TemizlikRobotu()
print(isinstance(r, Robot), isinstance(r, MobilRobot))
print(type(r) is MobilRobot, type(r) is TemizlikRobotu)
print(isinstance(MobilRobot(), TemizlikRobotu))
print(type(r).__name__)
''',
    arka="""
- `isinstance(nesne, Sinif)` → nesne o sınıftan **veya onun alt sınıflarından** biriyse `True`. Miras zincirini **yukarı doğru** takip eder.
- `type(nesne) is Sinif` → sadece nesnenin **tam sınıfı** buysa `True`. Mirası hesaba katmaz.
- Bir üst sınıf nesnesi, alt sınıfın örneği değildir: bir MobilRobot, TemizlikRobotu değildir.
- `type(nesne).__name__` sınıfın adını string olarak verir.
""",
    dikkat="`if isinstance(m, Motor): ... elif isinstance(m, DizelMotor):` sırası yanlıştır: DizelMotor da bir Motor olduğu için ilk koşul her şeyi yakalar. Ya alt sınıfları önce kontrol et ya da `type(m) is Motor` kullan.",
)

kart(
    konu="Kalıtım", baslik="Çoklu kalıtım ve MRO",
    on="Bir sınıf iki sınıftan miras alırsa ve ikisinde de aynı isimli metot varsa hangisi çalışır?",
    arka="""
Python bir metodu **MRO** (Method Resolution Order, metot arama sırası) ile arar.

`class C(A, B):` için sıra: **C → A → B → object**. Parantez içinde **ilk yazılan** üst sınıf önceliklidir.

- Sırayı görmek için: `C.mro()` (liste döner) veya `C.__mro__` (tuple, parantezsiz).
- Her sınıfın en sonunda `object` vardır.
""",
    kod='''
class Kablosuz:
    def baglan(self):
        print("Wi-Fi bağlandı")

    def durum(self):
        print("Durum: kablosuz")

class Batarya:
    def durum(self):
        print("Durum: batarya %85")

class Sensor1(Kablosuz, Batarya):
    pass

class Sensor2(Batarya, Kablosuz):
    pass

Sensor1().durum()
Sensor2().durum()
Sensor2().baglan()
print([c.__name__ for c in Sensor2.mro()])
''',
)

kart(
    konu="Kalıtım", baslik="Elmas problemi ve super() zinciri",
    on="Bu kod ne yazdırır? super() burada neden A'ya değil B'ye gidiyor?",
    on_kod='''
class A:
    def selam(self):
        print("A")

class B(A):
    def selam(self):
        print("B")
        super().selam()

class C(A):
    def selam(self):
        print("C")
        super().selam()

class D(B, C):
    def selam(self):
        print("D")
        super().selam()

D().selam()
print([k.__name__ for k in D.mro()])
''',
    arka="""
`super()` "üst sınıf" demek **değildir**. `super()`, **MRO'da sıradaki sınıf** demektir.

D için MRO: **D → B → C → A → object**. Bu yüzden:
- D'nin super()'i → B
- B'nin super()'i → **C** (B'nin kendi üst sınıfı A olsa bile!)
- C'nin super()'i → A

A en sona bırakılır ve **bir kez** çalışır. Elmas şeklindeki bu yapıda ortak üst sınıfın iki kez çalışmasını önleyen kural budur.
""",
    dikkat="Çözerken önce MRO'yu yaz, sonra her super() çağrısında listede bir sağa kay. super()'den sonra kalan print'ler, zincir geri dönünce çalışır.",
)

# =====================================================================
# 5) POLİMORFİZM
# =====================================================================

kart(
    konu="Polimorfizm", baslik="Polimorfizm (çok biçimlilik)",
    on="Polimorfizm nedir? Bir listede farklı sınıflardan nesneler varken aynı metodu çağırmak neden işe yarar?",
    arka="""
**Polimorfizm**: aynı isimli metodun farklı sınıflarda **farklı davranması**dır.

Bir liste farklı alt sınıflardan nesneler içerse bile, döngüde hepsi için aynı metot çağrılır ve her nesne **kendi sınıfının** metodunu çalıştırır. Kod "bu hangi sınıf?" diye `if` yazmak zorunda kalmaz.

Override etmeyen alt sınıf, üst sınıfın sürümünü kullanır.
""",
    kod='''
class Robot:
    def __init__(self, kod):
        self.kod = kod

    def gorev(self):
        return "Görev tanımsız"

class KaynakRobotu(Robot):
    def gorev(self):
        return "kaynak yapıyor"

class BoyaRobotu(Robot):
    def gorev(self):
        return "boya püskürtüyor"

class BakimRobotu(Robot):
    pass

for r in [KaynakRobotu("KR-1"), BoyaRobotu("BR-2"), BakimRobotu("BK-3")]:
    print(r.kod, ":", r.gorev())
''',
)

kart(
    konu="Polimorfizm", baslik="Üst sınıf metodunda self.metot()",
    on="Üst sınıftaki bir metot `self.maas()` çağırırsa hangi `maas()` çalışır?",
    arka="""
Üst sınıfta yazılmış bir metot içinde bile `self.maas()` çağrısı, nesnenin **gerçek sınıfındaki** `maas()`'ı çalıştırır.

Bu yüzden `kart()` metodu sadece bir kez Calisan'da yazılır ama Mühendis için mühendis maaşını, Stajyer için stajyer maaşını gösterir.

`type(self).__name__` de her zaman nesnenin gerçek sınıfının adını verir, metot üst sınıfta yazılmış olsa bile.
""",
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

for c in [Calisan("Ayşe", 30000), Muhendis("Ece", 40000), Stajyer("Can", 20000)]:
    print(c.kart())
''',
)

kart(
    konu="Polimorfizm", baslik="Duck typing",
    on="Duck typing nedir? Ortak bir üst sınıf olmadan polimorfizm mümkün mü?",
    arka="""
"Ördek gibi yürüyor ve ördek gibi vaklıyorsa, o bir ördektir."

Python bir nesnenin **hangi sınıftan** olduğuna bakmaz, **istenen metodu olup olmadığına** bakar. Birbiriyle hiç akrabalığı olmayan sınıflar, aynı isimli metoda sahipse aynı döngüde kullanılabilir.

Metodu olmayan bir nesne gelirse `AttributeError` oluşur.
""",
    kod='''
class Drone:
    def __init__(self):
        self.batarya = 20

    def sarj_et(self, dk):
        self.batarya = min(100, self.batarya + dk * 2)
        return f"Drone: %{self.batarya}"

class Forklift:
    def __init__(self):
        self.aku = 50

    def sarj_et(self, dk):
        self.aku = min(100, self.aku + dk // 4)
        return f"Forklift: %{self.aku}"

for cihaz in [Drone(), Forklift(), "telefon"]:
    print(cihaz.sarj_et(45))
''',
    dikkat="`min(100, ...)` değeri 100 ile sınırlar. `//` tam sayı bölmesidir: `45 // 4 = 11`.",
)

kart(
    konu="Polimorfizm", baslik="Polimorfizm ile dışarıdan fonksiyon",
    on="Sınıf dışındaki bir fonksiyon, farklı sınıflardan nesneleri aynı şekilde nasıl işler?",
    arka="""
Fonksiyon sadece nesnelerin **ortak arayüzüne** (aynı isimli metotlara) güvenir. Yeni bir sensör türü eklemek için fonksiyonu değiştirmek gerekmez; yeni sınıf aynı metotları sağlaması yeterlidir.

Bu örnekte `alarm_kontrol` hem sensörleri (`alarm_var_mi`, `mesaj`) hem de bildirim kanallarını (`gonder`) polimorfik kullanıyor. Kanal ve Siren'in ortak bir üst sınıfı bile yok (duck typing).
""",
    kod='''
class Sensor:
    def __init__(self, konum, deger):
        self.konum = konum
        self.deger = deger

    def alarm_var_mi(self):
        return False

    def mesaj(self):
        return f"{self.konum}: {self.deger}"

class DumanSensoru(Sensor):
    def alarm_var_mi(self):
        return self.deger > 10

    def mesaj(self):
        return super().mesaj() + " | DUMAN"

class Kanal:
    def gonder(self, m):
        print("[SMS]", m)

class Siren:
    def gonder(self, m):
        print("[SİREN]", m)

def alarm_kontrol(sensorler, kanallar):
    sayi = 0
    for s in sensorler:
        if s.alarm_var_mi():
            sayi += 1
            for k in kanallar:
                k.gonder(s.mesaj())
    return sayi

print(alarm_kontrol([DumanSensoru("Boyahane", 12), DumanSensoru("Ofis", 4), Sensor("Depo", 99)], [Kanal(), Siren()]))
''',
)

# =====================================================================
# 6) SOYUT SINIFLAR
# =====================================================================

kart(
    konu="Soyut Sınıflar", baslik="ABC ve @abstractmethod",
    on="Soyut sınıf nedir? Python'da nasıl tanımlanır?",
    arka="""
**Soyut sınıf**, kendisinden nesne üretilmeyen, sadece alt sınıflara **kural koyan** bir kalıptır: "Benden türeyen herkes şu metotları yazmak zorunda."

Tanımlamak için:
- `from abc import ABC, abstractmethod`
- Sınıf `ABC`'den türetilir: `class Odeme(ABC):`
- Zorunlu metotlar `@abstractmethod` ile işaretlenir. Gövdesi genellikle sadece `pass`'tir.

Soyut sınıf **soyutlama** prensibinin Python'daki karşılığıdır.
""",
    kod='''
from abc import ABC, abstractmethod

class Odeme(ABC):
    @abstractmethod
    def ode(self, tutar):
        pass

class KrediKarti(Odeme):
    def ode(self, tutar):
        print(f"Karttan {tutar} TL çekildi")

class Havale(Odeme):
    def ode(self, tutar):
        print(f"{tutar} TL havale edildi")

for o in [KrediKarti(), Havale()]:
    o.ode(250)
print(isinstance(KrediKarti(), Odeme))
''',
)

kart(
    konu="Soyut Sınıflar", baslik="Soyut sınıftan nesne üretilemez",
    on="Soyut bir sınıftan veya soyut metodu eksik kalmış bir alt sınıftan nesne üretilirse ne olur?",
    arka="""
- Soyut sınıftan doğrudan nesne üretilemez → `TypeError`.
- Alt sınıf **tüm** soyut metotları **aynı isimle** yazmadıkça o da soyut sayılır, ondan da nesne üretilemez.
- Ara sınıf bazı metotları tamamlayabilir, eksikleri daha alttaki sınıf tamamlar.

Hata nesne **oluşturulurken** oluşur, metot çağrılırken değil.
""",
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
    def yakit_turu(self):
        return "Benzin"

o = Otomobil()
print(o.hareket_et(), "-", o.yakit_turu())
try:
    KaraAraci()
except TypeError:
    print("KaraAraci hâlâ soyut")
''',
    dikkat="Metot adındaki tek bir harf farkı (`yakit` / `yakit_turu`) soyut metodu tamamlamaz; sınıf soyut kalır.",
)

kart(
    konu="Soyut Sınıflar", baslik="Soyut property",
    on="Alt sınıfları bir **özellik** tanımlamaya nasıl zorlarım?",
    arka="""
`@property` ile `@abstractmethod` **birlikte** kullanılır. Sıra önemlidir: `@property` üstte olur.

Alt sınıf aynı isimde bir `@property` yazmak zorundadır. Kullanırken parantez yazılmaz: `self.azami_guc`.

Soyut sınıfta **normal (somut)** metotlar da olabilir. Bu metotlar, alt sınıfların doldurduğu soyut parçaları kullanır.
""",
    kod='''
from abc import ABC, abstractmethod

class Isitici(ABC):
    @property
    @abstractmethod
    def azami_guc(self):
        pass

    def guc_ayarla(self, istek):
        guc = min(istek, self.azami_guc)
        print(f"{type(self).__name__}: {istek}W -> {guc}W")

class Rezistans(Isitici):
    @property
    def azami_guc(self):
        return 3500

class Induksiyon(Isitici):
    @property
    def azami_guc(self):
        return 2000

for c in (Rezistans(), Induksiyon()):
    c.guc_ayarla(2500)
''',
)

kart(
    konu="Soyut Sınıflar", baslik="Soyut sınıfta __init__ ve isinstance kontrolü",
    on="Soyut bir sınıfın `__init__`'i olabilir mi? Bir fonksiyon gelen nesnenin doğru türde olduğunu nasıl kontrol eder?",
    arka="""
Evet, soyut sınıfın `__init__`'i olabilir. Alt sınıflar onu `super().__init__(...)` ile çağırır. Soyut sınıftan nesne üretilemese de alt sınıfların ortak özelliklerini ayarlar.

Fonksiyonlarda `isinstance(nesne, SoyutSinif)` ile "bu nesne sözleşmeye uyuyor mu?" kontrolü yapılır. Uymayan nesne (ör. bir string) reddedilir.
""",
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
        super().__init__("TAM")

    def fiyat(self):
        return 50

def sat(b):
    if not isinstance(b, Bilet):
        print("Geçersiz bilet:", b)
        return
    print(b.tur, b.fiyat(), "TL")

sat(TamBilet())
sat("bedava")
''',
)

# =====================================================================
# 7) DUNDER METOTLAR
# =====================================================================

kart(
    konu="Dunder Metotlar", baslik="Dunder metot nedir?",
    on="Dunder (özel) metotlar nedir? Hangi işlem hangi metodu çağırır?",
    arka="""
Adı iki yanında çift alt çizgi olan metotlardır (**d**ouble **under**score). Bu metotları biz doğrudan çağırmayız; Python belirli işlemlerde **kendisi** çağırır.

| Yazdığın | Python'un çağırdığı |
| `Sinif(...)` | `__init__` |
| `print(x)`, `str(x)`, f"{x}" | `__str__` (yoksa `__repr__`) |
| `repr(x)`, listede yazdırma, f"{x!r}" | `__repr__` |
| `a + b`, `a - b`, `a * k` | `__add__`, `__sub__`, `__mul__` |
| `k * a` (sayı soldaysa) | `__rmul__` |
| `a == b`, `a < b` | `__eq__`, `__lt__` |
| `len(x)`, `x[i]`, `y in x` | `__len__`, `__getitem__`, `__contains__` |
""",
    dikkat="Boşluk sorularında operatörü gördüğünde karşılık gelen dunder adını yaz: `+` → `__add__`. Adı Türkçeleştirmek (`__topla__`) ya da alt çizgileri eksik yazmak çalışmaz.",
)

kart(
    konu="Dunder Metotlar", baslik="__str__ ve __repr__",
    on="Bu kod ne yazdırır? `__str__` ile `__repr__` ne zaman kullanılır?",
    on_kod='''
class Sure:
    def __init__(self, saniye):
        self.saniye = saniye

    def __str__(self):
        dk, sn = divmod(self.saniye, 60)
        return f"{dk} dk {sn:02d} sn"

    def __repr__(self):
        return f"Sure({self.saniye})"

s = Sure(125)
print(s)
print(repr(s))
print([s, Sure(61)])
print(f"{s} | {s!r}")
''',
    arka="""
- `__str__` → **kullanıcı için** okunaklı metin. `print(x)`, `str(x)` ve f-string'deki `{x}` bunu kullanır.
- `__repr__` → **geliştirici için** "ham", net gösterim. `repr(x)`, f-string'deki `{x!r}` ve bir **liste/sözlük yazdırılırken elemanlar** bunu kullanır.
- `__str__` yoksa print `__repr__`'a geri düşer.
- `divmod(125, 60)` → `(2, 5)`; `:02d` sayıyı en az 2 haneye tamamlar → `05`.
""",
    dikkat="`print([s1, s2])` elemanları `__str__` ile değil `__repr__` ile yazar. Bu sınavın sevdiği tuzaklardandır.",
)

kart(
    konu="Dunder Metotlar", baslik="__str__ string döndürmeli",
    on="Bu kod neden önce metni yazdırıp sonra `TypeError` verir?",
    on_kod='''
class Motor:
    def __init__(self, model):
        self.model = model

    def __str__(self):
        print("Motor:", self.model)

m = Motor("DZ-4000")
print("hazır")
print(m)
''',
    arka="""
`print(m)` önce `m.__str__()` çağırır.
1. Metodun içindeki `print` çalışır ve "Motor: DZ-4000" ekrana yazılır.
2. Metot `return` etmediği için `None` döner.
3. print, `__str__`'den string yerine `None` gelince `TypeError` verir.

**Düzeltme:** `return f"Motor: {self.model}"`

`__repr__`, `__str__`, getter'lar ve `@property` metotları değer **döndürmelidir**.
""",
)

kart(
    konu="Dunder Metotlar", baslik="Aritmetik: __add__, __sub__, __mul__, __rmul__",
    on="Kendi sınıfım için `+`, `-` ve `*` operatörlerini nasıl tanımlarım? `3 * v` neden ayrı bir metot ister?",
    arka="""
- `a + b` → `a.__add__(b)`
- `a - b` → `a.__sub__(b)`
- `a * 3` → `a.__mul__(3)`
- `3 * a` → önce sayının `int.__mul__(a)` metodu denenir, o başaramayınca **sağdaki** nesnenin `a.__rmul__(3)` metodu çağrılır.

Bu metotlar genellikle **yeni bir nesne** döndürür; eski nesneleri değiştirmez.

İşlem önceliği değişmez: `2 * a + b` önce çarpar, sonra toplar.
""",
    kod='''
class Vektor:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, o):
        return Vektor(self.x + o.x, self.y + o.y)

    def __sub__(self, o):
        return Vektor(self.x - o.x, self.y - o.y)

    def __mul__(self, k):
        return Vektor(self.x * k, self.y * k)

    def __rmul__(self, k):
        return self * k

    def __repr__(self):
        return f"Vektor({self.x}, {self.y})"

a = Vektor(3, 4)
b = Vektor(1, -2)
print(a + b, a - b)
print(a * 2, 2 * a)
print(2 * a + b)
''',
)

kart(
    konu="Dunder Metotlar", baslik="Karşılaştırma: __eq__ ve __lt__",
    on="`__eq__` ve `__lt__` tanımlayınca `!=`, `>`, `sorted`, `max` ve `in` nasıl çalışır?",
    arka="""
- `a == b` → `a.__eq__(b)`
- `a != b` → `__eq__` sonucunun **tersi**
- `a < b` → `a.__lt__(b)`
- `a > b` → Python bunu `b.__lt__(a)` olarak sorar (taraflar yer değiştirir)
- `sorted(...)`, `max(...)`, `min(...)` → `__lt__` kullanır
- `x in liste` → elemanları `__eq__` ile karşılaştırır

Eşitlik ve sıralama **farklı ölçütlere** göre olabilir: aşağıda eşitlik barkoda, sıralama fiyata göre.
""",
    kod='''
class Urun:
    def __init__(self, barkod, ad, fiyat):
        self.barkod = barkod
        self.ad = ad
        self.fiyat = fiyat

    def __eq__(self, o):
        return self.barkod == o.barkod

    def __lt__(self, o):
        return self.fiyat < o.fiyat

    def __repr__(self):
        return f"{self.ad}({self.fiyat})"

u1 = Urun("12", "Servo", 145)
u2 = Urun("13", "Step", 320)
u3 = Urun("12", "Servo", 139)
print(u1 == u3, u1 != u2, u3 > u1)
print(sorted([u2, u1, u3]), max(u1, u2, u3))
print(u3 in [u1, u2])
''',
)

kart(
    konu="Dunder Metotlar", baslik="Konteyner: __len__, __getitem__, __contains__",
    on="Kendi sınıfımın `len()`, `x[0]` ve `in` ile liste gibi davranmasını nasıl sağlarım?",
    arka="""
- `len(x)` → `x.__len__()` (int döndürmeli)
- `x[i]` → `x.__getitem__(i)`. İçeride listeye yönlendirilirse **negatif indeks** ve dilimleme de çalışır.
- `y in x` → `x.__contains__(y)` (True/False)

`__getitem__` tanımlıysa nesne bir `for` döngüsünde de gezilebilir.
""",
    kod='''
class CalmaListesi:
    def __init__(self):
        self.__sarkilar = []

    def ekle(self, s):
        self.__sarkilar.append(s)

    def __len__(self):
        return len(self.__sarkilar)

    def __getitem__(self, i):
        return self.__sarkilar[i]

    def __contains__(self, s):
        return s in self.__sarkilar

cl = CalmaListesi()
for s in ["Nocturne", "Clair de Lune", "Bolero"]:
    cl.ekle(s)
print(len(cl), cl[0], cl[-1])
print("Bolero" in cl, "Tango" in cl)
for s in cl:
    print("-", s)
''',
)

kart(
    konu="Dunder Metotlar", baslik="__dict__ ve __name__",
    on="`nesne.__dict__` ve `type(nesne).__name__` ne verir?",
    arka="""
- `nesne.__dict__` → nesnenin **kendi** özelliklerinin sözlüğü, oluşturulma sırasıyla. Sınıf değişkenleri burada **görünmez** (onlar sınıfın sözlüğündedir).
- Gizli (`__x`) özellikler sözlükte değiştirilmiş adlarıyla görünür: `_Sinif__x`.
- `type(nesne).__name__` → sınıfın adı, string olarak. `print(type(nesne))` ise `<class '__main__.Sinif'>` yazar.
""",
    kod='''
class Motor:
    sayac = 0

    def __init__(self, model, guc):
        self.model = model
        self.__guc = guc

m = Motor("DZ-4000", 75)
m.renk = "gri"
print(m.__dict__)
print(type(m).__name__)
print(type(m))
''',
)

# =====================================================================
# 8) SINIF DEĞİŞKENLERİ, CLASSMETHOD, STATICMETHOD
# =====================================================================

kart(
    konu="Sınıf ve Statik Metotlar", baslik="Sınıf değişkeni ve örnek değişkeni",
    on="Sınıf değişkeni ile örnek (instance) değişkeni arasındaki fark nedir?",
    arka="""
- **Sınıf değişkeni**: metotların dışında, sınıf gövdesinde tanımlanır (`mesai = 8`). **Bütün nesneler paylaşır**. Sınıf üzerinden değiştirilince hepsi yeni değeri görür.
- **Örnek değişkeni**: `self.ad = ad` ile tanımlanır. **Her nesnenin kendine aittir**.

Okurken Python önce nesnenin `__dict__`'ine bakar, bulamazsa sınıfa geçer. Bu yüzden `self.mesai` sınıf değişkenini **okuyabilir**.
""",
    kod='''
class Calisan:
    mesai = 8

    def __init__(self, ad):
        self.ad = ad

c1 = Calisan("Ali")
c2 = Calisan("Ayşe")
print(c1.mesai, Calisan.mesai, c1.__dict__)
Calisan.mesai = 7
print(c1.mesai, c2.mesai)
''',
)

kart(
    konu="Sınıf ve Statik Metotlar", baslik="Gölgeleme: nesne üzerinden atama",
    on="Bu kod ne yazdırır? `c1.mesai = 9` sınıf değişkenini değiştirir mi?",
    on_kod='''
class Calisan:
    mesai = 8

    def __init__(self, ad):
        self.ad = ad

c1 = Calisan("Ali")
c2 = Calisan("Ayşe")
Calisan.mesai = 7
c1.mesai = 9
print(c1.mesai, c2.mesai, Calisan.mesai)
print(c1.__dict__)
del c1.mesai
print(c1.mesai)
''',
    arka="""
**Hayır.** Nesne üzerinden **atama** (`c1.mesai = 9`), sınıf değişkenini değiştirmez; **sadece c1'e ait** yeni bir özellik oluşturur. Bu yeni özellik, c1 için sınıf değişkenini **gölgeler** (shadowing).

- c2 hâlâ sınıf değişkenini (7) görür.
- `del c1.mesai` yalnızca c1'in kendi kopyasını siler; c1 yeniden sınıf değişkenini görür.

Sınıf değişkenini değiştirmenin doğru yolu: `Calisan.mesai = ...` veya bir classmethod içinde `cls.mesai = ...`.
""",
    dikkat="Bir metot içinde `self.mesai = yeni` yazmak da aynı gölgelemeyi yapar: sadece o nesne değişir.",
)

kart(
    konu="Sınıf ve Statik Metotlar", baslik="Sayaç örneği: Sinif.sayac += 1",
    on="Oluşturulan nesne sayısını tutan bir sayaç nasıl yazılır? `self.sayac += 1` neden yanlıştır?",
    arka="""
Sayaç bir **sınıf değişkeni** olmalı ve `__init__` içinde **sınıf adı üzerinden** artırılmalıdır: `Sensor.toplam += 1`.

`self.toplam += 1` aslında `self.toplam = self.toplam + 1` demektir. Sağ taraf sınıftaki değeri okur, ama atama **nesneye** yapılır. Sonuçta her nesnenin kendi `toplam = 1` özelliği olur, sınıftaki sayaç hep 0 kalır.
""",
    kod='''
class Dogru:
    toplam = 0

    def __init__(self):
        Dogru.toplam += 1

class Yanlis:
    toplam = 0

    def __init__(self):
        self.toplam += 1

for i in range(3):
    Dogru()
    y = Yanlis()
print(Dogru.toplam, Yanlis.toplam, y.toplam)
''',
)

kart(
    konu="Sınıf ve Statik Metotlar", baslik="@classmethod ve cls",
    on="`@classmethod` nedir? İlk parametresi neden `cls`'dir?",
    arka="""
`@classmethod` ile işaretlenen metot nesneye değil **sınıfa** bağlıdır. İlk parametresi nesne (`self`) değil, **sınıfın kendisidir** (`cls`).

- Sınıf değişkenlerini okumak ve değiştirmek için kullanılır: `cls.mesai = yeni`.
- Hem sınıf üzerinden (`Calisan.guncelle(7)`) hem nesne üzerinden (`c1.guncelle(7)`) çağrılabilir; ikisi de **sınıfı** değiştirir.
- İçinde `self` yoktur, bu yüzden nesneye ait özelliklere (`self.ad`) erişemez.
""",
    kod='''
class Calisan:
    mesai = 8

    def __init__(self, ad):
        self.ad = ad

    @classmethod
    def mesai_guncelle(cls, yeni):
        if 1 <= yeni <= 12:
            cls.mesai = yeni
        else:
            print("Geçersiz:", yeni)

    def bilgi(self):
        print(self.ad, self.mesai)

c1 = Calisan("Ali")
c2 = Calisan("Ece")
c1.mesai_guncelle(7)
c1.bilgi()
c2.bilgi()
Calisan.mesai_guncelle(20)
''',
)

kart(
    konu="Sınıf ve Statik Metotlar", baslik="@staticmethod",
    on="`@staticmethod` nedir? Ne zaman classmethod yerine staticmethod kullanılır?",
    arka="""
`@staticmethod` ile işaretlenen metot ne `self` ne `cls` alır. Sınıfla mantıksal olarak ilgili ama nesnenin ya da sınıfın verisine **ihtiyaç duymayan** bir yardımcı fonksiyondur.

Örnekler: birim dönüşümü (`f_yap(c)`), iki nesneyi karşılaştırma (`karsilastir(m1, m2)`).

Sınıf adıyla çağrılır: `Sicaklik.f_yap(25)`. Nesne üzerinden de çağrılabilir.
""",
    kod='''
class Sicaklik:
    birim = "C"

    def __init__(self, c):
        self.c = c

    @staticmethod
    def f_yap(c):
        return c * 9 / 5 + 32

    @classmethod
    def birim_degistir(cls, yeni):
        cls.birim = yeni

    def goster(self):
        if self.birim == "F":
            print(Sicaklik.f_yap(self.c), "F")
        else:
            print(self.c, "C")

s = Sicaklik(25)
s.goster()
Sicaklik.birim_degistir("F")
s.goster()
print(Sicaklik.f_yap(100))
''',
    dikkat="`/` bölmesinin sonucu her zaman float'tır: `77.0`, `212.0`. Çıktı sorularında `.0`'ı unutma.",
)

kart(
    konu="Sınıf ve Statik Metotlar", baslik="Üç metot türünün karşılaştırması",
    on="Normal metot, classmethod ve staticmethod nasıl ayırt edilir?",
    arka="""
| | Normal metot | @classmethod | @staticmethod |
| İlk parametre | `self` (nesne) | `cls` (sınıf) | yok |
| Nesne verisine erişir mi? | Evet | Hayır | Hayır |
| Sınıf verisine erişir mi? | Evet (`self.x` okur) | Evet (`cls.x`) | Sadece sınıf adıyla |
| Tipik kullanım | Nesnenin davranışı | Sayaç, ortak ayar | Yardımcı hesap |

**Boşluk sorusu ipucu:** metodun ilk parametresine bak.
- `self` → dekoratör yok
- `cls` → `@classmethod`
- ikisi de yok (`m1, m2` gibi) → `@staticmethod`
""",
)

# =====================================================================
# 9) HATA YÖNETİMİ
# =====================================================================

kart(
    konu="Hata Yönetimi", baslik="Sık görülen hata türleri",
    on="Python'daki temel hata türleri nelerdir, hangi durumda oluşurlar?",
    arka="""
| Hata | Ne zaman? | Örnek |
| `ValueError` | Tür doğru ama değer uygunsuz | `float("hata")` |
| `TypeError` | Uygunsuz tür ya da yanlış argüman sayısı | `1 + "a"`, self'siz metot |
| `KeyError` | Sözlükte olmayan anahtar | `notlar["tarih"]` |
| `IndexError` | Listede olmayan indeks | `[1, 2][5]` |
| `ZeroDivisionError` | Sıfıra bölme | `7 / 0` |
| `AttributeError` | Nesnede olmayan özellik/metot | `o.stok`, setter'sız property |
| `NameError` | Tanımlanmamış isim | metotta `self.` unutmak |
| `RecursionError` | Fonksiyon kendini durmadan çağırıyor | setter'da `self.notu = ...` |

Yakalanmayan bir hata programı o satırda **durdurur**; sonraki satırlar çalışmaz.
""",
    kod='''
for ifade in ['float("hata")', '1 + "a"', '{"a": 1}["b"]', '[1, 2][5]', '7 / 0']:
    try:
        eval(ifade)
    except Exception as e:
        print(type(e).__name__)
''',
)

kart(
    konu="Hata Yönetimi", baslik="try / except / else / finally",
    on="Dört bloğun her biri ne zaman çalışır?",
    arka="""
- `try` → hata çıkabilecek kod. Hata çıkan satırdan sonrası **atlanır**.
- `except HataTuru` → try içinde **o türde** hata çıkarsa çalışır. Birden fazla except yazılabilir; ilk uyan çalışır.
- `else` → try içinde **hiç hata çıkmazsa** çalışır.
- `finally` → **her durumda** çalışır: hata çıksa da çıkmasa da, `return` veya `continue` olsa bile.

`except ValueError as e:` ile hatanın mesajına `e` üzerinden ulaşılır.
""",
    kod='''
okumalar = ["25.5", "hata", "24.5"]
gecerli = []
for ham in okumalar:
    try:
        deger = float(ham)
    except ValueError as e:
        print("Atlandı:", e)
        continue
    else:
        gecerli.append(deger)
    finally:
        print("okundu:", ham)
print(gecerli, sum(gecerli) / len(gecerli))
''',
    dikkat="`continue` except bloğunda olsa bile `finally` çalışır. Çıktıda \"okundu\" satırı **her** eleman için yazılır.",
)

kart(
    konu="Hata Yönetimi", baslik="finally ve return sırası",
    on="Bu kod ne yazdırır? `finally`, `return`'den önce mi çalışır?",
    on_kod='''
def ortalama(liste):
    try:
        sonuc = sum(liste) / len(liste)
    except ZeroDivisionError:
        print("boş liste")
        return 0
    else:
        print("hesaplandı")
        return round(sonuc, 1)
    finally:
        print("-- bitti")

print(ortalama([70, 85, 90]))
print(ortalama([]))
''',
    arka="""
Evet. Fonksiyon `return` ile çıkmadan hemen önce `finally` bloğu çalışır. Dönen değer ancak **ondan sonra** dışarıdaki `print`'e ulaşır.

Her çağrı için sıra:
1. except veya else içindeki print
2. finally içindeki print
3. Dışarıdaki print (dönen değer)

`return` olmayan bir fonksiyon `None` döndürür ve dıştaki print `None` yazar.
""",
)

kart(
    konu="Hata Yönetimi", baslik="raise ile hata fırlatmak",
    on="`raise` ne işe yarar? Bir setter'da neden `print` yerine `raise` kullanılır?",
    arka="""
`raise HataTuru("mesaj")` bilerek bir hata **fırlatır**. Fonksiyon o satırda **durur**; sonraki satırlar çalışmaz.

Setter'da `print` kullanmak sadece uyarı yazar ve program "her şey yolunda" sanarak devam eder. `raise` ise çağıran kodu durumdan **haberdar eder**. Çağıran taraf `try/except` ile hatayı yakalayıp ne yapacağına karar verir.

Yakalanmazsa program durur.
""",
    kod='''
class Ogrenci:
    def __init__(self, notu):
        self.__notu = notu

    @property
    def notu(self):
        return self.__notu

    @notu.setter
    def notu(self, yeni):
        if not 0 <= yeni <= 100:
            raise ValueError(f"Not 0-100 arası olmalı: {yeni}")
        self.__notu = yeni

o = Ogrenci(85)
for yeni in (95, 120):
    try:
        o.notu = yeni
    except ValueError as e:
        print("Reddedildi:", e)
    else:
        print("Güncellendi:", o.notu)
o.notu = 150
print("buraya gelinmez")
''',
)

kart(
    konu="Hata Yönetimi", baslik="Özel istisna (custom exception)",
    on="Kendi hata türümü nasıl tanımlarım? Neden `Exception`'dan türetmeliyim?",
    arka="""
Kendi hata sınıfını oluşturmak için `Exception`'dan türetmek yeterlidir:

`class SicaklikHatasi(Exception): pass`

- Mesaj, üst sınıf tarafından saklanır: `raise SicaklikHatasi("450 çok yüksek")`.
- `except SicaklikHatasi as e:` ile sadece bu hata türü yakalanır.
- `Exception`'dan (BaseException ailesinden) **türemeyen** bir sınıf ne fırlatılabilir ne de yakalanabilir → `TypeError`.
""",
    kod='''
class SicaklikHatasi(Exception):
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
)

kart(
    konu="Hata Yönetimi", baslik="Yanlış except türü",
    on="Bu kod neden çöker? except bloğu neden hatayı yakalamaz?",
    on_kod='''
def bol(a, b):
    try:
        return a / b
    except ValueError:
        print("Hesaplanamadı")

print(bol(10, 4))
print(bol(7, 0))
print("Bitti")
''',
    arka="""
`except` yalnızca **kendi türündeki** (ve onun alt türlerindeki) hataları yakalar. Sıfıra bölme `ValueError` değil, `ZeroDivisionError` fırlatır. Hata yakalanmaz ve program durur; "Bitti" hiç yazılmaz.

**Düzeltme:** `except ZeroDivisionError:`

Diğer seçenekler:
- `except (ValueError, ZeroDivisionError):` → birden fazla tür
- `except Exception:` → hepsi (genel; dikkatli kullanılmalı)

Birden fazla except varken **özelden genele** sıralanır. Genel `except Exception` en sona yazılır, yoksa özel olanlara hiç sıra gelmez.
""",
)

# =====================================================================
# 10) MODÜLLER
# =====================================================================

kart(
    konu="Modüller", baslik="import yöntemleri",
    on="`import math`, `import math as m`, `from math import sqrt` ve `from math import *` arasındaki fark nedir?",
    arka="""
| Yazım | Kullanım | Not |
| `import math` | `math.sqrt(16)` | Modül adıyla erişilir |
| `import math as m` | `m.sqrt(16)` | Modüle takma ad (alias) verilir |
| `from math import sqrt` | `sqrt(16)` | Sadece o isim alınır, önek gerekmez |
| `from math import sqrt as kok` | `kok(16)` | İsme takma ad verilir |
| `from math import *` | `sqrt(16)`, `pi` | Hepsi gelir; isim çakışması riski yüzünden **önerilmez** |
""",
    kod='''
import math
import math as m
from math import sqrt as kok, pi

print(math.sqrt(16), m.sqrt(16), kok(16))
print(round(pi, 4), m.pi == math.pi)
print(round(3000 * 2 * m.pi / 60, 2))
''',
    dikkat="`math.sqrt` her zaman float döndürür: `kok(25)` → `5.0`. `pi` bir sabittir, parantezle çağrılmaz.",
)

kart(
    konu="Modüller", baslik="Kendi modülünü yazmak",
    on="Kendi yazdığım bir `.py` dosyasındaki fonksiyonları başka bir dosyada nasıl kullanırım?",
    arka="""
Her `.py` dosyası bir **modüldür**. Aynı klasördeki `birimler.py` dosyası, başka bir dosyada dosya adıyla (uzantısız) içe aktarılır.

- `import birimler as br` → `br.celsius_to_kelvin(25)`
- `from birimler import celsius_to_kelvin as ck` → `ck(25)`
- Modüldeki değişkenler de kullanılabilir: `br.yercekimi`

Bir sınıf da aynı şekilde içe aktarılır: `from motor import Motor`.
""",
    kod='''
# birimler.py
import math

yercekimi = 9.81

def celsius_to_kelvin(c):
    return c + 273.15

def rpm_to_rad_s(devir):
    return devir * 2 * math.pi / 60

# calistir.py
import birimler as br
from birimler import celsius_to_kelvin as ck

print(br.celsius_to_kelvin(25))
print(ck(25), br.yercekimi)
''',
    calistirma=False,
)

kart(
    konu="Modüller", baslik="Standart kütüphaneden sık kullanılanlar",
    on="`math`, `random`, `datetime`, `json` ve `csv` modülleri ne işe yarar?",
    arka="""
- `math` → matematik: `sqrt`, `pi`, `floor`, `ceil`
- `random` → rastgele sayı: `random.randint(1, 6)`, `random.uniform(60, 90)`, `random.choice(liste)`. `random.seed(42)` aynı "rastgele" diziyi her seferinde tekrar üretir.
- `datetime` → tarih ve saat: `datetime.strptime("23:15", "%H:%M")`
- `json` → sözlük/liste verisini JSON metnine çevirme ve geri okuma
- `csv` → virgülle ayrılmış veri dosyalarını okuma/yazma
""",
    kod='''
import random
from datetime import datetime

random.seed(42)
a = random.randint(1, 100)
random.seed(42)
b = random.randint(1, 100)
print(a == b)
saat = datetime.strptime("23:15", "%H:%M").time()
print(saat > datetime.strptime("18:00", "%H:%M").time())
''',
)
