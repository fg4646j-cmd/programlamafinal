// Bu dosya araclar/derle.py tarafından üretilir. Elle düzenlemeyin.
window.KARTLAR = [
 {
  "id": 1,
  "konu": "Sınıf ve Nesne",
  "baslik": "OOP'nin 4 temel prensibi",
  "on": "Nesne yönelimli programlamanın 4 temel prensibi nedir? Her biri ne işe yarar?",
  "arka": "OOP, gerçek dünyadaki nesneleri (araba, öğrenci, banka hesabı) yazılıma aktarma fikrine dayanır. Veri ve o veriyi işleyen kod aynı yapıda, **sınıfta**, toplanır.\n\n| Prensip | Kısaca | Python'da |\n| Kapsülleme | Veriyi korumak, dışarıya sadece gerekeni göstermek | `_korumali`, `__gizli`, getter/setter, `@property` |\n| Kalıtım | Bir sınıfın başka bir sınıftan özellik ve metot alması | `class Alt(Ust):`, `super()` |\n| Çok biçimlilik | Aynı metodun farklı sınıflarda farklı çalışması | override, duck typing |\n| Soyutlama | Karmaşık işi basit bir arayüzle sunmak | `ABC`, `@abstractmethod` |\n\nBu dört kavram sınavdaki neredeyse bütün soruların temelidir. Her soruda \"burada hangisi kullanılıyor?\" diye düşünmek çözümü kolaylaştırır."
 },
 {
  "id": 2,
  "konu": "Sınıf ve Nesne",
  "baslik": "Sınıf, nesne, özellik, metot",
  "on": "Sınıf (class), nesne (object), özellik (attribute) ve metot arasındaki fark nedir?",
  "arka": "- **Sınıf**: kalıp, plan. Örneğin `Araba` sınıfı arabaların nasıl olacağını tarif eder.\n- **Nesne**: kalıptan üretilmiş somut ürün. `a1 = Araba(...)` bir nesnedir. Bir sınıftan istediğin kadar nesne üretebilirsin.\n- **Özellik (attribute)**: nesnenin verisi: `a1.marka`, `a1.hiz`.\n- **Metot**: sınıfın içinde tanımlanmış fonksiyon. Nesnenin davranışıdır: `a1.bilgi()`.\n\nHer nesnenin kendi özellikleri vardır. Birini değiştirmek diğerini etkilemez.",
  "kod": "class Araba:\n    def __init__(self, marka, hiz):\n        self.marka = marka\n        self.hiz = hiz\n\n    def bilgi(self):\n        print(f\"{self.marka}: {self.hiz} km/s\")\n\na1 = Araba(\"Mercedes\", 110)\na2 = Araba(\"Honda\", 140)\na1.hiz = 150\na1.bilgi()\na2.bilgi()\nprint(type(a1).__name__)",
  "kod_cikti": "Mercedes: 150 km/s\nHonda: 140 km/s\nAraba",
  "dikkat": "Fonksiyon sınıfın içindeyse metot olur ve ilk parametresi `self` olmalıdır."
 },
 {
  "id": 3,
  "konu": "Sınıf ve Nesne",
  "baslik": "__init__ (yapıcı metot)",
  "on": "`__init__` metodu ne zaman çalışır, ne döndürür, ne işe yarar?",
  "arka": "`__init__`, nesne oluşturulurken **kendiliğinden** çağrılan özel metottur (constructor / yapıcı).\n\n- `Kitap(\"Simyacı\", 184)` yazınca Python önce boş bir nesne oluşturur, sonra `__init__(nesne, \"Simyacı\", 184)` çağırır.\n- Görevi, nesnenin başlangıç özelliklerini `self.ozellik = deger` biçiminde ayarlamaktır.\n- Hiçbir şey döndürmez (her zaman `None`). İçine `return deger` yazmak hata verir.\n- Parametrelere varsayılan değer verilebilir: `def __init__(self, ad, adet=1)`.",
  "kod": "class Kitap:\n    def __init__(self, ad, sayfa=100):\n        print(\"__init__ çalıştı:\", ad)\n        self.ad = ad\n        self.sayfa = sayfa\n\nk1 = Kitap(\"Simyacı\", 184)\nk2 = Kitap(\"Deneme\")\nprint(k1.sayfa, k2.sayfa)",
  "kod_cikti": "__init__ çalıştı: Simyacı\n__init__ çalıştı: Deneme\n184 100",
  "dikkat": "Adın iki yanında **çift** alt çizgi vardır: `__init__`. `_init_` ya da `init` yazarsan Python onu yapıcı olarak tanımaz; argüman verdiğinde `TypeError` alırsın."
 },
 {
  "id": 4,
  "konu": "Sınıf ve Nesne",
  "baslik": "self nedir?",
  "on": "Bu kod neden hata verir? `self` tam olarak nedir?",
  "arka": "`self`, metodu çağıran **nesnenin kendisidir**. `o.tanit()` yazdığında Python bunu arka planda `Ogrenci.tanit(o)` olarak çalıştırır; yani nesneyi ilk argüman olarak **kendisi** gönderir.\n\n- Metot tanımında `self` yoksa, metot 0 parametre bekler ama 1 argüman gelir → `TypeError`.\n- `self` elle gönderilmez: `o.tanit(o)` yazılmaz.\n- Metodun içinde nesnenin özelliklerine `self.ad` ile ulaşılır. Sadece `ad` yazarsan Python yerel bir değişken arar → `NameError`.\n\n`self` bir anahtar kelime değil, bir gelenektir. Ama sınavda ve gerçek kodda her zaman `self` yazılır.",
  "on_kod": "class Ogrenci:\n    def tanit():\n        print(\"Ben bir öğrenciyim\")\n\no = Ogrenci()\nprint(\"Başladı\")\no.tanit()",
  "cevap": "Başladı\nTypeError",
  "kod": "class Ogrenci:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def tanit(self):\n        print(\"Ben\", self.ad)\n\no = Ogrenci(\"Elif\")\no.tanit()\nOgrenci.tanit(o)",
  "kod_cikti": "Ben Elif\nBen Elif",
  "dikkat": "Hata sorularında ilk bakılacak yer: metot tanımında `self` var mı, metot içinde özelliklere `self.` ile mi erişiliyor?"
 },
 {
  "id": 5,
  "konu": "Sınıf ve Nesne",
  "baslik": "Nesne özelliği ve yerel değişken",
  "on": "`__init__` içinde `self.renk = renk` ile `uzunluk = 10` arasındaki fark nedir?",
  "arka": "- `self.renk = renk` → nesneye bağlı bir **özellik** oluşturur. Nesne yaşadıkça durur; dışarıdan `klm.renk` ile okunur.\n- `uzunluk = 10` → sadece `__init__` çalışırken var olan **yerel değişken**dir. Metot bitince yok olur. `klm.uzunluk` → `AttributeError`.\n\nNesnenin bütün özelliklerini `nesne.__dict__` ile sözlük olarak görebilirsin.",
  "kod": "class Kalem:\n    def __init__(self, renk):\n        self.renk = renk\n        uzunluk = 10\n\nk = Kalem(\"kırmızı\")\nprint(k.renk)\nprint(k.__dict__)\nprint(k.uzunluk)",
  "kod_cikti": "kırmızı\n{'renk': 'kırmızı'}\nAttributeError",
  "dikkat": "Python'da atama, özellik yoksa onu **oluşturur**. `k.boy = 5` yazmak hata vermez, nesneye yeni bir özellik ekler. Hata sorularındaki \"yanlış isimle atama\" tuzaklarının sebebi budur."
 },
 {
  "id": 6,
  "konu": "Sınıf ve Nesne",
  "baslik": "return mü, print mi?",
  "on": "Bu kod ne yazdırır? Neden ikinci satırda `None` çıkıyor?",
  "arka": "- `return` değeri **geri verir**. Çağıran onu bir değişkene atayabilir ya da yazdırabilir. `print(h.topla())` → 12.\n- `print` değeri **ekrana yazar** ama geri bir şey vermez. Fonksiyonun dönüş değeri `None` olur.\n- `print(h.yazdir())`: önce metodun içindeki print 12 yazar, sonra dıştaki print metodun döndürdüğü `None`'u yazar.\n\nÇıktı sorularında \"metot print mi ediyor, return mü ediyor?\" sorusunu mutlaka sor.",
  "on_kod": "class HesapMakinesi:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def topla(self):\n        return self.a + self.b\n\n    def yazdir(self):\n        print(self.a + self.b)\n\nh = HesapMakinesi(5, 7)\nprint(h.topla())\nprint(h.yazdir())",
  "cevap": "12\n12\nNone",
  "dikkat": "`__str__`, getter ve property metotları **return** etmelidir. İçlerinde print kullanmak sınavın klasik hatalarından biridir."
 },
 {
  "id": 7,
  "konu": "Sınıf ve Nesne",
  "baslik": "Nesneler referansla taşınır",
  "on": "Bir nesneyi listeye eklemek ya da başka bir değişkene atamak onu kopyalar mı?",
  "arka": "Hayır. Python nesneleri **kopyalamaz**, aynı nesneye yeni bir **referans** (etiket) oluşturur.\n\n- `b = a` → `a` ile `b` aynı nesnedir. `b.fiyat = 30` dersen `a.fiyat` da 30 olur.\n- Listeye eklenen nesne listenin içinde de aynı nesnedir. Nesne dışarıdan değişirse liste de bunu görür.\n- Aynı nesne iki ayrı listede durabilir (aggregation'daki \"aynı çalışan iki departmanda\" örneği).",
  "kod": "class Urun:\n    def __init__(self, ad, fiyat):\n        self.ad = ad\n        self.fiyat = fiyat\n\nelma = Urun(\"Elma\", 25)\nsepet = [elma, elma]\ndiger = elma\ndiger.fiyat = 30\nprint(sum(u.fiyat for u in sepet))\nprint(sepet[0] is elma, diger is elma)",
  "kod_cikti": "60\nTrue True",
  "dikkat": "Çıktı sorularında bir nesne sonradan değiştiriliyorsa, o nesneyi tutan **her yer** değişmiş olur."
 },
 {
  "id": 8,
  "konu": "Kapsülleme",
  "baslik": "Kapsülleme nedir?",
  "on": "Kapsülleme (encapsulation) nedir ve neden kullanılır?",
  "arka": "Kapsülleme, bir nesnenin verilerini dış dünyadan korumak ve onlara yalnızca **belirli metotlarla** erişilmesine izin vermektir.\n\n**Amaç:** verilerin yanlışlıkla veya kasıtlı olarak bozulmasını engellemek. Örneğin bir banka hesabının bakiyesi negatif yapılamamalı, bir notu 150 olamamalı.\n\nPython'da kapsülleme 3 araçla yapılır:\n- İsimlendirme: `_korumali` ve `__gizli`\n- Getter/setter metotları: `get_bakiye()`, `set_bakiye()`\n- `@property` ve `@x.setter`\n\nPython'da gerçek bir kilit yoktur. Kapsülleme bir **anlaşma** ve isim değiştirme (name mangling) ile sağlanır.",
  "kod": "class BankaHesabi:\n    def __init__(self, bakiye):\n        self.__bakiye = bakiye\n\n    def para_yatir(self, miktar):\n        if miktar > 0:\n            self.__bakiye += miktar\n        else:\n            print(\"Geçersiz miktar\")\n\n    def bakiye_goster(self):\n        print(\"Güncel bakiye:\", self.__bakiye)\n\nh = BankaHesabi(100)\nh.para_yatir(50)\nh.para_yatir(-20)\nh.bakiye_goster()",
  "kod_cikti": "Geçersiz miktar\nGüncel bakiye: 150"
 },
 {
  "id": 9,
  "konu": "Kapsülleme",
  "baslik": "public, _protected, __private",
  "on": "`ad`, `_maas` ve `__bakiye` isimlendirmeleri arasındaki fark nedir?",
  "arka": "| Yazım | Tür | Anlamı |\n| `self.ad` | public (açık) | Her yerden okunur ve değiştirilir. |\n| `self._maas` | protected (korumalı) | \"Dışarıdan dokunma\" anlaşması. Sınıf ve **alt sınıflar** kullanır. Python engellemez. |\n| `self.__bakiye` | private (gizli) | Python adını `_Sinif__bakiye` olarak değiştirir. Dışarıdan `nesne.__bakiye` ile okunamaz. |\n\nKorumalı özellik alt sınıfta aynı isimle (`self._maas`) kullanılabilir. Gizli özellikte bu çalışmaz, çünkü adı üst sınıfın adına göre değişmiştir.",
  "kod": "class Calisan:\n    def __init__(self, ad, maas):\n        self.ad = ad\n        self._maas = maas\n        self.__tc = \"123\"\n\nclass Yonetici(Calisan):\n    def goster(self):\n        print(self.ad, self._maas)\n        print(self.__tc)\n\nYonetici(\"Ahmet\", 15000).goster()",
  "kod_cikti": "Ahmet 15000\nAttributeError",
  "dikkat": "Alt sınıfta `self.__tc` yazınca Python bunu `_Yonetici__tc` diye arar, ama özellik `_Calisan__tc` adıyla saklanmıştır → `AttributeError`. Alt sınıfın kullanacağı veri `_tek` alt çizgiyle tanımlanmalı."
 },
 {
  "id": 10,
  "konu": "Kapsülleme",
  "baslik": "Name mangling (isim değiştirme)",
  "on": "Bu kodun çıktısı ne olur? `h.__bakiye = 9999` gerçek bakiyeyi değiştirir mi?",
  "arka": "Sınıfın **içinde** `__bakiye` yazılan her yer Python tarafından otomatik olarak `_Hesap__bakiye` yapılır. Buna **name mangling** denir.\n\n- Sınıfın **dışında** bu dönüşüm yapılmaz. `h.__bakiye = 9999` gerçek bakiyeye dokunmaz, `__bakiye` adında yeni ve ayrı bir özellik oluşturur.\n- Gerçek bakiyeye dışarıdan ulaşmak mümkündür ama önerilmez: `h._Hesap__bakiye`.\n- `__dict__` iki ayrı anahtar gösterir: `_Hesap__bakiye` ve `__bakiye`.",
  "on_kod": "class Hesap:\n    def __init__(self, bakiye):\n        self.__bakiye = bakiye\n\n    def bakiye(self):\n        return self.__bakiye\n\nh = Hesap(150)\nh.__bakiye = 9999\nprint(h.bakiye())\nprint(h.__bakiye)\nprint(h._Hesap__bakiye)\nprint(h.__dict__)",
  "cevap": "150\n9999\n150\n{'_Hesap__bakiye': 150, '__bakiye': 9999}",
  "dikkat": "Atama yapılmadan doğrudan `print(h.__bakiye)` yazılsaydı `AttributeError` alınırdı. Tuzak, önceki satırda dışarıdan yapılan atamadır."
 },
 {
  "id": 11,
  "konu": "Kapsülleme",
  "baslik": "Getter ve setter metotları",
  "on": "Getter ve setter metotları nedir? Setter içinde neden bir `if` olur?",
  "arka": "- **Getter**: gizli özelliğin değerini **döndürür**: `def get_not(self): return self.__notu`\n- **Setter**: gizli özelliğe yeni değer **atar**, ama önce değeri **doğrular**: `def set_not(self, yeni): if 0 <= yeni <= 100: self.__notu = yeni`\n\nKapsüllemenin bütün amacı setter'daki bu kontroldür. Geçersiz değer gelirse özellik **değişmeden kalır** (ya da bir mesaj yazılır).",
  "kod": "class Lamba:\n    def __init__(self):\n        self.__parlaklik = 40\n\n    def get_parlaklik(self):\n        return self.__parlaklik\n\n    def set_parlaklik(self, deger):\n        if 0 <= deger <= 100:\n            self.__parlaklik = deger\n        else:\n            print(\"Geçersiz:\", deger)\n\nl = Lamba()\nl.set_parlaklik(130)\nprint(l.get_parlaklik())\nl.set_parlaklik(75)\nprint(l.get_parlaklik())",
  "kod_cikti": "Geçersiz: 130\n40\n75",
  "dikkat": "Boşluk sorularının klasikleri: getter'a `return self.__parlaklik`, setter'da atamaya parametrenin kendisi (`deger`) gelir. Sabit bir sayı ya da `self.parlaklik` (alt çizgisiz) yazmak yanlıştır."
 },
 {
  "id": 12,
  "konu": "Kapsülleme",
  "baslik": "@property ve @x.setter",
  "on": "`@property` ve `@sicaklik.setter` ne işe yarar? Getter/setter metotlarından farkı ne?",
  "arka": "`@property`, bir metodu **özellik gibi** kullanmayı sağlar. Parantez yazılmaz.\n\n- `@property` ile işaretlenen metot **okuma**da çalışır: `print(t.sicaklik)`\n- `@sicaklik.setter` ile işaretlenen metot **atama**da çalışır: `t.sicaklik = 26`\n- İki metodun adı **aynı** olmak zorundadır (property'nin adı).\n- Veri, property ile aynı isimde değil, ayrı bir özellikte saklanır: `self.__sicaklik` veya `self._sicaklik`.\n\nKullanan kişi sıradan bir özellik kullanıyormuş gibi yazar, ama arka planda doğrulama yapılır.",
  "kod": "class Termostat:\n    def __init__(self):\n        self.__sicaklik = 22\n\n    @property\n    def sicaklik(self):\n        return self.__sicaklik\n\n    @sicaklik.setter\n    def sicaklik(self, yeni_deger):\n        if 10 <= yeni_deger <= 30:\n            self.__sicaklik = yeni_deger\n        else:\n            print(\"Geçersiz sıcaklık:\", yeni_deger)\n\nt = Termostat()\nt.sicaklik = 26\nt.sicaklik = 35\nprint(t.sicaklik)",
  "kod_cikti": "Geçersiz sıcaklık: 35\n26",
  "dikkat": "Setter dekoratörü `@sicaklik.setter` biçimindedir: önce property'nin adı, sonra `.setter`. `@yeni_deger.setter` veya `@property.setter` yanlıştır."
 },
 {
  "id": 13,
  "konu": "Kapsülleme",
  "baslik": "Setter'da sonsuz döngü (RecursionError)",
  "on": "Bu kod neden `RecursionError` verir? Nasıl düzeltilir?",
  "arka": "`notu` bir property'dir. Ona yapılan **her atama** setter'ı çağırır. Setter'ın içinde yine `self.notu = deger` yazıldığı için setter kendini çağırır, o da kendini çağırır... Python bir sınırdan sonra `RecursionError` ile durur.\n\n**Çözüm:** veriyi property'nin adıyla değil, saklandığı özellikle yaz: `self._notu = deger`.\n\nAynı kural getter için de geçerlidir: getter içinde `return self.notu` yazmak da sonsuz döngüdür.",
  "on_kod": "class Ogrenci:\n    def __init__(self, notu):\n        self._notu = notu\n\n    @property\n    def notu(self):\n        return self._notu\n\n    @notu.setter\n    def notu(self, deger):\n        self.notu = deger\n\no = Ogrenci(70)\nprint(o.notu)\no.notu = 90",
  "cevap": "70\nRecursionError",
  "dikkat": "Property içinde kullanılan isim **alt çizgilidir** (`self._notu` / `self.__notu`), property'nin kendisi alt çizgisizdir (`notu`)."
 },
 {
  "id": 14,
  "konu": "Kapsülleme",
  "baslik": "Salt okunur property",
  "on": "Setter'ı tanımlanmamış bir property'ye atama yapılırsa ne olur?",
  "arka": "Sadece `@property` tanımlanıp `@x.setter` tanımlanmazsa, özellik **salt okunur** (read-only) olur. Okunabilir ama değiştirilemez.\n\nAtama yapılmaya çalışılırsa Python `AttributeError` verir. Marka, TC numarası veya seri numarası gibi değişmemesi gereken veriler için kullanılır.",
  "kod": "class Hoparlor:\n    def __init__(self, marka):\n        self.__marka = marka\n\n    @property\n    def marka(self):\n        return self.__marka\n\nh = Hoparlor(\"Tını\")\nprint(h.marka)\nh.marka = \"Başka\"\nprint(\"buraya gelinmez\")",
  "kod_cikti": "Tını\nAttributeError",
  "dikkat": "Hata veren satırdan sonraki satırlar çalışmaz. Çıktı sorusunda son satıra hatanın türünü (`AttributeError`) yaz ve orada dur."
 },
 {
  "id": 15,
  "konu": "Kapsülleme",
  "baslik": "Sık hata: yanlış isme atama",
  "on": "Bu setter neden çalışmıyor gibi görünür? Program neden hata vermez?",
  "arka": "Setter `self.__stok` yerine `self.stok` yazıyor. Python'da olmayan bir özelliğe atama yapılınca o özellik **oluşturulur**, bu yüzden hata çıkmaz.\n\nSonuçta nesnede iki ayrı özellik olur: gizli `_Otomat__stok = 8` ve yeni `stok = 3`. Getter gizli olanı okuduğu için hâlâ 8 döner.\n\n**Düzeltme:** `self.__stok = deger`.\n\nBenzer tuzaklar:\n- `self._stok` (tek alt çizgi) → yine farklı bir özellik\n- `__stok = deger` (self yok) → sadece yerel değişken",
  "on_kod": "class Otomat:\n    def __init__(self):\n        self.__stok = 8\n\n    def get_stok(self):\n        return self.__stok\n\n    def set_stok(self, deger):\n        if deger >= 0:\n            self.stok = deger\n\no = Otomat()\no.set_stok(3)\nprint(o.get_stok())\nprint(o.__dict__)",
  "cevap": "8\n{'_Otomat__stok': 8, 'stok': 3}",
  "dikkat": "Hata bulma sorularında atama satırındaki ismi `__init__`'teki isimle **harf harf** karşılaştır."
 },
 {
  "id": 16,
  "konu": "Nesne İlişkileri",
  "baslik": "Association (birliktelik)",
  "on": "Association nedir? Tek yönlü ve çift yönlü association nasıl kurulur?",
  "arka": "**Association**, iki nesnenin birbirini **kullandığı** ama birbirine **sahip olmadığı** ilişkidir. Yaşam döngüleri bağımsızdır.\n\n- **Tek yönlü**: Kurye, navigasyon uygulamasını kullanır; uygulama kuryeyi bilmez. Nesne genellikle metoda **parametre** olarak gelir.\n- **Çift yönlü**: Müzik çalar listeyi tanır, liste de çaları tanır. Bağ kurulurken iki tarafa da referans yazılır: `self.liste = liste` ve `liste.calar = self`.",
  "kod": "class Navigasyon:\n    def rota(self, a, b):\n        return a + \" -> \" + b\n\nclass Kurye:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def teslimat(self, a, b, nav):\n        print(self.ad, \"rotayı aldı:\", nav.rota(a, b))\n\nclass Liste:\n    def __init__(self, ad):\n        self.ad = ad\n        self.calar = None\n\nclass Calar:\n    def __init__(self, ad):\n        self.ad = ad\n        self.liste = None\n\n    def bagla(self, liste):\n        self.liste = liste\n        liste.calar = self\n\nKurye(\"Ayşe\").teslimat(\"Depo\", \"Müşteri\", Navigasyon())\nc = Calar(\"Cep\")\nl = Liste(\"Sabah\")\nc.bagla(l)\nprint(l.calar.ad, c.liste.ad, l.calar.liste.ad)",
  "kod_cikti": "Ayşe rotayı aldı: Depo -> Müşteri\nCep Sabah Sabah"
 },
 {
  "id": 17,
  "konu": "Nesne İlişkileri",
  "baslik": "Aggregation (toplama)",
  "on": "Aggregation nedir? Composition'dan en önemli farkı nedir?",
  "arka": "**Aggregation**, bir **parça–bütün** ilişkisidir; ama **parça, bütün olmadan da yaşayabilir**.\n\nÖrnekler: Departman–Çalışan, Kitaplık–Kitap, Restoran–Çalışan.\n\n- Parça **dışarıda** oluşturulur ve bütüne **eklenir** (genellikle bir `ekle()` metoduyla).\n- Aynı parça birden fazla bütüne ait olabilir.\n- Bütün silinince parça yaşamaya devam eder.",
  "kod": "class Calisan:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass Departman:\n    def __init__(self, ad):\n        self.ad = ad\n        self.calisanlar = []\n\n    def ekle(self, c):\n        self.calisanlar.append(c)\n\nali = Calisan(\"Ali\")\narge = Departman(\"AR-GE\")\nsatis = Departman(\"Satış\")\narge.ekle(ali)\nsatis.ekle(ali)\nali.ad = \"Ali Can\"\nprint(arge.calisanlar[0].ad, satis.calisanlar[0].ad)\ndel arge\nprint(ali.ad)",
  "kod_cikti": "Ali Can Ali Can\nAli Can",
  "dikkat": "Aynı nesne iki bütünde de durduğu için, nesne değişince her iki bütün de değişikliği görür."
 },
 {
  "id": 18,
  "konu": "Nesne İlişkileri",
  "baslik": "Composition (bileşim)",
  "on": "Composition nedir? Kodda nasıl anlaşılır?",
  "arka": "**Composition** da bir parça–bütün ilişkisidir; ama **parça, bütün olmadan yaşayamaz**. Parçanın yaşam döngüsü bütüne bağlıdır.\n\nÖrnekler: Araba–Motor, Ev–Oda, Bilgisayar–CPU, Sipariş–SiparişKalemi.\n\nKodda tanıma işareti: bütün, parçayı **kendi `__init__`'inde kendisi üretir**:\n`self.motor = Motor(hacim)` veya `self.odalar = [Oda(ad, mk) for ad, mk in bilgiler]`\n\nParça dışarıdan verilmez, bütün onu **sahiplenir**.",
  "kod": "class Motor:\n    def __init__(self, hacim):\n        self.hacim = hacim\n\n    def calistir(self):\n        print(f\"{self.hacim}L motor çalıştı\")\n\nclass Araba:\n    def __init__(self, marka, hacim):\n        self.marka = marka\n        self.motor = Motor(hacim)\n\n    def sur(self):\n        self.motor.calistir()\n        print(self.marka, \"yola çıktı\")\n\na = Araba(\"Doğan\", 1.6)\na.sur()\nprint(a.motor.hacim * 1000)",
  "kod_cikti": "1.6L motor çalıştı\nDoğan yola çıktı\n1600.0",
  "dikkat": "1.6 bir float olduğu için `1.6 * 1000` sonucu `1600.0` olur, `1600` değil."
 },
 {
  "id": 19,
  "konu": "Nesne İlişkileri",
  "baslik": "Üç ilişkinin karşılaştırması",
  "on": "Association, aggregation ve composition'ı nasıl ayırt ederim?",
  "arka": "| | Association | Aggregation | Composition |\n| İlişki | \"kullanır\" | \"sahiptir\" (zayıf) | \"parçasıdır\" (güçlü) |\n| Parça nerede oluşur? | Dışarıda, parametreyle gelir | Dışarıda, sonra eklenir | Bütünün `__init__`'inde |\n| Bütün silinince parça | Yaşar | Yaşar | Onunla birlikte yok olur |\n| Örnek | Kurye–Navigasyon | Departman–Çalışan | Araba–Motor |\n\nKendine şu soruyu sor: \"Parça, bütün olmadan anlamlı mı?\"\n- Çalışan departmansız da çalışan → **aggregation**\n- Motor (bu arabanın motoru) arabasız anlamsız → **composition**\n- Sadece bir metot içinde kullanılıyor → **association**"
 },
 {
  "id": 20,
  "konu": "Nesne İlişkileri",
  "baslik": "Dependency injection (bağımlılık verme)",
  "on": "Bir sınıfın ihtiyaç duyduğu başka bir nesneyi dışarıdan almasına ne denir? Ne kazandırır?",
  "arka": "**Dependency injection**: bir sınıf ihtiyaç duyduğu nesneyi kendi içinde üretmez, onu **dışarıdan** alır.\n\n- **Yapıcı parametresiyle**: `Fatura(musteri, kalemler)`. Fatura müşteriyi saklar.\n- **Metot parametresiyle**: `rapor_uret(fatura, servis)`. Servis sadece o anda kullanılır.\n\n**Kazancı:** sınıflar birbirine sıkı bağlanmaz, parçalar kolayca değiştirilir ve test edilir. Global değişken kullanmaya gerek kalmaz.",
  "kod": "class Musteri:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass Fatura:\n    def __init__(self, musteri, kalemler):\n        self.musteri = musteri\n        self.kalemler = kalemler\n\n    def toplam(self):\n        return sum(fiyat for ad, fiyat in self.kalemler)\n\nclass RaporServisi:\n    def yaz(self, fatura):\n        return f\"{fatura.musteri.ad}: {fatura.toplam()} TL\"\n\ndef rapor_uret(fatura, servis):\n    print(servis.yaz(fatura))\n\nf = Fatura(Musteri(\"Ekin\"), [(\"Danışmanlık\", 5000), (\"Lisans\", 12000)])\nrapor_uret(f, RaporServisi())",
  "kod_cikti": "Ekin: 17000 TL"
 },
 {
  "id": 21,
  "konu": "Kalıtım",
  "baslik": "Kalıtım (inheritance) ve is-a ilişkisi",
  "on": "Kalıtım nedir? `class Kedi(Canli):` satırı ne anlama gelir?",
  "arka": "Kalıtım, bir sınıfın başka bir sınıfın özelliklerini ve metotlarını **miras almasıdır**. Ortak kod bir kez üst sınıfa yazılır, alt sınıflar onu tekrar yazmadan kullanır.\n\n- `class Kedi(Canli):` → Kedi **alt sınıf** (child), Canli **üst sınıf** (parent).\n- \"Kedi **bir** Canlıdır\" cümlesi doğruysa kalıtım uygundur (**is-a** ilişkisi).\n- Alt sınıf kendi `__init__`'ini yazmazsa üst sınıfınkini kullanır.\n- `pass` ile boş bırakılan alt sınıf, üst sınıfın her şeyini aynen kullanır.",
  "kod": "class Canli:\n    def __init__(self, isim):\n        self.isim = isim\n\n    def ye(self):\n        print(self.isim, \"yemek yiyor\")\n\nclass Kedi(Canli):\n    def konus(self):\n        print(self.isim + \": miyav\")\n\nclass Fare(Canli):\n    pass\n\nk = Kedi(\"Tekir\")\nk.ye()\nk.konus()\nFare(\"Minik\").ye()",
  "kod_cikti": "Tekir yemek yiyor\nTekir: miyav\nMinik yemek yiyor"
 },
 {
  "id": 22,
  "konu": "Kalıtım",
  "baslik": "super().__init__()",
  "on": "Alt sınıf kendi `__init__`'ini yazınca üst sınıfın yapıcısı nasıl çağrılır?",
  "arka": "Alt sınıf `__init__` yazarsa, üst sınıfın `__init__`'i **artık kendiliğinden çalışmaz**. Ortak özelliklerin ayarlanması için onu açıkça çağırmak gerekir:\n\n`super().__init__(ortak, parametreler)`\n\n- `super()` bir fonksiyondur, parantezi unutma.\n- `super()` self'i kendisi gönderir: `super().__init__(self, renk)` **yanlıştır**.\n- Ardından alt sınıfa özel özellikler eklenir: `self.batarya = batarya`.",
  "kod": "class Arac:\n    def __init__(self, marka, max_hiz):\n        self.marka = marka\n        self.max_hiz = max_hiz\n\n    def tanit(self):\n        print(f\"{self.marka}, azami hız {self.max_hiz}\")\n\nclass ElektrikliArac(Arac):\n    def __init__(self, marka, max_hiz, batarya):\n        super().__init__(marka, max_hiz)\n        self.batarya = batarya\n\n    def menzil(self):\n        return round(self.batarya / 0.18)\n\ne = ElektrikliArac(\"Togg\", 180, 88.5)\ne.tanit()\nprint(\"Menzil:\", e.menzil())",
  "kod_cikti": "Togg, azami hız 180\nMenzil: 492",
  "dikkat": "`super().__init__` çağrılmazsa üst sınıfın özellikleri hiç oluşmaz ve onları kullanan ilk satırda `AttributeError` alınır."
 },
 {
  "id": 23,
  "konu": "Kalıtım",
  "baslik": "super() mı, Ust.__init__(self) mi?",
  "on": "`super().__init__(renk)` ile `Sekil.__init__(self, renk)` arasındaki fark nedir? `Sekil.__init__(renk)` neden hata verir?",
  "arka": "İki doğru yol vardır:\n\n| Yazım | self'i kim verir? |\n| `super().__init__(renk)` | Python kendisi verir |\n| `Sekil.__init__(self, renk)` | Sen elle vermelisin |\n\n`Sekil.__init__(renk)` yazılırsa `\"Kırmızı\"` stringi self yerine geçer ve `renk` parametresi boş kalır → `TypeError` (eksik argüman).\n\n`super()` çoklu kalıtımda MRO sırasına uyduğu için genellikle tercih edilir.",
  "kod": "class Sekil:\n    def __init__(self, renk):\n        self.renk = renk\n\nclass Daire(Sekil):\n    def __init__(self, renk, r):\n        Sekil.__init__(self, renk)\n        self.r = r\n\nclass Kare(Sekil):\n    def __init__(self, renk, a):\n        super().__init__(renk)\n        self.a = a\n\nprint(Daire(\"Kırmızı\", 5).renk, Kare(\"Mavi\", 4).renk)",
  "kod_cikti": "Kırmızı Mavi"
 },
 {
  "id": 24,
  "konu": "Kalıtım",
  "baslik": "Metot ezme (override)",
  "on": "Override nedir? Alt sınıf bir metodu ezdiğinde hangi metot çalışır?",
  "arka": "**Override**: alt sınıfın, üst sınıftaki bir metodu **aynı isimle** yeniden tanımlamasıdır.\n\n- Nesne hangi sınıftansa, önce **o sınıfın** metoduna bakılır.\n- Alt sınıf metodu tanımlamadıysa üst sınıftakine geçilir.\n- Override ederken üst sınıfın davranışını da çalıştırmak istersen `super().metot()` çağırılır (genişletme).",
  "kod": "class Kapi:\n    def __init__(self, konum):\n        self.konum = konum\n\n    def ac(self):\n        print(self.konum + \": elle açıldı\")\n\nclass OtomatikKapi(Kapi):\n    def ac(self):\n        print(self.konum + \": sensör algıladı\")\n        super().ac()\n\nclass GarajKapisi(Kapi):\n    pass\n\nfor k in [Kapi(\"Ofis\"), OtomatikKapi(\"Giriş\"), GarajKapisi(\"Garaj\")]:\n    k.ac()",
  "kod_cikti": "Ofis: elle açıldı\nGiriş: sensör algıladı\nGiriş: elle açıldı\nGaraj: elle açıldı",
  "dikkat": "`super().ac()` içeren override **iki satır** yazar: önce kendi satırını, sonra üst sınıfın satırını. Çıktı sorularında bu satırı atlamak çok yaygın bir hatadır."
 },
 {
  "id": 25,
  "konu": "Kalıtım",
  "baslik": "isinstance() ve type()",
  "on": "Bu kod ne yazdırır? `isinstance` ile `type(...) is` farkı nedir?",
  "arka": "- `isinstance(nesne, Sinif)` → nesne o sınıftan **veya onun alt sınıflarından** biriyse `True`. Miras zincirini **yukarı doğru** takip eder.\n- `type(nesne) is Sinif` → sadece nesnenin **tam sınıfı** buysa `True`. Mirası hesaba katmaz.\n- Bir üst sınıf nesnesi, alt sınıfın örneği değildir: bir MobilRobot, TemizlikRobotu değildir.\n- `type(nesne).__name__` sınıfın adını string olarak verir.",
  "on_kod": "class Robot:\n    pass\n\nclass MobilRobot(Robot):\n    pass\n\nclass TemizlikRobotu(MobilRobot):\n    pass\n\nr = TemizlikRobotu()\nprint(isinstance(r, Robot), isinstance(r, MobilRobot))\nprint(type(r) is MobilRobot, type(r) is TemizlikRobotu)\nprint(isinstance(MobilRobot(), TemizlikRobotu))\nprint(type(r).__name__)",
  "cevap": "True True\nFalse True\nFalse\nTemizlikRobotu",
  "dikkat": "`if isinstance(m, Motor): ... elif isinstance(m, DizelMotor):` sırası yanlıştır: DizelMotor da bir Motor olduğu için ilk koşul her şeyi yakalar. Ya alt sınıfları önce kontrol et ya da `type(m) is Motor` kullan."
 },
 {
  "id": 26,
  "konu": "Kalıtım",
  "baslik": "Çoklu kalıtım ve MRO",
  "on": "Bir sınıf iki sınıftan miras alırsa ve ikisinde de aynı isimli metot varsa hangisi çalışır?",
  "arka": "Python bir metodu **MRO** (Method Resolution Order, metot arama sırası) ile arar.\n\n`class C(A, B):` için sıra: **C → A → B → object**. Parantez içinde **ilk yazılan** üst sınıf önceliklidir.\n\n- Sırayı görmek için: `C.mro()` (liste döner) veya `C.__mro__` (tuple, parantezsiz).\n- Her sınıfın en sonunda `object` vardır.",
  "kod": "class Kablosuz:\n    def baglan(self):\n        print(\"Wi-Fi bağlandı\")\n\n    def durum(self):\n        print(\"Durum: kablosuz\")\n\nclass Batarya:\n    def durum(self):\n        print(\"Durum: batarya %85\")\n\nclass Sensor1(Kablosuz, Batarya):\n    pass\n\nclass Sensor2(Batarya, Kablosuz):\n    pass\n\nSensor1().durum()\nSensor2().durum()\nSensor2().baglan()\nprint([c.__name__ for c in Sensor2.mro()])",
  "kod_cikti": "Durum: kablosuz\nDurum: batarya %85\nWi-Fi bağlandı\n['Sensor2', 'Batarya', 'Kablosuz', 'object']"
 },
 {
  "id": 27,
  "konu": "Kalıtım",
  "baslik": "Elmas problemi ve super() zinciri",
  "on": "Bu kod ne yazdırır? super() burada neden A'ya değil B'ye gidiyor?",
  "arka": "`super()` \"üst sınıf\" demek **değildir**. `super()`, **MRO'da sıradaki sınıf** demektir.\n\nD için MRO: **D → B → C → A → object**. Bu yüzden:\n- D'nin super()'i → B\n- B'nin super()'i → **C** (B'nin kendi üst sınıfı A olsa bile!)\n- C'nin super()'i → A\n\nA en sona bırakılır ve **bir kez** çalışır. Elmas şeklindeki bu yapıda ortak üst sınıfın iki kez çalışmasını önleyen kural budur.",
  "on_kod": "class A:\n    def selam(self):\n        print(\"A\")\n\nclass B(A):\n    def selam(self):\n        print(\"B\")\n        super().selam()\n\nclass C(A):\n    def selam(self):\n        print(\"C\")\n        super().selam()\n\nclass D(B, C):\n    def selam(self):\n        print(\"D\")\n        super().selam()\n\nD().selam()\nprint([k.__name__ for k in D.mro()])",
  "cevap": "D\nB\nC\nA\n['D', 'B', 'C', 'A', 'object']",
  "dikkat": "Çözerken önce MRO'yu yaz, sonra her super() çağrısında listede bir sağa kay. super()'den sonra kalan print'ler, zincir geri dönünce çalışır."
 },
 {
  "id": 28,
  "konu": "Polimorfizm",
  "baslik": "Polimorfizm (çok biçimlilik)",
  "on": "Polimorfizm nedir? Bir listede farklı sınıflardan nesneler varken aynı metodu çağırmak neden işe yarar?",
  "arka": "**Polimorfizm**: aynı isimli metodun farklı sınıflarda **farklı davranması**dır.\n\nBir liste farklı alt sınıflardan nesneler içerse bile, döngüde hepsi için aynı metot çağrılır ve her nesne **kendi sınıfının** metodunu çalıştırır. Kod \"bu hangi sınıf?\" diye `if` yazmak zorunda kalmaz.\n\nOverride etmeyen alt sınıf, üst sınıfın sürümünü kullanır.",
  "kod": "class Robot:\n    def __init__(self, kod):\n        self.kod = kod\n\n    def gorev(self):\n        return \"Görev tanımsız\"\n\nclass KaynakRobotu(Robot):\n    def gorev(self):\n        return \"kaynak yapıyor\"\n\nclass BoyaRobotu(Robot):\n    def gorev(self):\n        return \"boya püskürtüyor\"\n\nclass BakimRobotu(Robot):\n    pass\n\nfor r in [KaynakRobotu(\"KR-1\"), BoyaRobotu(\"BR-2\"), BakimRobotu(\"BK-3\")]:\n    print(r.kod, \":\", r.gorev())",
  "kod_cikti": "KR-1 : kaynak yapıyor\nBR-2 : boya püskürtüyor\nBK-3 : Görev tanımsız"
 },
 {
  "id": 29,
  "konu": "Polimorfizm",
  "baslik": "Üst sınıf metodunda self.metot()",
  "on": "Üst sınıftaki bir metot `self.maas()` çağırırsa hangi `maas()` çalışır?",
  "arka": "Üst sınıfta yazılmış bir metot içinde bile `self.maas()` çağrısı, nesnenin **gerçek sınıfındaki** `maas()`'ı çalıştırır.\n\nBu yüzden `kart()` metodu sadece bir kez Calisan'da yazılır ama Mühendis için mühendis maaşını, Stajyer için stajyer maaşını gösterir.\n\n`type(self).__name__` de her zaman nesnenin gerçek sınıfının adını verir, metot üst sınıfta yazılmış olsa bile.",
  "kod": "class Calisan:\n    def __init__(self, ad, taban):\n        self.ad = ad\n        self.taban = taban\n\n    def maas(self):\n        return self.taban\n\n    def kart(self):\n        return f\"{self.ad} ({type(self).__name__}): {self.maas()} TL\"\n\nclass Muhendis(Calisan):\n    def maas(self):\n        return self.taban + 15000\n\nclass Stajyer(Calisan):\n    def maas(self):\n        return self.taban // 2\n\nfor c in [Calisan(\"Ayşe\", 30000), Muhendis(\"Ece\", 40000), Stajyer(\"Can\", 20000)]:\n    print(c.kart())",
  "kod_cikti": "Ayşe (Calisan): 30000 TL\nEce (Muhendis): 55000 TL\nCan (Stajyer): 10000 TL"
 },
 {
  "id": 30,
  "konu": "Polimorfizm",
  "baslik": "Duck typing",
  "on": "Duck typing nedir? Ortak bir üst sınıf olmadan polimorfizm mümkün mü?",
  "arka": "\"Ördek gibi yürüyor ve ördek gibi vaklıyorsa, o bir ördektir.\"\n\nPython bir nesnenin **hangi sınıftan** olduğuna bakmaz, **istenen metodu olup olmadığına** bakar. Birbiriyle hiç akrabalığı olmayan sınıflar, aynı isimli metoda sahipse aynı döngüde kullanılabilir.\n\nMetodu olmayan bir nesne gelirse `AttributeError` oluşur.",
  "kod": "class Drone:\n    def __init__(self):\n        self.batarya = 20\n\n    def sarj_et(self, dk):\n        self.batarya = min(100, self.batarya + dk * 2)\n        return f\"Drone: %{self.batarya}\"\n\nclass Forklift:\n    def __init__(self):\n        self.aku = 50\n\n    def sarj_et(self, dk):\n        self.aku = min(100, self.aku + dk // 4)\n        return f\"Forklift: %{self.aku}\"\n\nfor cihaz in [Drone(), Forklift(), \"telefon\"]:\n    print(cihaz.sarj_et(45))",
  "kod_cikti": "Drone: %100\nForklift: %61\nAttributeError",
  "dikkat": "`min(100, ...)` değeri 100 ile sınırlar. `//` tam sayı bölmesidir: `45 // 4 = 11`."
 },
 {
  "id": 31,
  "konu": "Polimorfizm",
  "baslik": "Polimorfizm ile dışarıdan fonksiyon",
  "on": "Sınıf dışındaki bir fonksiyon, farklı sınıflardan nesneleri aynı şekilde nasıl işler?",
  "arka": "Fonksiyon sadece nesnelerin **ortak arayüzüne** (aynı isimli metotlara) güvenir. Yeni bir sensör türü eklemek için fonksiyonu değiştirmek gerekmez; yeni sınıf aynı metotları sağlaması yeterlidir.\n\nBu örnekte `alarm_kontrol` hem sensörleri (`alarm_var_mi`, `mesaj`) hem de bildirim kanallarını (`gonder`) polimorfik kullanıyor. Kanal ve Siren'in ortak bir üst sınıfı bile yok (duck typing).",
  "kod": "class Sensor:\n    def __init__(self, konum, deger):\n        self.konum = konum\n        self.deger = deger\n\n    def alarm_var_mi(self):\n        return False\n\n    def mesaj(self):\n        return f\"{self.konum}: {self.deger}\"\n\nclass DumanSensoru(Sensor):\n    def alarm_var_mi(self):\n        return self.deger > 10\n\n    def mesaj(self):\n        return super().mesaj() + \" | DUMAN\"\n\nclass Kanal:\n    def gonder(self, m):\n        print(\"[SMS]\", m)\n\nclass Siren:\n    def gonder(self, m):\n        print(\"[SİREN]\", m)\n\ndef alarm_kontrol(sensorler, kanallar):\n    sayi = 0\n    for s in sensorler:\n        if s.alarm_var_mi():\n            sayi += 1\n            for k in kanallar:\n                k.gonder(s.mesaj())\n    return sayi\n\nprint(alarm_kontrol([DumanSensoru(\"Boyahane\", 12), DumanSensoru(\"Ofis\", 4), Sensor(\"Depo\", 99)], [Kanal(), Siren()]))",
  "kod_cikti": "[SMS] Boyahane: 12 | DUMAN\n[SİREN] Boyahane: 12 | DUMAN\n1"
 },
 {
  "id": 32,
  "konu": "Soyut Sınıflar",
  "baslik": "ABC ve @abstractmethod",
  "on": "Soyut sınıf nedir? Python'da nasıl tanımlanır?",
  "arka": "**Soyut sınıf**, kendisinden nesne üretilmeyen, sadece alt sınıflara **kural koyan** bir kalıptır: \"Benden türeyen herkes şu metotları yazmak zorunda.\"\n\nTanımlamak için:\n- `from abc import ABC, abstractmethod`\n- Sınıf `ABC`'den türetilir: `class Odeme(ABC):`\n- Zorunlu metotlar `@abstractmethod` ile işaretlenir. Gövdesi genellikle sadece `pass`'tir.\n\nSoyut sınıf **soyutlama** prensibinin Python'daki karşılığıdır.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Odeme(ABC):\n    @abstractmethod\n    def ode(self, tutar):\n        pass\n\nclass KrediKarti(Odeme):\n    def ode(self, tutar):\n        print(f\"Karttan {tutar} TL çekildi\")\n\nclass Havale(Odeme):\n    def ode(self, tutar):\n        print(f\"{tutar} TL havale edildi\")\n\nfor o in [KrediKarti(), Havale()]:\n    o.ode(250)\nprint(isinstance(KrediKarti(), Odeme))",
  "kod_cikti": "Karttan 250 TL çekildi\n250 TL havale edildi\nTrue"
 },
 {
  "id": 33,
  "konu": "Soyut Sınıflar",
  "baslik": "Soyut sınıftan nesne üretilemez",
  "on": "Soyut bir sınıftan veya soyut metodu eksik kalmış bir alt sınıftan nesne üretilirse ne olur?",
  "arka": "- Soyut sınıftan doğrudan nesne üretilemez → `TypeError`.\n- Alt sınıf **tüm** soyut metotları **aynı isimle** yazmadıkça o da soyut sayılır, ondan da nesne üretilemez.\n- Ara sınıf bazı metotları tamamlayabilir, eksikleri daha alttaki sınıf tamamlar.\n\nHata nesne **oluşturulurken** oluşur, metot çağrılırken değil.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Arac(ABC):\n    @abstractmethod\n    def hareket_et(self):\n        pass\n\n    @abstractmethod\n    def yakit_turu(self):\n        pass\n\nclass KaraAraci(Arac):\n    def hareket_et(self):\n        return \"Tekerlek dönüyor\"\n\nclass Otomobil(KaraAraci):\n    def yakit_turu(self):\n        return \"Benzin\"\n\no = Otomobil()\nprint(o.hareket_et(), \"-\", o.yakit_turu())\ntry:\n    KaraAraci()\nexcept TypeError:\n    print(\"KaraAraci hâlâ soyut\")",
  "kod_cikti": "Tekerlek dönüyor - Benzin\nKaraAraci hâlâ soyut",
  "dikkat": "Metot adındaki tek bir harf farkı (`yakit` / `yakit_turu`) soyut metodu tamamlamaz; sınıf soyut kalır."
 },
 {
  "id": 34,
  "konu": "Soyut Sınıflar",
  "baslik": "Soyut property",
  "on": "Alt sınıfları bir **özellik** tanımlamaya nasıl zorlarım?",
  "arka": "`@property` ile `@abstractmethod` **birlikte** kullanılır. Sıra önemlidir: `@property` üstte olur.\n\nAlt sınıf aynı isimde bir `@property` yazmak zorundadır. Kullanırken parantez yazılmaz: `self.azami_guc`.\n\nSoyut sınıfta **normal (somut)** metotlar da olabilir. Bu metotlar, alt sınıfların doldurduğu soyut parçaları kullanır.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Isitici(ABC):\n    @property\n    @abstractmethod\n    def azami_guc(self):\n        pass\n\n    def guc_ayarla(self, istek):\n        guc = min(istek, self.azami_guc)\n        print(f\"{type(self).__name__}: {istek}W -> {guc}W\")\n\nclass Rezistans(Isitici):\n    @property\n    def azami_guc(self):\n        return 3500\n\nclass Induksiyon(Isitici):\n    @property\n    def azami_guc(self):\n        return 2000\n\nfor c in (Rezistans(), Induksiyon()):\n    c.guc_ayarla(2500)",
  "kod_cikti": "Rezistans: 2500W -> 2500W\nInduksiyon: 2500W -> 2000W"
 },
 {
  "id": 35,
  "konu": "Soyut Sınıflar",
  "baslik": "Soyut sınıfta __init__ ve isinstance kontrolü",
  "on": "Soyut bir sınıfın `__init__`'i olabilir mi? Bir fonksiyon gelen nesnenin doğru türde olduğunu nasıl kontrol eder?",
  "arka": "Evet, soyut sınıfın `__init__`'i olabilir. Alt sınıflar onu `super().__init__(...)` ile çağırır. Soyut sınıftan nesne üretilemese de alt sınıfların ortak özelliklerini ayarlar.\n\nFonksiyonlarda `isinstance(nesne, SoyutSinif)` ile \"bu nesne sözleşmeye uyuyor mu?\" kontrolü yapılır. Uymayan nesne (ör. bir string) reddedilir.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Bilet(ABC):\n    def __init__(self, tur):\n        self.tur = tur\n\n    @abstractmethod\n    def fiyat(self):\n        pass\n\nclass TamBilet(Bilet):\n    def __init__(self):\n        super().__init__(\"TAM\")\n\n    def fiyat(self):\n        return 50\n\ndef sat(b):\n    if not isinstance(b, Bilet):\n        print(\"Geçersiz bilet:\", b)\n        return\n    print(b.tur, b.fiyat(), \"TL\")\n\nsat(TamBilet())\nsat(\"bedava\")",
  "kod_cikti": "TAM 50 TL\nGeçersiz bilet: bedava"
 },
 {
  "id": 36,
  "konu": "Dunder Metotlar",
  "baslik": "Dunder metot nedir?",
  "on": "Dunder (özel) metotlar nedir? Hangi işlem hangi metodu çağırır?",
  "arka": "Adı iki yanında çift alt çizgi olan metotlardır (**d**ouble **under**score). Bu metotları biz doğrudan çağırmayız; Python belirli işlemlerde **kendisi** çağırır.\n\n| Yazdığın | Python'un çağırdığı |\n| `Sinif(...)` | `__init__` |\n| `print(x)`, `str(x)`, f\"{x}\" | `__str__` (yoksa `__repr__`) |\n| `repr(x)`, listede yazdırma, f\"{x!r}\" | `__repr__` |\n| `a + b`, `a - b`, `a * k` | `__add__`, `__sub__`, `__mul__` |\n| `k * a` (sayı soldaysa) | `__rmul__` |\n| `a == b`, `a < b` | `__eq__`, `__lt__` |\n| `len(x)`, `x[i]`, `y in x` | `__len__`, `__getitem__`, `__contains__` |",
  "dikkat": "Boşluk sorularında operatörü gördüğünde karşılık gelen dunder adını yaz: `+` → `__add__`. Adı Türkçeleştirmek (`__topla__`) ya da alt çizgileri eksik yazmak çalışmaz."
 },
 {
  "id": 37,
  "konu": "Dunder Metotlar",
  "baslik": "__str__ ve __repr__",
  "on": "Bu kod ne yazdırır? `__str__` ile `__repr__` ne zaman kullanılır?",
  "arka": "- `__str__` → **kullanıcı için** okunaklı metin. `print(x)`, `str(x)` ve f-string'deki `{x}` bunu kullanır.\n- `__repr__` → **geliştirici için** \"ham\", net gösterim. `repr(x)`, f-string'deki `{x!r}` ve bir **liste/sözlük yazdırılırken elemanlar** bunu kullanır.\n- `__str__` yoksa print `__repr__`'a geri düşer.\n- `divmod(125, 60)` → `(2, 5)`; `:02d` sayıyı en az 2 haneye tamamlar → `05`.",
  "on_kod": "class Sure:\n    def __init__(self, saniye):\n        self.saniye = saniye\n\n    def __str__(self):\n        dk, sn = divmod(self.saniye, 60)\n        return f\"{dk} dk {sn:02d} sn\"\n\n    def __repr__(self):\n        return f\"Sure({self.saniye})\"\n\ns = Sure(125)\nprint(s)\nprint(repr(s))\nprint([s, Sure(61)])\nprint(f\"{s} | {s!r}\")",
  "cevap": "2 dk 05 sn\nSure(125)\n[Sure(125), Sure(61)]\n2 dk 05 sn | Sure(125)",
  "dikkat": "`print([s1, s2])` elemanları `__str__` ile değil `__repr__` ile yazar. Bu sınavın sevdiği tuzaklardandır."
 },
 {
  "id": 38,
  "konu": "Dunder Metotlar",
  "baslik": "__str__ string döndürmeli",
  "on": "Bu kod neden önce metni yazdırıp sonra `TypeError` verir?",
  "arka": "`print(m)` önce `m.__str__()` çağırır.\n1. Metodun içindeki `print` çalışır ve \"Motor: DZ-4000\" ekrana yazılır.\n2. Metot `return` etmediği için `None` döner.\n3. print, `__str__`'den string yerine `None` gelince `TypeError` verir.\n\n**Düzeltme:** `return f\"Motor: {self.model}\"`\n\n`__repr__`, `__str__`, getter'lar ve `@property` metotları değer **döndürmelidir**.",
  "on_kod": "class Motor:\n    def __init__(self, model):\n        self.model = model\n\n    def __str__(self):\n        print(\"Motor:\", self.model)\n\nm = Motor(\"DZ-4000\")\nprint(\"hazır\")\nprint(m)",
  "cevap": "hazır\nMotor: DZ-4000\nTypeError"
 },
 {
  "id": 39,
  "konu": "Dunder Metotlar",
  "baslik": "Aritmetik: __add__, __sub__, __mul__, __rmul__",
  "on": "Kendi sınıfım için `+`, `-` ve `*` operatörlerini nasıl tanımlarım? `3 * v` neden ayrı bir metot ister?",
  "arka": "- `a + b` → `a.__add__(b)`\n- `a - b` → `a.__sub__(b)`\n- `a * 3` → `a.__mul__(3)`\n- `3 * a` → önce sayının `int.__mul__(a)` metodu denenir, o başaramayınca **sağdaki** nesnenin `a.__rmul__(3)` metodu çağrılır.\n\nBu metotlar genellikle **yeni bir nesne** döndürür; eski nesneleri değiştirmez.\n\nİşlem önceliği değişmez: `2 * a + b` önce çarpar, sonra toplar.",
  "kod": "class Vektor:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, o):\n        return Vektor(self.x + o.x, self.y + o.y)\n\n    def __sub__(self, o):\n        return Vektor(self.x - o.x, self.y - o.y)\n\n    def __mul__(self, k):\n        return Vektor(self.x * k, self.y * k)\n\n    def __rmul__(self, k):\n        return self * k\n\n    def __repr__(self):\n        return f\"Vektor({self.x}, {self.y})\"\n\na = Vektor(3, 4)\nb = Vektor(1, -2)\nprint(a + b, a - b)\nprint(a * 2, 2 * a)\nprint(2 * a + b)",
  "kod_cikti": "Vektor(4, 2) Vektor(2, 6)\nVektor(6, 8) Vektor(6, 8)\nVektor(7, 6)"
 },
 {
  "id": 40,
  "konu": "Dunder Metotlar",
  "baslik": "Karşılaştırma: __eq__ ve __lt__",
  "on": "`__eq__` ve `__lt__` tanımlayınca `!=`, `>`, `sorted`, `max` ve `in` nasıl çalışır?",
  "arka": "- `a == b` → `a.__eq__(b)`\n- `a != b` → `__eq__` sonucunun **tersi**\n- `a < b` → `a.__lt__(b)`\n- `a > b` → Python bunu `b.__lt__(a)` olarak sorar (taraflar yer değiştirir)\n- `sorted(...)`, `max(...)`, `min(...)` → `__lt__` kullanır\n- `x in liste` → elemanları `__eq__` ile karşılaştırır\n\nEşitlik ve sıralama **farklı ölçütlere** göre olabilir: aşağıda eşitlik barkoda, sıralama fiyata göre.",
  "kod": "class Urun:\n    def __init__(self, barkod, ad, fiyat):\n        self.barkod = barkod\n        self.ad = ad\n        self.fiyat = fiyat\n\n    def __eq__(self, o):\n        return self.barkod == o.barkod\n\n    def __lt__(self, o):\n        return self.fiyat < o.fiyat\n\n    def __repr__(self):\n        return f\"{self.ad}({self.fiyat})\"\n\nu1 = Urun(\"12\", \"Servo\", 145)\nu2 = Urun(\"13\", \"Step\", 320)\nu3 = Urun(\"12\", \"Servo\", 139)\nprint(u1 == u3, u1 != u2, u3 > u1)\nprint(sorted([u2, u1, u3]), max(u1, u2, u3))\nprint(u3 in [u1, u2])",
  "kod_cikti": "True True False\n[Servo(139), Servo(145), Step(320)] Step(320)\nTrue"
 },
 {
  "id": 41,
  "konu": "Dunder Metotlar",
  "baslik": "Konteyner: __len__, __getitem__, __contains__",
  "on": "Kendi sınıfımın `len()`, `x[0]` ve `in` ile liste gibi davranmasını nasıl sağlarım?",
  "arka": "- `len(x)` → `x.__len__()` (int döndürmeli)\n- `x[i]` → `x.__getitem__(i)`. İçeride listeye yönlendirilirse **negatif indeks** ve dilimleme de çalışır.\n- `y in x` → `x.__contains__(y)` (True/False)\n\n`__getitem__` tanımlıysa nesne bir `for` döngüsünde de gezilebilir.",
  "kod": "class CalmaListesi:\n    def __init__(self):\n        self.__sarkilar = []\n\n    def ekle(self, s):\n        self.__sarkilar.append(s)\n\n    def __len__(self):\n        return len(self.__sarkilar)\n\n    def __getitem__(self, i):\n        return self.__sarkilar[i]\n\n    def __contains__(self, s):\n        return s in self.__sarkilar\n\ncl = CalmaListesi()\nfor s in [\"Nocturne\", \"Clair de Lune\", \"Bolero\"]:\n    cl.ekle(s)\nprint(len(cl), cl[0], cl[-1])\nprint(\"Bolero\" in cl, \"Tango\" in cl)\nfor s in cl:\n    print(\"-\", s)",
  "kod_cikti": "3 Nocturne Bolero\nTrue False\n- Nocturne\n- Clair de Lune\n- Bolero"
 },
 {
  "id": 42,
  "konu": "Dunder Metotlar",
  "baslik": "__dict__ ve __name__",
  "on": "`nesne.__dict__` ve `type(nesne).__name__` ne verir?",
  "arka": "- `nesne.__dict__` → nesnenin **kendi** özelliklerinin sözlüğü, oluşturulma sırasıyla. Sınıf değişkenleri burada **görünmez** (onlar sınıfın sözlüğündedir).\n- Gizli (`__x`) özellikler sözlükte değiştirilmiş adlarıyla görünür: `_Sinif__x`.\n- `type(nesne).__name__` → sınıfın adı, string olarak. `print(type(nesne))` ise `<class '__main__.Sinif'>` yazar.",
  "kod": "class Motor:\n    sayac = 0\n\n    def __init__(self, model, guc):\n        self.model = model\n        self.__guc = guc\n\nm = Motor(\"DZ-4000\", 75)\nm.renk = \"gri\"\nprint(m.__dict__)\nprint(type(m).__name__)\nprint(type(m))",
  "kod_cikti": "{'model': 'DZ-4000', '_Motor__guc': 75, 'renk': 'gri'}\nMotor\n<class '__main__.Motor'>"
 },
 {
  "id": 43,
  "konu": "Sınıf ve Statik Metotlar",
  "baslik": "Sınıf değişkeni ve örnek değişkeni",
  "on": "Sınıf değişkeni ile örnek (instance) değişkeni arasındaki fark nedir?",
  "arka": "- **Sınıf değişkeni**: metotların dışında, sınıf gövdesinde tanımlanır (`mesai = 8`). **Bütün nesneler paylaşır**. Sınıf üzerinden değiştirilince hepsi yeni değeri görür.\n- **Örnek değişkeni**: `self.ad = ad` ile tanımlanır. **Her nesnenin kendine aittir**.\n\nOkurken Python önce nesnenin `__dict__`'ine bakar, bulamazsa sınıfa geçer. Bu yüzden `self.mesai` sınıf değişkenini **okuyabilir**.",
  "kod": "class Calisan:\n    mesai = 8\n\n    def __init__(self, ad):\n        self.ad = ad\n\nc1 = Calisan(\"Ali\")\nc2 = Calisan(\"Ayşe\")\nprint(c1.mesai, Calisan.mesai, c1.__dict__)\nCalisan.mesai = 7\nprint(c1.mesai, c2.mesai)",
  "kod_cikti": "8 8 {'ad': 'Ali'}\n7 7"
 },
 {
  "id": 44,
  "konu": "Sınıf ve Statik Metotlar",
  "baslik": "Gölgeleme: nesne üzerinden atama",
  "on": "Bu kod ne yazdırır? `c1.mesai = 9` sınıf değişkenini değiştirir mi?",
  "arka": "**Hayır.** Nesne üzerinden **atama** (`c1.mesai = 9`), sınıf değişkenini değiştirmez; **sadece c1'e ait** yeni bir özellik oluşturur. Bu yeni özellik, c1 için sınıf değişkenini **gölgeler** (shadowing).\n\n- c2 hâlâ sınıf değişkenini (7) görür.\n- `del c1.mesai` yalnızca c1'in kendi kopyasını siler; c1 yeniden sınıf değişkenini görür.\n\nSınıf değişkenini değiştirmenin doğru yolu: `Calisan.mesai = ...` veya bir classmethod içinde `cls.mesai = ...`.",
  "on_kod": "class Calisan:\n    mesai = 8\n\n    def __init__(self, ad):\n        self.ad = ad\n\nc1 = Calisan(\"Ali\")\nc2 = Calisan(\"Ayşe\")\nCalisan.mesai = 7\nc1.mesai = 9\nprint(c1.mesai, c2.mesai, Calisan.mesai)\nprint(c1.__dict__)\ndel c1.mesai\nprint(c1.mesai)",
  "cevap": "9 7 7\n{'ad': 'Ali', 'mesai': 9}\n7",
  "dikkat": "Bir metot içinde `self.mesai = yeni` yazmak da aynı gölgelemeyi yapar: sadece o nesne değişir."
 },
 {
  "id": 45,
  "konu": "Sınıf ve Statik Metotlar",
  "baslik": "Sayaç örneği: Sinif.sayac += 1",
  "on": "Oluşturulan nesne sayısını tutan bir sayaç nasıl yazılır? `self.sayac += 1` neden yanlıştır?",
  "arka": "Sayaç bir **sınıf değişkeni** olmalı ve `__init__` içinde **sınıf adı üzerinden** artırılmalıdır: `Sensor.toplam += 1`.\n\n`self.toplam += 1` aslında `self.toplam = self.toplam + 1` demektir. Sağ taraf sınıftaki değeri okur, ama atama **nesneye** yapılır. Sonuçta her nesnenin kendi `toplam = 1` özelliği olur, sınıftaki sayaç hep 0 kalır.",
  "kod": "class Dogru:\n    toplam = 0\n\n    def __init__(self):\n        Dogru.toplam += 1\n\nclass Yanlis:\n    toplam = 0\n\n    def __init__(self):\n        self.toplam += 1\n\nfor i in range(3):\n    Dogru()\n    y = Yanlis()\nprint(Dogru.toplam, Yanlis.toplam, y.toplam)",
  "kod_cikti": "3 0 1"
 },
 {
  "id": 46,
  "konu": "Sınıf ve Statik Metotlar",
  "baslik": "@classmethod ve cls",
  "on": "`@classmethod` nedir? İlk parametresi neden `cls`'dir?",
  "arka": "`@classmethod` ile işaretlenen metot nesneye değil **sınıfa** bağlıdır. İlk parametresi nesne (`self`) değil, **sınıfın kendisidir** (`cls`).\n\n- Sınıf değişkenlerini okumak ve değiştirmek için kullanılır: `cls.mesai = yeni`.\n- Hem sınıf üzerinden (`Calisan.guncelle(7)`) hem nesne üzerinden (`c1.guncelle(7)`) çağrılabilir; ikisi de **sınıfı** değiştirir.\n- İçinde `self` yoktur, bu yüzden nesneye ait özelliklere (`self.ad`) erişemez.",
  "kod": "class Calisan:\n    mesai = 8\n\n    def __init__(self, ad):\n        self.ad = ad\n\n    @classmethod\n    def mesai_guncelle(cls, yeni):\n        if 1 <= yeni <= 12:\n            cls.mesai = yeni\n        else:\n            print(\"Geçersiz:\", yeni)\n\n    def bilgi(self):\n        print(self.ad, self.mesai)\n\nc1 = Calisan(\"Ali\")\nc2 = Calisan(\"Ece\")\nc1.mesai_guncelle(7)\nc1.bilgi()\nc2.bilgi()\nCalisan.mesai_guncelle(20)",
  "kod_cikti": "Ali 7\nEce 7\nGeçersiz: 20"
 },
 {
  "id": 47,
  "konu": "Sınıf ve Statik Metotlar",
  "baslik": "@staticmethod",
  "on": "`@staticmethod` nedir? Ne zaman classmethod yerine staticmethod kullanılır?",
  "arka": "`@staticmethod` ile işaretlenen metot ne `self` ne `cls` alır. Sınıfla mantıksal olarak ilgili ama nesnenin ya da sınıfın verisine **ihtiyaç duymayan** bir yardımcı fonksiyondur.\n\nÖrnekler: birim dönüşümü (`f_yap(c)`), iki nesneyi karşılaştırma (`karsilastir(m1, m2)`).\n\nSınıf adıyla çağrılır: `Sicaklik.f_yap(25)`. Nesne üzerinden de çağrılabilir.",
  "kod": "class Sicaklik:\n    birim = \"C\"\n\n    def __init__(self, c):\n        self.c = c\n\n    @staticmethod\n    def f_yap(c):\n        return c * 9 / 5 + 32\n\n    @classmethod\n    def birim_degistir(cls, yeni):\n        cls.birim = yeni\n\n    def goster(self):\n        if self.birim == \"F\":\n            print(Sicaklik.f_yap(self.c), \"F\")\n        else:\n            print(self.c, \"C\")\n\ns = Sicaklik(25)\ns.goster()\nSicaklik.birim_degistir(\"F\")\ns.goster()\nprint(Sicaklik.f_yap(100))",
  "kod_cikti": "25 C\n77.0 F\n212.0",
  "dikkat": "`/` bölmesinin sonucu her zaman float'tır: `77.0`, `212.0`. Çıktı sorularında `.0`'ı unutma."
 },
 {
  "id": 48,
  "konu": "Sınıf ve Statik Metotlar",
  "baslik": "Üç metot türünün karşılaştırması",
  "on": "Normal metot, classmethod ve staticmethod nasıl ayırt edilir?",
  "arka": "| | Normal metot | @classmethod | @staticmethod |\n| İlk parametre | `self` (nesne) | `cls` (sınıf) | yok |\n| Nesne verisine erişir mi? | Evet | Hayır | Hayır |\n| Sınıf verisine erişir mi? | Evet (`self.x` okur) | Evet (`cls.x`) | Sadece sınıf adıyla |\n| Tipik kullanım | Nesnenin davranışı | Sayaç, ortak ayar | Yardımcı hesap |\n\n**Boşluk sorusu ipucu:** metodun ilk parametresine bak.\n- `self` → dekoratör yok\n- `cls` → `@classmethod`\n- ikisi de yok (`m1, m2` gibi) → `@staticmethod`"
 },
 {
  "id": 49,
  "konu": "Hata Yönetimi",
  "baslik": "Sık görülen hata türleri",
  "on": "Python'daki temel hata türleri nelerdir, hangi durumda oluşurlar?",
  "arka": "| Hata | Ne zaman? | Örnek |\n| `ValueError` | Tür doğru ama değer uygunsuz | `float(\"hata\")` |\n| `TypeError` | Uygunsuz tür ya da yanlış argüman sayısı | `1 + \"a\"`, self'siz metot |\n| `KeyError` | Sözlükte olmayan anahtar | `notlar[\"tarih\"]` |\n| `IndexError` | Listede olmayan indeks | `[1, 2][5]` |\n| `ZeroDivisionError` | Sıfıra bölme | `7 / 0` |\n| `AttributeError` | Nesnede olmayan özellik/metot | `o.stok`, setter'sız property |\n| `NameError` | Tanımlanmamış isim | metotta `self.` unutmak |\n| `RecursionError` | Fonksiyon kendini durmadan çağırıyor | setter'da `self.notu = ...` |\n\nYakalanmayan bir hata programı o satırda **durdurur**; sonraki satırlar çalışmaz.",
  "kod": "for ifade in ['float(\"hata\")', '1 + \"a\"', '{\"a\": 1}[\"b\"]', '[1, 2][5]', '7 / 0']:\n    try:\n        eval(ifade)\n    except Exception as e:\n        print(type(e).__name__)",
  "kod_cikti": "ValueError\nTypeError\nKeyError\nIndexError\nZeroDivisionError"
 },
 {
  "id": 50,
  "konu": "Hata Yönetimi",
  "baslik": "try / except / else / finally",
  "on": "Dört bloğun her biri ne zaman çalışır?",
  "arka": "- `try` → hata çıkabilecek kod. Hata çıkan satırdan sonrası **atlanır**.\n- `except HataTuru` → try içinde **o türde** hata çıkarsa çalışır. Birden fazla except yazılabilir; ilk uyan çalışır.\n- `else` → try içinde **hiç hata çıkmazsa** çalışır.\n- `finally` → **her durumda** çalışır: hata çıksa da çıkmasa da, `return` veya `continue` olsa bile.\n\n`except ValueError as e:` ile hatanın mesajına `e` üzerinden ulaşılır.",
  "kod": "okumalar = [\"25.5\", \"hata\", \"24.5\"]\ngecerli = []\nfor ham in okumalar:\n    try:\n        deger = float(ham)\n    except ValueError as e:\n        print(\"Atlandı:\", e)\n        continue\n    else:\n        gecerli.append(deger)\n    finally:\n        print(\"okundu:\", ham)\nprint(gecerli, sum(gecerli) / len(gecerli))",
  "kod_cikti": "okundu: 25.5\nAtlandı: could not convert string to float: 'hata'\nokundu: hata\nokundu: 24.5\n[25.5, 24.5] 25.0",
  "dikkat": "`continue` except bloğunda olsa bile `finally` çalışır. Çıktıda \"okundu\" satırı **her** eleman için yazılır."
 },
 {
  "id": 51,
  "konu": "Hata Yönetimi",
  "baslik": "finally ve return sırası",
  "on": "Bu kod ne yazdırır? `finally`, `return`'den önce mi çalışır?",
  "arka": "Evet. Fonksiyon `return` ile çıkmadan hemen önce `finally` bloğu çalışır. Dönen değer ancak **ondan sonra** dışarıdaki `print`'e ulaşır.\n\nHer çağrı için sıra:\n1. except veya else içindeki print\n2. finally içindeki print\n3. Dışarıdaki print (dönen değer)\n\n`return` olmayan bir fonksiyon `None` döndürür ve dıştaki print `None` yazar.",
  "on_kod": "def ortalama(liste):\n    try:\n        sonuc = sum(liste) / len(liste)\n    except ZeroDivisionError:\n        print(\"boş liste\")\n        return 0\n    else:\n        print(\"hesaplandı\")\n        return round(sonuc, 1)\n    finally:\n        print(\"-- bitti\")\n\nprint(ortalama([70, 85, 90]))\nprint(ortalama([]))",
  "cevap": "hesaplandı\n-- bitti\n81.7\nboş liste\n-- bitti\n0"
 },
 {
  "id": 52,
  "konu": "Hata Yönetimi",
  "baslik": "raise ile hata fırlatmak",
  "on": "`raise` ne işe yarar? Bir setter'da neden `print` yerine `raise` kullanılır?",
  "arka": "`raise HataTuru(\"mesaj\")` bilerek bir hata **fırlatır**. Fonksiyon o satırda **durur**; sonraki satırlar çalışmaz.\n\nSetter'da `print` kullanmak sadece uyarı yazar ve program \"her şey yolunda\" sanarak devam eder. `raise` ise çağıran kodu durumdan **haberdar eder**. Çağıran taraf `try/except` ile hatayı yakalayıp ne yapacağına karar verir.\n\nYakalanmazsa program durur.",
  "kod": "class Ogrenci:\n    def __init__(self, notu):\n        self.__notu = notu\n\n    @property\n    def notu(self):\n        return self.__notu\n\n    @notu.setter\n    def notu(self, yeni):\n        if not 0 <= yeni <= 100:\n            raise ValueError(f\"Not 0-100 arası olmalı: {yeni}\")\n        self.__notu = yeni\n\no = Ogrenci(85)\nfor yeni in (95, 120):\n    try:\n        o.notu = yeni\n    except ValueError as e:\n        print(\"Reddedildi:\", e)\n    else:\n        print(\"Güncellendi:\", o.notu)\no.notu = 150\nprint(\"buraya gelinmez\")",
  "kod_cikti": "Güncellendi: 95\nReddedildi: Not 0-100 arası olmalı: 120\nValueError"
 },
 {
  "id": 53,
  "konu": "Hata Yönetimi",
  "baslik": "Özel istisna (custom exception)",
  "on": "Kendi hata türümü nasıl tanımlarım? Neden `Exception`'dan türetmeliyim?",
  "arka": "Kendi hata sınıfını oluşturmak için `Exception`'dan türetmek yeterlidir:\n\n`class SicaklikHatasi(Exception): pass`\n\n- Mesaj, üst sınıf tarafından saklanır: `raise SicaklikHatasi(\"450 çok yüksek\")`.\n- `except SicaklikHatasi as e:` ile sadece bu hata türü yakalanır.\n- `Exception`'dan (BaseException ailesinden) **türemeyen** bir sınıf ne fırlatılabilir ne de yakalanabilir → `TypeError`.",
  "kod": "class SicaklikHatasi(Exception):\n    pass\n\nclass Firin:\n    def __init__(self):\n        self.hedef = 20\n\n    def hedef_ayarla(self, derece):\n        if derece > 400:\n            raise SicaklikHatasi(f\"{derece} derece sınırı aşıyor\")\n        self.hedef = derece\n\nf = Firin()\nfor d in (250, 450, 300):\n    try:\n        f.hedef_ayarla(d)\n        print(\"hedef:\", f.hedef)\n    except SicaklikHatasi as e:\n        print(\"Fırın hatası:\", e)",
  "kod_cikti": "hedef: 250\nFırın hatası: 450 derece sınırı aşıyor\nhedef: 300"
 },
 {
  "id": 54,
  "konu": "Hata Yönetimi",
  "baslik": "Yanlış except türü",
  "on": "Bu kod neden çöker? except bloğu neden hatayı yakalamaz?",
  "arka": "`except` yalnızca **kendi türündeki** (ve onun alt türlerindeki) hataları yakalar. Sıfıra bölme `ValueError` değil, `ZeroDivisionError` fırlatır. Hata yakalanmaz ve program durur; \"Bitti\" hiç yazılmaz.\n\n**Düzeltme:** `except ZeroDivisionError:`\n\nDiğer seçenekler:\n- `except (ValueError, ZeroDivisionError):` → birden fazla tür\n- `except Exception:` → hepsi (genel; dikkatli kullanılmalı)\n\nBirden fazla except varken **özelden genele** sıralanır. Genel `except Exception` en sona yazılır, yoksa özel olanlara hiç sıra gelmez.",
  "on_kod": "def bol(a, b):\n    try:\n        return a / b\n    except ValueError:\n        print(\"Hesaplanamadı\")\n\nprint(bol(10, 4))\nprint(bol(7, 0))\nprint(\"Bitti\")",
  "cevap": "2.5\nZeroDivisionError"
 },
 {
  "id": 55,
  "konu": "Modüller",
  "baslik": "import yöntemleri",
  "on": "`import math`, `import math as m`, `from math import sqrt` ve `from math import *` arasındaki fark nedir?",
  "arka": "| Yazım | Kullanım | Not |\n| `import math` | `math.sqrt(16)` | Modül adıyla erişilir |\n| `import math as m` | `m.sqrt(16)` | Modüle takma ad (alias) verilir |\n| `from math import sqrt` | `sqrt(16)` | Sadece o isim alınır, önek gerekmez |\n| `from math import sqrt as kok` | `kok(16)` | İsme takma ad verilir |\n| `from math import *` | `sqrt(16)`, `pi` | Hepsi gelir; isim çakışması riski yüzünden **önerilmez** |",
  "kod": "import math\nimport math as m\nfrom math import sqrt as kok, pi\n\nprint(math.sqrt(16), m.sqrt(16), kok(16))\nprint(round(pi, 4), m.pi == math.pi)\nprint(round(3000 * 2 * m.pi / 60, 2))",
  "kod_cikti": "4.0 4.0 4.0\n3.1416 True\n314.16",
  "dikkat": "`math.sqrt` her zaman float döndürür: `kok(25)` → `5.0`. `pi` bir sabittir, parantezle çağrılmaz."
 },
 {
  "id": 56,
  "konu": "Modüller",
  "baslik": "Kendi modülünü yazmak",
  "on": "Kendi yazdığım bir `.py` dosyasındaki fonksiyonları başka bir dosyada nasıl kullanırım?",
  "arka": "Her `.py` dosyası bir **modüldür**. Aynı klasördeki `birimler.py` dosyası, başka bir dosyada dosya adıyla (uzantısız) içe aktarılır.\n\n- `import birimler as br` → `br.celsius_to_kelvin(25)`\n- `from birimler import celsius_to_kelvin as ck` → `ck(25)`\n- Modüldeki değişkenler de kullanılabilir: `br.yercekimi`\n\nBir sınıf da aynı şekilde içe aktarılır: `from motor import Motor`.",
  "kod": "# birimler.py\nimport math\n\nyercekimi = 9.81\n\ndef celsius_to_kelvin(c):\n    return c + 273.15\n\ndef rpm_to_rad_s(devir):\n    return devir * 2 * math.pi / 60\n\n# calistir.py\nimport birimler as br\nfrom birimler import celsius_to_kelvin as ck\n\nprint(br.celsius_to_kelvin(25))\nprint(ck(25), br.yercekimi)"
 },
 {
  "id": 57,
  "konu": "Modüller",
  "baslik": "Standart kütüphaneden sık kullanılanlar",
  "on": "`math`, `random`, `datetime`, `json` ve `csv` modülleri ne işe yarar?",
  "arka": "- `math` → matematik: `sqrt`, `pi`, `floor`, `ceil`\n- `random` → rastgele sayı: `random.randint(1, 6)`, `random.uniform(60, 90)`, `random.choice(liste)`. `random.seed(42)` aynı \"rastgele\" diziyi her seferinde tekrar üretir.\n- `datetime` → tarih ve saat: `datetime.strptime(\"23:15\", \"%H:%M\")`\n- `json` → sözlük/liste verisini JSON metnine çevirme ve geri okuma\n- `csv` → virgülle ayrılmış veri dosyalarını okuma/yazma",
  "kod": "import random\nfrom datetime import datetime\n\nrandom.seed(42)\na = random.randint(1, 100)\nrandom.seed(42)\nb = random.randint(1, 100)\nprint(a == b)\nsaat = datetime.strptime(\"23:15\", \"%H:%M\").time()\nprint(saat > datetime.strptime(\"18:00\", \"%H:%M\").time())",
  "kod_cikti": "True\nTrue"
 }
];
