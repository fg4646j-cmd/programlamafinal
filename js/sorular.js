// Bu dosya araclar/derle.py tarafından üretilir. Elle düzenlemeyin.
window.SORULAR = [
 {
  "id": 1,
  "konu": "Sınıf ve Nesne",
  "tur": "bosluk",
  "baslik": "Kitap Kartı",
  "metin": "Kitap sınıfı her nesne için ad ve sayfa sayısını saklıyor. Üç boşluğu doldurun ve programın çıktısını yazın.",
  "kod": "class Kitap:\n    def [[1]](self, ad, sayfa):\n        self.ad = ad\n        self.sayfa = sayfa\n\n    def bilgi([[2]]):\n        return f\"{self.ad} ({self.sayfa} sayfa)\"\n\nk1 = Kitap(\"Simyacı\", 184)\nk2 = [[3]](\"Sefiller\", 1724)\nprint(k1.bilgi())\nprint(k2.sayfa - k1.sayfa)",
  "ipuclari": [
   "Yapıcı metot `__init__`, nesne oluşurken kendiliğinden çağrılır.",
   "Her metodun ilk parametresi nesnenin kendisidir: `self`. 1724 - 184 = ?"
  ],
  "cozum": "`__init__` yapıcı metottur; `Kitap(\"Simyacı\", 184)` yazıldığında çalışır ve özellikleri nesneye bağlar. `bilgi` bir metot olduğu için ilk parametresi `self` olmalıdır. İkinci satırda 1724 - 184 = 1540 yazdırılır.",
  "bosluklar": [
   {
    "cevap": [
     "__init__"
    ],
    "yon": "Nesne oluşturulurken otomatik çalışan özel metodun adı (yapıcı metot).",
    "yaygin": {
     "init": "Yapıcı metodun adının iki yanında çift alt çizgi vardır: __init__",
     "_init_": "Tek alt çizgi değil, iki yanda çift alt çizgi: __init__"
    }
   },
   {
    "cevap": [
     "self"
    ],
    "yon": "Metodun içinde self.ad kullanılıyor. self nereden geliyor?",
    "yaygin": {}
   },
   {
    "cevap": [
     "Kitap"
    ],
    "yon": "Nesne, sınıfın adı fonksiyon gibi çağrılarak üretilir.",
    "yaygin": {
     "kitap": "Python büyük/küçük harfe duyarlıdır; sınıfın adı Kitap."
    }
   }
  ],
  "cikti": "Simyacı (184 sayfa)\n1540",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "1540 sayfa",
    "mesaj": "print(k2.sayfa - k1.sayfa) yalnızca sayıyı yazdırır, metin eklemez."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 2,
  "konu": "Sınıf ve Nesne",
  "tur": "cikti",
  "baslik": "Oyun Karakteri",
  "metin": "Karakterlerin canı darbelerle azalıyor. Canı 0 veya altına düşen karakter oyundan çıkıyor. Programın çıktısını yazın.",
  "kod": "class Karakter:\n    def __init__(self, isim, can):\n        self.isim = isim\n        self.can = can\n\n    def darbe(self, hasar):\n        if self.can <= 0:\n            print(f\"{self.isim} zaten elendi\")\n            return\n        self.can -= hasar\n        if self.can <= 0:\n            print(f\"{self.isim} oyun dışı!\")\n        else:\n            print(f\"{self.isim}: {self.can}\")\n\nk1 = Karakter(\"Okçu\", 50)\nk2 = Karakter(\"Şövalye\", 80)\nk1.darbe(20)\nk2.darbe(80)\nk1.darbe(30)\nk1.darbe(10)\nk2.darbe(5)",
  "ipuclari": [
   "Bir tablo yap: Okçu 50, Şövalye 80. Her darbeden sonra canı güncelle.",
   "Can 0 olduğunda `self.can <= 0` True olur. Elenmiş karaktere yeni darbe gelirse ilk if'e girer ve `return` ile çıkar."
  ],
  "cozum": "Okçu: 50→30 (\"Okçu: 30\"). Şövalye: 80→0, \"oyun dışı!\". Okçu: 30→0, \"oyun dışı!\". Okçu'ya tekrar darbe gelince can zaten ≤ 0 olduğu için \"zaten elendi\" yazılır. Şövalye için de aynısı olur.",
  "cikti": "Okçu: 30\nŞövalye oyun dışı!\nOkçu oyun dışı!\nOkçu zaten elendi\nŞövalye zaten elendi",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Şövalye: 0",
    "mesaj": "80 - 80 = 0 olur ve `self.can <= 0` koşulu doğrudur; else kısmına geçilmez."
   },
   {
    "satir": 3,
    "yanlis": "Okçu: 0",
    "mesaj": "30 - 30 = 0; can 0 olduğunda \"oyun dışı!\" yazdırılır."
   }
  ],
  "cikti_yon": "Her nesnenin canını ayrı ayrı takip et: k1 ve k2 birbirini etkilemez.",
  "puan": 15
 },
 {
  "id": 3,
  "konu": "Sınıf ve Nesne",
  "tur": "hata",
  "baslik": "Öğrenci Tanıtma",
  "metin": "`o.tanit()` öğrencinin adını ve bölümünü yazdırmalı. Hatalı metot tanım satırını düzeltin, iki çıktıyı da yazın ve hatanın sebebini seçin.",
  "kod": "class Ogrenci:\n    def __init__(self, ad, bolum):\n        self.ad = ad\n        self.bolum = bolum\n\n    def tanit():\n        print(f\"{self.ad} - {self.bolum}\")\n\no = Ogrenci(\"Elif\", \"Makine\")\nprint(\"Kayıt tamam\")\no.tanit()",
  "ipuclari": [
   "Program \"Kayıt tamam\" satırına kadar sorunsuz çalışır. Peki sonraki satırda ne olur?",
   "`o.tanit()` çağrısında Python nesneyi gizlice ilk argüman olarak verir. Metot kaç parametre bekliyor?"
  ],
  "cozum": "Metot tanımında self olmadığı için `o.tanit()` satırı TypeError verir (0 parametre bekleniyor, 1 argüman verildi). Orijinal çıktı: \"Kayıt tamam\" ve ardından TypeError. `def tanit(self):` yazınca \"Elif - Makine\" yazdırılır.",
  "hatali_satir_no": 6,
  "duzeltme": [
   "def tanit(self):"
  ],
  "satir_yon": "Hatalı olan metot tanımı. Bu metot nesneye ait verilere nasıl ulaşacak?",
  "satir_yaygin": {
   "deftanit(ad,bolum):": "Metot verileri parametreden değil, nesneden (self) okuyor. Eksik olan tek şey self."
  },
  "orijinal_cikti": "Kayıt tamam\nTypeError",
  "duzeltilmis_cikti": "Kayıt tamam\nElif - Makine",
  "sebepler": [
   {
    "metin": "Metot tanımında `self` parametresi yok; Python `o.tanit()` çağrısında nesneyi kendiliğinden ilk argüman olarak gönderir.",
    "dogru": true,
    "neden": "Doğru. `o.tanit()` aslında `Ogrenci.tanit(o)` çağrısıdır; parametre almayan metoda 1 argüman gider ve TypeError oluşur."
   },
   {
    "metin": "f-string metot içinde kullanılamaz.",
    "dogru": false,
    "neden": "f-string'ler her yerde kullanılabilir; sorun parametrede."
   },
   {
    "metin": "`__init__` metodu `return self` yazmalıydı.",
    "dogru": false,
    "neden": "`__init__` hiçbir şey döndürmez (None); `return self` yazmak hata verir."
   },
   {
    "metin": "Nesne oluşturulurken `self` de argüman olarak gönderilmeliydi.",
    "dogru": false,
    "neden": "self'i hiçbir zaman elle göndermeyiz; Python kendisi gönderir."
   }
  ],
  "puan": 25
 },
 {
  "id": 4,
  "konu": "Sınıf ve Nesne",
  "tur": "cikti",
  "baslik": "Market Sepeti",
  "metin": "Sepet, Urun nesnelerini bir listede tutuyor. Dikkat: sepete ürünün kopyası değil, kendisi ekleniyor. Programın çıktısını yazın.",
  "kod": "class Urun:\n    def __init__(self, ad, fiyat):\n        self.ad = ad\n        self.fiyat = fiyat\n\nclass Sepet:\n    def __init__(self):\n        self.urunler = []\n\n    def ekle(self, urun, adet=1):\n        for i in range(adet):\n            self.urunler.append(urun)\n\n    def toplam(self):\n        return sum(u.fiyat for u in self.urunler)\n\nelma = Urun(\"Elma\", 25)\nsu = Urun(\"Su\", 10)\ns = Sepet()\ns.ekle(elma, 2)\ns.ekle(su)\nprint(len(s.urunler))\nprint(s.urunler[-1].ad)\nprint(s.toplam())\nelma.fiyat = 30\nprint(s.toplam())",
  "ipuclari": [
   "`adet=1` varsayılan değerdir; `s.ekle(su)` suyu bir kez ekler. `[-1]` son elemandır.",
   "Liste nesnenin kopyasını değil, aynı nesneyi tutar. Fiyat değişince sepet de değişmiş olur: 30+30+10."
  ],
  "cozum": "Liste: [elma, elma, su] → uzunluk 3, son eleman Su. Toplam 25+25+10 = 60. `elma.fiyat = 30` yapılınca listedeki iki eleman da aynı nesne olduğu için toplam 30+30+10 = 70 olur.",
  "cikti": "3\nSu\n60\n70",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "2",
    "mesaj": "`ekle(elma, 2)` elmayı iki kez ekler, ardından su da eklenir: toplam 3 eleman."
   },
   {
    "satir": 4,
    "yanlis": "60",
    "mesaj": "Listede elma nesnesinin kendisi (referansı) iki kez duruyor. `elma.fiyat = 30` sepetteki iki elmayı da etkiler."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 5,
  "konu": "Kapsülleme",
  "tur": "bosluk",
  "baslik": "Lamba",
  "metin": "Parlaklık 0 ile 100 arasında olmalı. Geçersiz bir değer gelirse parlaklık değişmemeli. Üç boşluğu doldurun ve çıktıyı yazın.",
  "kod": "class Lamba:\n    def __init__(self):\n        self.__parlaklik = 40\n\n    def get_parlaklik(self):\n        return [[1]]\n\n    def set_parlaklik(self, deger):\n        if 0 <= deger <= [[2]]:\n            self.__parlaklik = [[3]]\n\nl = Lamba()\nl.set_parlaklik(130)\nprint(l.get_parlaklik())\nl.set_parlaklik(75)\nprint(l.get_parlaklik())",
  "ipuclari": [
   "Private özellik sınıf içinde `self.__isim` diye kullanılır.",
   "Setter'da atanacak değer metoda dışarıdan gelen parametredir."
  ],
  "cozum": "Getter `return self.__parlaklik` olmalı. Koşul `0 <= deger <= 100`, atama `self.__parlaklik = deger`. 130 geçersiz olduğu için ilk çıktı 40, 75 geçerli olduğu için ikinci çıktı 75.",
  "bosluklar": [
   {
    "cevap": [
     "self.__parlaklik"
    ],
    "yon": "Getter gizli özelliğin değerini döndürür. Özellik __init__ içinde nasıl yazılmış?",
    "yaygin": {
     "__parlaklik": "Sınıfın içinde bile özelliğe nesne üzerinden erişilir: self.__parlaklik",
     "self.parlaklik": "Özellik çift alt çizgiyle (private) tanımlandı: self.__parlaklik. self.parlaklik diye bir özellik yok.",
     "parlaklik": "Böyle bir yerel değişken yok. Özellik self.__parlaklik olarak saklanıyor.",
     "40": "40 yazarsan getter her zaman 40 döndürür; set edilen yeni değeri asla göstermez."
    }
   },
   {
    "cevap": [
     "100"
    ],
    "yon": "Üst sınır sorunun metninde verilmiş.",
    "yaygin": {}
   },
   {
    "cevap": [
     "deger"
    ],
    "yon": "Yeni değer metoda hangi parametreyle geliyor?",
    "yaygin": {
     "self.__parlaklik": "Özelliği kendine eşitlemek hiçbir şeyi değiştirmez. Yeni değer parametrede: deger",
     "75": "Sabit sayı yazarsan her geçerli atamada 75 olur. Parametreyi kullanmalısın."
    }
   }
  ],
  "cikti": "40\n75",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "130",
    "mesaj": "130 aralığın dışında; if bloğu çalışmaz ve parlaklık 40 olarak kalır."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 6,
  "konu": "Kapsülleme",
  "tur": "bosluk",
  "baslik": "Termostat",
  "metin": "Sıcaklığı okumak ve güncellemek için property kullanılıyor. Geçerli aralık 10–30. Üç boşluğu doldurun ve çıktıyı yazın.",
  "kod": "class Termostat:\n    def __init__(self):\n        self.__sicaklik = 22\n\n    @[[1]]\n    def sicaklik(self):\n        return self.__sicaklik\n\n    @sicaklik.[[2]]\n    def sicaklik(self, yeni_deger):\n        if 10 <= yeni_deger <= 30:\n            self.__sicaklik = [[3]]\n        else:\n            print(\"Geçersiz sıcaklık:\", yeni_deger)\n\nt = Termostat()\nt.sicaklik = 26\nt.sicaklik = 35\nprint(t.sicaklik)",
  "ipuclari": [
   "Okuma metodu `@property`, yazma metodu `@isim.setter` ile işaretlenir.",
   "`t.sicaklik = 35` satırı setter'ı çağırır ve else kısmı çalışır. print kaç satır yazar?"
  ],
  "cozum": "`@property` getter'ı, `@sicaklik.setter` setter'ı tanımlar; atamada `self.__sicaklik = yeni_deger` kullanılır. 26 geçerli; 35 için \"Geçersiz sıcaklık: 35\" yazılır; son satır 26.",
  "bosluklar": [
   {
    "cevap": [
     "property"
    ],
    "yon": "Bir metodu özellik gibi okunabilir yapan dekoratör.",
    "yaygin": {}
   },
   {
    "cevap": [
     "setter"
    ],
    "yon": "Yazma (atama) metodu `@<özellik_adı>.______` biçiminde tanımlanır.",
    "yaygin": {
     "yeni_deger": "Buraya parametre adı değil, dekoratörün türü gelir: @sicaklik.setter",
     "set": "Doğru kelime setter: @sicaklik.setter",
     "getter": "Getter zaten @property ile yazıldı; atama için setter gerekir."
    }
   },
   {
    "cevap": [
     "yeni_deger"
    ],
    "yon": "Atanacak değer parametreden gelir.",
    "yaygin": {
     "26": "Sabit 26 yazarsan her geçerli atamada sıcaklık 26 olur. Parametreyi kullan: yeni_deger",
     "self.__sicaklik": "Kendine eşitlemek hiçbir şeyi değiştirmez."
    }
   }
  ],
  "cikti": "Geçersiz sıcaklık: 35\n26",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "26",
    "mesaj": "35 geçersiz olduğu için else bloğu çalışır ve önce bir uyarı yazdırılır."
   },
   {
    "satir": 2,
    "yanlis": "35",
    "mesaj": "35 aralık dışında, atama yapılmadı; değer 26 olarak kaldı."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 7,
  "konu": "Kapsülleme",
  "tur": "hata",
  "baslik": "Otomat Stoku",
  "metin": "`set_stok(3)` sonrasında `get_stok()` 3 döndürmeli. Hatalı atama satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Otomat:\n    def __init__(self):\n        self.__stok = 8\n\n    def get_stok(self):\n        return self.__stok\n\n    def set_stok(self, deger):\n        if deger >= 0:\n            self.stok = deger\n\no = Otomat()\no.set_stok(3)\nprint(o.get_stok())\nprint(o.stok)",
  "ipuclari": [
   "Atamadan sonra nesnenin içinde kaç tane stok özelliği var? `__stok` ile `stok` aynı şey mi?",
   "Düzeltmeden sonra `o.stok` diye bir özellik artık hiç oluşmaz. O satır ne yapar?"
  ],
  "cozum": "Orijinal kodda `self.stok = 3` yeni bir özellik oluşturur; get_stok 8 döndürür, `o.stok` ise 3 yazar. `self.__stok = deger` ile düzeltince get_stok 3 döndürür; `o.stok` artık hiç yok, bu yüzden AttributeError oluşur.",
  "hatali_satir_no": 10,
  "duzeltme": [
   "self.__stok = deger"
  ],
  "satir_yon": "Atama, __init__'te tanımlanan özellikle aynı isme yapılmalı.",
  "satir_yaygin": {
   "self._stok=deger": "Tek alt çizgi farklı bir özellik olur. __init__ içindeki özellik çift alt çizgili: self.__stok",
   "__stok=deger": "self. olmadan bu sadece yerel bir değişken olur; nesne değişmez."
  },
  "orijinal_cikti": "8\n3",
  "duzeltilmis_cikti": "3\nAttributeError",
  "sebepler": [
   {
    "metin": "`self.stok` yeni ve herkese açık bir özellik oluşturur; gizli `self.__stok` (aslında `_Otomat__stok`) hiç değişmez.",
    "dogru": true,
    "neden": "Doğru. Python'da atama, özellik yoksa onu oluşturur. Bu yüzden nesnede iki ayrı özellik olur: stok=3 ve _Otomat__stok=8."
   },
   {
    "metin": "`deger >= 0` koşulu 3 için False olur.",
    "dogru": false,
    "neden": "3 >= 0 True'dur; atama satırı çalışır ama yanlış özelliğe yapılır."
   },
   {
    "metin": "Getter `return` yerine `print` kullanmalıydı.",
    "dogru": false,
    "neden": "Getter'ın değer döndürmesi doğrudur; sorun setter'da."
   },
   {
    "metin": "Private özelliklere sınıfın içinden de erişilemez.",
    "dogru": false,
    "neden": "Sınıfın içinden self.__stok ile rahatça erişilir; kısıtlama dışarıdan erişim içindir."
   }
  ],
  "puan": 25
 },
 {
  "id": 8,
  "konu": "Kapsülleme",
  "tur": "hata",
  "baslik": "Kahve Makinesi",
  "metin": "Tüketilen miktar pozitif olmalı ve mevcut kahveyi aşmamalı. Koşulu (if satırını) düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class KahveMakinesi:\n    def __init__(self):\n        self.__kahve = 5\n\n    def tuket(self, miktar):\n        if miktar <= self.__kahve:\n            self.__kahve -= miktar\n        else:\n            print(\"Yetersiz kahve\")\n\n    def get_kahve(self):\n        return self.__kahve\n\nk = KahveMakinesi()\nk.tuket(-2)\nk.tuket(9)\nprint(k.get_kahve())",
  "ipuclari": [
   "`tuket(-2)` çağrısında: -2 <= 5 doğru mu? 5 - (-2) kaç eder?",
   "Düzeltilmiş kodda `tuket(-2)` hangi bloğa girer? else ne yazdırıyor?"
  ],
  "cozum": "Orijinal: -2 kabul edilir, kahve 7 olur. 9 > 7 olduğu için \"Yetersiz kahve\" yazılır, sonuç 7. Düzeltilmiş (`0 < miktar <= self.__kahve`): -2 de else'e düşer, yani iki kez \"Yetersiz kahve\" yazılır ve kahve 5 kalır.",
  "hatali_satir_no": 6,
  "duzeltme": [
   "if 0 < miktar <= self.__kahve:",
   "if miktar > 0 and miktar <= self.__kahve:",
   "if miktar <= self.__kahve and miktar > 0:",
   "if 0 < miktar and miktar <= self.__kahve:"
  ],
  "satir_yon": "İki koşul birlikte sağlanmalı: miktar > 0 ve miktar <= self.__kahve.",
  "satir_yaygin": {
   "if0<=miktar<=self.__kahve:": "0 da kabul edilirse koşul \"pozitif\" olmaz. Sıfırı dışarıda bırak: 0 < miktar",
   "ifmiktar>0:": "Pozitiflik kontrolünü ekledin ama mevcut kahveyi aşmama koşulunu sildin; ikisi birlikte olmalı."
  },
  "orijinal_cikti": "Yetersiz kahve\n7",
  "duzeltilmis_cikti": "Yetersiz kahve\nYetersiz kahve\n5",
  "sebepler": [
   {
    "metin": "Koşul negatif miktarı engellemiyor; `-2` çıkarılınca kahve artıp 7 oluyor.",
    "dogru": true,
    "neden": "Doğru. 5 - (-2) = 7. Negatif sayılar `miktar <= self.__kahve` koşulunu her zaman geçer."
   },
   {
    "metin": "`-=` operatörü private özelliklerde çalışmaz.",
    "dogru": false,
    "neden": "`-=` sorunsuz çalışır; sorun negatif değerin içeri alınmasında."
   },
   {
    "metin": "get_kahve metodu yanlış özelliği döndürüyor.",
    "dogru": false,
    "neden": "get_kahve doğru özelliği (self.__kahve) döndürüyor."
   },
   {
    "metin": "else bloğu return içermediği için hata oluşuyor.",
    "dogru": false,
    "neden": "else bloğunda return olması gerekmiyor; program hatasız çalışıyor."
   }
  ],
  "puan": 25
 },
 {
  "id": 9,
  "konu": "Kapsülleme",
  "tur": "cikti",
  "baslik": "Banka Hesabı ve Name Mangling",
  "metin": "Private özelliğe dışarıdan atama yapılmaya çalışılıyor. Python'un isim değiştirme (name mangling) kuralını düşünerek çıktıyı yazın.",
  "kod": "class Hesap:\n    def __init__(self, sahip, bakiye):\n        self.sahip = sahip\n        self.__bakiye = bakiye\n\n    def yatir(self, miktar):\n        if miktar > 0:\n            self.__bakiye += miktar\n\n    def bakiye(self):\n        return self.__bakiye\n\nh = Hesap(\"Deniz\", 100)\nh.yatir(50)\nh.yatir(-30)\nh.__bakiye = 9999\nprint(h.bakiye())\nprint(h.__bakiye)\nprint(h._Hesap__bakiye)\nprint(h.__dict__)",
  "ipuclari": [
   "Sınıf içinde `__bakiye` yazılan her yer otomatik olarak `_Hesap__bakiye` olur. Sınıf dışında bu dönüşüm yapılmaz.",
   "`__dict__` nesnenin tüm özelliklerini oluşturulma sırasıyla gösterir: sahip, _Hesap__bakiye, sonra dışarıdan eklenen __bakiye."
  ],
  "cozum": "Bakiye 100+50 = 150 (−30 reddedilir). `h.__bakiye = 9999` sınıf dışında olduğu için isim değiştirilmez; yeni bir özellik oluşur. Metot gerçek bakiyeyi (150), `h.__bakiye` 9999'u, `h._Hesap__bakiye` 150'yi gösterir. Sözlükte üç anahtar vardır.",
  "cikti": "150\n9999\n150\n{'sahip': 'Deniz', '_Hesap__bakiye': 150, '__bakiye': 9999}",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "9999",
    "mesaj": "Sınıf içindeki `self.__bakiye` aslında `_Hesap__bakiye` demektir. Dışarıdaki `h.__bakiye = 9999` ayrı ve yeni bir özellik oluşturur."
   },
   {
    "satir": 1,
    "yanlis": "120",
    "mesaj": "`yatir(-30)` koşulu geçemez (miktar > 0 değil), bakiye değişmez."
   },
   {
    "satir": 2,
    "yanlis": "AttributeError",
    "mesaj": "Bir satır önce `h.__bakiye = 9999` ile dışarıda yeni bir özellik oluşturuldu; artık okunabilir."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 10,
  "konu": "Kapsülleme",
  "tur": "bosluk",
  "baslik": "Korumalı (Protected) Maaş",
  "metin": "Maaş bilgisi alt sınıfların erişebileceği korumalı (protected) bir özellik olarak saklanmalı. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Calisan:\n    def __init__(self, ad, maas):\n        self.ad = ad\n        self.[[1]] = maas\n\nclass Yonetici([[2]]):\n    def maas_goster(self):\n        print(f\"{self.ad}: {self._maas} TL\")\n\n    def zam_yap(self, oran):\n        self._maas = self._maas + self._maas * oran // 100\n\ny = Yonetici(\"Ahmet\", 20000)\ny.zam_yap(10)\ny.[[3]]()",
  "ipuclari": [
   "Protected: `_isim` (tek alt çizgi). Private: `__isim` (çift alt çizgi, adı değişir).",
   "Kalıtım `class Alt(Ust):` biçiminde yazılır. Zam: 20000 * 10 // 100 = 2000."
  ],
  "cozum": "Korumalı özellik `self._maas` olarak tanımlanır ve alt sınıf ona doğrudan erişebilir. `class Yonetici(Calisan)` kalıtımdır. %10 zamdan sonra maaş 22000 olur ve `maas_goster()` \"Ahmet: 22000 TL\" yazdırır.",
  "bosluklar": [
   {
    "cevap": [
     "_maas"
    ],
    "yon": "Alt sınıfta `self._maas` kullanılıyor. Korumalı özellik tek alt çizgiyle başlar.",
    "yaygin": {
     "__maas": "Çift alt çizgi private olur ve adı _Calisan__maas'a dönüşür; Yonetici içindeki self._maas onu bulamaz.",
     "maas": "Alt sınıf self._maas kullanıyor; isim birebir aynı olmalı: _maas"
    }
   },
   {
    "cevap": [
     "Calisan"
    ],
    "yon": "Yonetici, ad ve maaş özelliklerini hangi sınıftan miras alıyor?",
    "yaygin": {}
   },
   {
    "cevap": [
     "maas_goster"
    ],
    "yon": "Ekrana yazdıran metodun adı.",
    "yaygin": {}
   }
  ],
  "cikti": "Ahmet: 22000 TL",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "Ahmet: 20000 TL",
    "mesaj": "Önce `zam_yap(10)` çalıştı: 20000 + 20000*10//100 = 22000."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 11,
  "konu": "Kapsülleme",
  "tur": "cikti",
  "baslik": "Yakıt Deposu",
  "metin": "Deponun kapasitesi 60 litre. Kapasiteyi aşan eklemeler reddediliyor. Çıktıyı yazın. (Karşılaştırma operatörlerine dikkat!)",
  "kod": "class Arac:\n    def __init__(self):\n        self.__kapasite = 60\n        self.__yakit = 45\n\n    def yakit_ekle(self, litre):\n        if litre <= 0:\n            print(\"Geçersiz miktar\")\n        elif self.__yakit + litre > self.__kapasite:\n            bos = self.__kapasite - self.__yakit\n            print(f\"En fazla {bos} litre eklenebilir\")\n        else:\n            self.__yakit += litre\n            print(f\"Depo: {self.__yakit} L\")\n\na = Arac()\na.yakit_ekle(10)\na.yakit_ekle(10)\na.yakit_ekle(0)\na.yakit_ekle(5)",
  "ipuclari": [
   "Her çağrıdan sonra yakıt miktarını not al: 45 → ?",
   "Son çağrıda: 55 + 5 > 60 mı? Eşitlik büyüklük sayılmaz."
  ],
  "cozum": "45+10 = 55 → \"Depo: 55 L\". 55+10 = 65 > 60 → \"En fazla 5 litre eklenebilir\". 0 → \"Geçersiz miktar\". 55+5 = 60, `60 > 60` False → \"Depo: 60 L\".",
  "cikti": "Depo: 55 L\nEn fazla 5 litre eklenebilir\nGeçersiz miktar\nDepo: 60 L",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Depo: 65 L",
    "mesaj": "55 + 10 = 65 > 60 olduğu için elif bloğu çalışır; yakıt eklenmez."
   },
   {
    "satir": 2,
    "yanlis": "En fazla 15 litre eklenebilir",
    "mesaj": "İlk eklemeden sonra depoda 55 litre var; boş alan 60 - 55 = 5."
   },
   {
    "satir": 4,
    "yanlis": "En fazla 5 litre eklenebilir",
    "mesaj": "55 + 5 = 60 ve 60 > 60 False'tur; ekleme yapılır, depo tam dolar."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 12,
  "konu": "Kapsülleme",
  "tur": "hata",
  "baslik": "Not Property'si (Sonsuz Döngü)",
  "metin": "Setter, geçerli notu korumalı özelliğe kaydetmeli. Setter içindeki hatalı atama satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Ogrenci:\n    def __init__(self, ad, notu):\n        self.ad = ad\n        self._notu = notu\n\n    @property\n    def notu(self):\n        return self._notu\n\n    @notu.setter\n    def notu(self, deger):\n        if 0 <= deger <= 100:\n            self.notu = deger\n        else:\n            print(\"Geçersiz not\")\n\no = Ogrenci(\"Ali\", 70)\nprint(o.notu)\no.notu = 150\no.notu = 90\nprint(o.notu)",
  "ipuclari": [
   "`o.notu = 150` çağrısında hangi kısım çalışır? Ya `o.notu = 90` çağrısında?",
   "Setter içindeki `self.notu = ...` satırı yine bir atamadır. Bu atama neyi çağırır?"
  ],
  "cozum": "İlk print 70 yazar. 150 için \"Geçersiz not\" yazılır. 90 geçerli; `self.notu = 90` setter'ı yeniden çağırır ve döngü RecursionError ile biter. `self._notu = deger` ile düzeltince son satır 90 olur.",
  "hatali_satir_no": 13,
  "duzeltme": [
   "self._notu = deger"
  ],
  "satir_yon": "Setter, property'nin kendisine değil, verinin saklandığı özelliğe yazmalı.",
  "satir_yaygin": {
   "self.__notu=deger": "__init__ ve getter `_notu` (tek alt çizgi) kullanıyor. Aynı ismi kullanmalısın.",
   "notu=deger": "self. olmadan yalnızca yerel bir değişken oluşur; nesne değişmez."
  },
  "orijinal_cikti": "70\nGeçersiz not\nRecursionError",
  "duzeltilmis_cikti": "70\nGeçersiz not\n90",
  "sebepler": [
   {
    "metin": "`self.notu = deger` setter'ı tekrar çağırır; setter kendini sonsuza kadar çağırır ve RecursionError oluşur.",
    "dogru": true,
    "neden": "Doğru. `notu` bir property olduğu için ona yapılan her atama yeniden setter'a gider. Veri `_notu` içinde saklanmalı."
   },
   {
    "metin": "150 değeri if koşulunu geçtiği için hata oluşuyor.",
    "dogru": false,
    "neden": "150 if'i geçemez ve \"Geçersiz not\" yazılır. Hata 90 atanırken oluşur."
   },
   {
    "metin": "Getter ve setter aynı isimde olamaz.",
    "dogru": false,
    "neden": "Aynı isimde olmaları zorunludur; property böyle çalışır."
   },
   {
    "metin": "`@notu.setter` yerine `@property.setter` yazılmalıydı.",
    "dogru": false,
    "neden": "Doğru yazım `@notu.setter`'dır."
   }
  ],
  "puan": 25
 },
 {
  "id": 13,
  "konu": "Kapsülleme",
  "tur": "bosluk",
  "baslik": "Hoparlör Ses Düzeyi",
  "metin": "Ses düzeyi 0–100 aralığına sıkıştırılıyor. Marka ise salt okunur (setter'ı yok). İkinci atamada ses düzeyi −5 yapılmak isteniyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Hoparlor:\n    def __init__(self, marka):\n        self.__marka = marka\n        self.__ses = 10\n\n    @property\n    def marka(self):\n        return self.__marka\n\n    @property\n    def ses_duzeyi(self):\n        return self.__ses\n\n    @ses_duzeyi.setter\n    def ses_duzeyi(self, deger):\n        self.__ses = max(0, min(deger, [[1]]))\n\nh = Hoparlor(\"Tını\")\nh.ses_duzeyi = 120\nprint(h.ses_duzeyi)\nh.[[2]] = -5\nprint(h.ses_duzeyi)\nprint(h.[[3]])\nh.marka = \"Başka\"",
  "ipuclari": [
   "`max(0, min(x, 100))` ifadesi x'i 0 ile 100 arasına sıkıştırır.",
   "Setter'ı tanımlanmamış bir property'ye atama yapılırsa Python hata verir. Hata adını son satıra yaz."
  ],
  "cozum": "120 → 100'e kırpılır; −5 → 0'a kırpılır; marka \"Tını\". Setter'ı olmayan `marka` property'sine atama yapılınca AttributeError oluşur.",
  "bosluklar": [
   {
    "cevap": [
     "100"
    ],
    "yon": "min(deger, üst_sınır) ifadesi değeri üst sınırla kırpar.",
    "yaygin": {}
   },
   {
    "cevap": [
     "ses_duzeyi"
    ],
    "yon": "Setter'ı çağırmak için property'nin adına atama yapılır.",
    "yaygin": {
     "__ses": "Dışarıdan `h.__ses` yazmak yeni bir özellik oluşturur, setter çalışmaz.",
     "ses": "Property'nin adı ses_duzeyi."
    }
   },
   {
    "cevap": [
     "marka"
    ],
    "yon": "Markayı okuyan property'nin adı.",
    "yaygin": {
     "__marka": "Dışarıdan h.__marka yazılırsa AttributeError oluşur; property adını kullan: marka"
    }
   }
  ],
  "cikti": "100\n0\nTını\nAttributeError",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "120",
    "mesaj": "Setter değeri `min(120, 100)` = 100'e kırpar."
   },
   {
    "satir": 2,
    "yanlis": "-5",
    "mesaj": "`max(0, min(-5, 100))` = max(0, -5) = 0."
   },
   {
    "satir": 4,
    "yanlis": "Başka",
    "mesaj": "marka property'sinin setter'ı yok; atama yapılınca AttributeError oluşur."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 14,
  "konu": "Nesne İlişkileri",
  "tur": "cikti",
  "baslik": "Departman ve Çalışan (Aggregation)",
  "metin": "Aggregation'da parça (çalışan) bütünden (departman) bağımsız yaşar ve birden fazla bütüne ait olabilir. Çıktıyı yazın.",
  "kod": "class Calisan:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass Departman:\n    def __init__(self, ad):\n        self.ad = ad\n        self.calisanlar = []\n\n    def ekle(self, c):\n        self.calisanlar.append(c)\n\n    def listele(self):\n        print(self.ad + \":\", \", \".join(c.ad for c in self.calisanlar) or \"boş\")\n\nali = Calisan(\"Ali\")\nece = Calisan(\"Ece\")\narge = Departman(\"AR-GE\")\nsatis = Departman(\"Satış\")\narge.ekle(ali)\narge.ekle(ece)\nsatis.ekle(ali)\nali.ad = \"Ali Can\"\narge.listele()\nsatis.listele()\ndel arge\nprint(ece.ad)\nDepartman(\"Depo\").listele()",
  "ipuclari": [
   "Aynı nesne iki listede birden durabilir. Nesne değişince iki liste de bunu görür.",
   "`\", \".join([])` boş string verir; `\"\" or \"boş\"` ise \"boş\" sonucunu verir."
  ],
  "cozum": "Ali'nin adı değişince iki departman da \"Ali Can\" gösterir. `del arge` yalnızca departmanı siler (aggregation); Ece yaşamaya devam eder. Boş departman listelenince \"Depo: boş\" yazılır.",
  "cikti": "AR-GE: Ali Can, Ece\nSatış: Ali Can\nEce\nDepo: boş",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "AR-GE: Ali, Ece",
    "mesaj": "Departmanlar Ali'nin kopyasını değil kendisini tutar; adı \"Ali Can\" olunca her yerde değişir."
   },
   {
    "satir": 2,
    "yanlis": "Satış: Ali",
    "mesaj": "Aynı Ali nesnesi; adı artık \"Ali Can\"."
   },
   {
    "satir": 3,
    "yanlis": "NameError",
    "mesaj": "`del arge` yalnızca departmanı siler. ece bağımsız bir nesne olduğu için yaşamaya devam eder."
   },
   {
    "satir": 4,
    "yanlis": "Depo:",
    "mesaj": "Boş string False sayılır; `\"\" or \"boş\"` ifadesi \"boş\" döndürür."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 15,
  "konu": "Nesne İlişkileri",
  "tur": "bosluk",
  "baslik": "Araba ve Motor (Composition)",
  "metin": "Composition'da bütün (araba) parçayı (motor) kendi içinde üretir ve sahiplenir. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Motor:\n    def __init__(self, hacim):\n        self.hacim = hacim\n\n    def calistir(self):\n        print(f\"{self.hacim}L motor çalıştı\")\n\nclass Araba:\n    def __init__(self, marka, hacim):\n        self.marka = marka\n        self.motor = [[1]](hacim)\n\n    def sur(self):\n        self.[[2]].calistir()\n        print(self.marka, \"yola çıktı\")\n\na = Araba(\"Doğan\", 1.6)\na.sur()\nprint(a.motor.[[3]] * 1000, \"cc\")",
  "ipuclari": [
   "Composition: `self.parca = ParcaSinifi(...)` satırı __init__ içinde yazılır.",
   "Float ile int çarpılınca sonuç float olur: 1.6 * 1000 → 1600.0"
  ],
  "cozum": "`self.motor = Motor(hacim)` composition'dır. `self.motor.calistir()` motoru çalıştırır. 1.6 * 1000 = 1600.0 olduğu için son satır \"1600.0 cc\" olur.",
  "bosluklar": [
   {
    "cevap": [
     "Motor"
    ],
    "yon": "Araba, motor nesnesini kendisi üretiyor. Hangi sınıftan?",
    "yaygin": {}
   },
   {
    "cevap": [
     "motor"
    ],
    "yon": "Arabanın içindeki motor nesnesi hangi özellikte saklanıyor?",
    "yaygin": {
     "Motor": "Burada sınıf değil, arabanın kendi motor nesnesi lazım: self.motor"
    }
   },
   {
    "cevap": [
     "hacim"
    ],
    "yon": "Motor nesnesinin litre bilgisini tutan özellik.",
    "yaygin": {}
   }
  ],
  "cikti": "1.6L motor çalıştı\nDoğan yola çıktı\n1600.0 cc",
  "tuzaklar": [
   {
    "satir": 3,
    "yanlis": "1600 cc",
    "mesaj": "1.6 bir float; 1.6 * 1000 = 1600.0 olarak yazdırılır."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 16,
  "konu": "Nesne İlişkileri",
  "tur": "cikti",
  "baslik": "Müzik Çalar (Çift Yönlü Association)",
  "metin": "Çalar listeyi, liste de çaları tanıyor (çift yönlü bağ). Çıktıyı yazın.",
  "kod": "class Sarki:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass CalmaListesi:\n    def __init__(self, ad):\n        self.ad = ad\n        self.sarkilar = []\n        self.calar = None\n\nclass MuzikCalar:\n    def __init__(self, ad):\n        self.ad = ad\n        self.liste = None\n\n    def listeyi_ayarla(self, liste):\n        self.liste = liste\n        liste.calar = self\n\n    def cal(self):\n        if not self.liste or not self.liste.sarkilar:\n            print(\"Çalınacak şarkı yok\")\n            return\n        print(\" -> \".join(s.ad for s in self.liste.sarkilar))\n\nliste = CalmaListesi(\"Sabah\")\ncalar = MuzikCalar(\"Cep\")\ncalar.cal()\ncalar.listeyi_ayarla(liste)\ncalar.cal()\nliste.sarkilar.append(Sarki(\"Yağmur\"))\nliste.sarkilar.append(Sarki(\"Rüzgar\"))\ncalar.cal()\nprint(liste.calar.ad, \"|\", calar.liste.sarkilar[1].ad)\nprint(liste.calar.liste.ad)",
  "ipuclari": [
   "`not None` True'dur, boş liste de `not []` ile True olur.",
   "`liste.calar.liste` ifadesi bir tur atıp aynı listeye geri döner."
  ],
  "cozum": "İlk iki cal() çağrısında listede şarkı yoktur (önce liste hiç yok, sonra liste boş). Şarkılar eklenince \"Yağmur -> Rüzgar\" yazılır. Çift yönlü bağ sayesinde `liste.calar.ad` \"Cep\", `liste.calar.liste.ad` ise \"Sabah\" olur.",
  "cikti": "Çalınacak şarkı yok\nÇalınacak şarkı yok\nYağmur -> Rüzgar\nCep | Rüzgar\nSabah",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Yağmur -> Rüzgar",
    "mesaj": "Liste bağlandığında henüz şarkı eklenmemişti; `not self.liste.sarkilar` True olur."
   },
   {
    "satir": 5,
    "yanlis": "Cep",
    "mesaj": "`liste.calar` çalar nesnesidir; onun `.liste` özelliği tekrar liste nesnesidir ve adı \"Sabah\"tır."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 17,
  "konu": "Nesne İlişkileri",
  "tur": "hata",
  "baslik": "Ev ve Odalar",
  "metin": "Ev, odalarını kendi içinde oluşturuyor (composition). `toplam_alan()` 56 döndürmeli. Hatalı return satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Oda:\n    def __init__(self, ad, metrekare):\n        self.ad = ad\n        self.metrekare = metrekare\n\nclass Ev:\n    def __init__(self, bilgiler):\n        self.odalar = [Oda(ad, mk) for ad, mk in bilgiler]\n\n    def oda_sayisi(self):\n        return len(self.odalar)\n\n    def toplam_alan(self):\n        return sum(o.metrekare for o in odalar)\n\nev = Ev([(\"Salon\", 28), (\"Mutfak\", 12), (\"Yatak\", 16)])\nprint(\"Oda:\", ev.oda_sayisi())\nprint(\"Alan:\", ev.toplam_alan())",
  "ipuclari": [
   "İlk print sorunsuz çalışır. İkinci metot neden farklı davranıyor? İki metodu karşılaştır.",
   "`len(self.odalar)` ile `for o in odalar` arasındaki fark ne?"
  ],
  "cozum": "İlk satır \"Oda: 3\" yazar; `toplam_alan` içinde self eksik olduğu için NameError oluşur. `self.odalar` ile düzeltince 28 + 12 + 16 = 56 → \"Alan: 56\" yazılır.",
  "hatali_satir_no": 14,
  "duzeltme": [
   "return sum(o.metrekare for o in self.odalar)"
  ],
  "satir_yon": "Metot içinde nesnenin özelliklerine hangi önekle ulaşılır?",
  "satir_yaygin": {},
  "orijinal_cikti": "Oda: 3\nNameError",
  "duzeltilmis_cikti": "Oda: 3\nAlan: 56",
  "sebepler": [
   {
    "metin": "`odalar` bir nesne özelliğidir; metot içinde `self.odalar` yazılmalı. Aksi hâlde Python bu isimde bir değişken arar ve bulamaz.",
    "dogru": true,
    "neden": "Doğru. self olmadan `odalar` yerel veya global bir değişken sanılır ve NameError oluşur."
   },
   {
    "metin": "`sum()` generator ifadesiyle kullanılamaz.",
    "dogru": false,
    "neden": "`sum(x for x in ...)` geçerli ve yaygın bir kullanımdır."
   },
   {
    "metin": "Oda nesneleri Ev'in dışında oluşturulmalıydı.",
    "dogru": false,
    "neden": "Bu composition örneği; odaları evin içinde üretmek doğrudur."
   },
   {
    "metin": "List comprehension `__init__` içinde kullanılamaz.",
    "dogru": false,
    "neden": "Kullanılabilir; oda_sayisi zaten 3 döndürüyor."
   }
  ],
  "puan": 25
 },
 {
  "id": 18,
  "konu": "Nesne İlişkileri",
  "tur": "bosluk",
  "baslik": "Restoran Siparişi",
  "metin": "Sipariş kalemleri siparişin içinde oluşturuluyor (composition). Kurye siparişi dışarıdan alıp kullanıyor (association). Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class SiparisKalemi:\n    def __init__(self, ad, adet, fiyat):\n        self.ad = ad\n        self.adet = adet\n        self.fiyat = fiyat\n\n    def ara_toplam(self):\n        return self.adet * self.fiyat\n\nclass Siparis:\n    def __init__(self, masa):\n        self.masa = masa\n        self.kalemler = []\n\n    def ekle(self, ad, adet, fiyat):\n        self.kalemler.[[1]](SiparisKalemi(ad, adet, fiyat))\n\n    def toplam(self):\n        return sum(k.[[2]]() for k in self.kalemler)\n\nclass Kurye:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def teslim_et(self, siparis, adres):\n        print(f\"{self.ad} -> {adres}: {siparis.[[3]]()} TL\")\n\ns = Siparis(5)\ns.ekle(\"Kebap\", 2, 300)\ns.ekle(\"Ayran\", 3, 30)\nKurye(\"Yusuf\").teslim_et(s, \"Park Mah.\")\nprint(len(s.kalemler), s.kalemler[0].ara_toplam())",
  "ipuclari": [
   "Kebap: 2 × 300, Ayran: 3 × 30.",
   "Kurye siparişi parametre olarak alıyor; siparişin toplam metodunu çağırması gerekiyor."
  ],
  "cozum": "`append` kalemi listeye ekler, `toplam` her kalemin `ara_toplam()` sonucunu toplar: 600 + 90 = 690. Son satır: 2 kalem var, ilkinin ara toplamı 600.",
  "bosluklar": [
   {
    "cevap": [
     "append"
    ],
    "yon": "Listenin sonuna eleman ekleyen metot.",
    "yaygin": {
     "add": "Listelerde add yok, append var.",
     "ekle": "ekle Siparis'in metodu; listeye eleman eklemek için append kullanılır."
    }
   },
   {
    "cevap": [
     "ara_toplam"
    ],
    "yon": "Her kalemin adet × fiyat sonucunu veren metot.",
    "yaygin": {}
   },
   {
    "cevap": [
     "toplam"
    ],
    "yon": "Siparişin genel toplamını veren metot.",
    "yaygin": {}
   }
  ],
  "cikti": "Yusuf -> Park Mah.: 690 TL\n2 600",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "2 690",
    "mesaj": "`s.kalemler[0]` kebaptır: 2 × 300 = 600."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 19,
  "konu": "Kalıtım",
  "tur": "bosluk",
  "baslik": "Elektrikli Araç ve super()",
  "metin": "ElektrikliArac, Arac sınıfından türüyor ve ortak özellikleri üst sınıfın yapıcısına bırakıyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Arac:\n    def __init__(self, marka, max_hiz):\n        self.marka = marka\n        self.max_hiz = max_hiz\n\n    def tanit(self):\n        print(f\"{self.marka}, azami hız: {self.max_hiz} km/s\")\n\nclass ElektrikliArac([[1]]):\n    def __init__(self, marka, max_hiz, batarya):\n        [[2]].__init__(marka, max_hiz)\n        self.batarya = batarya\n\n    def menzil(self):\n        return round(self.batarya / 0.18)\n\ne = ElektrikliArac(\"Togg\", 180, 88.5)\ne.[[3]]()\nprint(\"Menzil:\", e.menzil(), \"km\")",
  "ipuclari": [
   "Kalıtım: `class Alt(Ust):`. Üst sınıfın yapıcısı: `super().__init__(...)`.",
   "`round(491.67)` kaç eder?"
  ],
  "cozum": "`class ElektrikliArac(Arac)` ile miras alınır. `super().__init__(marka, max_hiz)` ortak özellikleri ayarlar. `tanit()` miras alınmıştır. 88.5 / 0.18 ≈ 491.67, yuvarlanınca 492 olur.",
  "bosluklar": [
   {
    "cevap": [
     "Arac"
    ],
    "yon": "Üst (parent) sınıfın adı.",
    "yaygin": {}
   },
   {
    "cevap": [
     "super()"
    ],
    "yon": "Üst sınıfa ulaşan yerleşik fonksiyon. Fonksiyon olduğu için parantez ister.",
    "yaygin": {
     "super": "super bir fonksiyondur, parantezle çağrılmalı: super()",
     "Arac": "Arac.__init__ kullanılsaydı self'i de elle vermek gerekirdi: Arac.__init__(self, ...). Burada super() bekleniyor.",
     "self": "self.__init__ yazmak alt sınıfın kendi __init__'ini tekrar çağırır; üst sınıf için super() kullan."
    }
   },
   {
    "cevap": [
     "tanit"
    ],
    "yon": "Üst sınıftan miras alınan, bilgi yazdıran metot.",
    "yaygin": {}
   }
  ],
  "cikti": "Togg, azami hız: 180 km/s\nMenzil: 492 km",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Menzil: 491 km",
    "mesaj": "88.5 / 0.18 = 491.67; round() en yakın tam sayıya yuvarlar: 492."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 20,
  "konu": "Kalıtım",
  "tur": "cikti",
  "baslik": "Kapılar: Override ve super()",
  "metin": "Alt sınıflar bazı metotları eziyor (override), bazıları ise super() ile üst sınıfın davranışını genişletiyor. Çıktıyı yazın.",
  "kod": "class Kapi:\n    def __init__(self, konum):\n        self.konum = konum\n\n    def ac(self):\n        print(f\"{self.konum}: elle açıldı\")\n\n    def kapat(self):\n        print(f\"{self.konum}: kapandı\")\n\nclass OtomatikKapi(Kapi):\n    def ac(self):\n        print(f\"{self.konum}: sensör algıladı\")\n        super().ac()\n\nclass GarajKapisi(Kapi):\n    def kapat(self):\n        print(f\"{self.konum}: motor indiriyor\")\n\nkapilar = [Kapi(\"Ofis\"), OtomatikKapi(\"Giriş\"), GarajKapisi(\"Garaj\")]\nfor k in kapilar:\n    k.ac()\nkapilar[2].kapat()\nkapilar[1].kapat()",
  "ipuclari": [
   "OtomatikKapi.ac() önce kendi satırını yazar, sonra super().ac() ile üst sınıfın satırını yazar: iki satır.",
   "Bir alt sınıf bir metodu tanımlamadıysa üst sınıftakini kullanır."
  ],
  "cozum": "Ofis: 1 satır. Giriş: \"sensör algıladı\" + super ile \"elle açıldı\". Garaj: ac() miras alındığı için \"elle açıldı\". Garaj kapat() ezildiği için \"motor indiriyor\"; Giriş kapat() miras alındığı için \"kapandı\".",
  "cikti": "Ofis: elle açıldı\nGiriş: sensör algıladı\nGiriş: elle açıldı\nGaraj: elle açıldı\nGaraj: motor indiriyor\nGiriş: kapandı",
  "tuzaklar": [
   {
    "satir": 3,
    "yanlis": "Garaj: elle açıldı",
    "mesaj": "OtomatikKapi.ac() içindeki super().ac() üst sınıfın metodunu da çalıştırır; Giriş için iki satır yazılır."
   },
   {
    "satir": 4,
    "yanlis": "Garaj: motor indiriyor",
    "mesaj": "GarajKapisi yalnızca kapat()'ı ezer; ac() üst sınıftan gelir ve \"elle açıldı\" yazar."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 21,
  "konu": "Kalıtım",
  "tur": "hata",
  "baslik": "Daire Şekli",
  "metin": "Daire, Sekil'den türüyor ve rengi üst sınıfın yapıcısıyla ayarlamak istiyor. Hatalı satırı düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Sekil:\n    def __init__(self, renk):\n        self.renk = renk\n\n    def tanimla(self):\n        print(f\"Ben {self.renk} bir şekilim\")\n\nclass Daire(Sekil):\n    def __init__(self, renk, yaricap):\n        Sekil.__init__(renk)\n        self.yaricap = yaricap\n\n    def alan(self):\n        return round(3.14 * self.yaricap ** 2, 2)\n\nprint(\"Başlıyor\")\nd = Daire(\"Kırmızı\", 5)\nprint(d.alan())\nd.tanimla()",
  "ipuclari": [
   "Hata hangi satırda oluşuyor? \"Başlıyor\" yazıldıktan sonra nesne oluşturulurken.",
   "`Sinif.metot(...)` biçiminde çağırırken self'i senin vermen gerekir."
  ],
  "cozum": "Orijinal: \"Başlıyor\" yazılır, ardından `Daire(...)` sırasında TypeError oluşur (renk argümanı eksik). Düzeltince alan 3.14 × 25 = 78.5 olur ve \"Ben Kırmızı bir şekilim\" yazılır.",
  "hatali_satir_no": 10,
  "duzeltme": [
   "super().__init__(renk)",
   "Sekil.__init__(self, renk)",
   "super(Daire, self).__init__(renk)"
  ],
  "satir_yon": "Üst sınıfın yapıcısını ya super() ile ya da sınıf adıyla birlikte self'i vererek çağır.",
  "satir_yaygin": {
   "super.__init__(renk)": "super bir fonksiyondur, parantez gerekir: super().__init__(renk)",
   "super().__init__(self,renk)": "super() self'i zaten kendisi gönderir; self'i tekrar yazarsan fazladan argüman olur."
  },
  "orijinal_cikti": "Başlıyor\nTypeError",
  "duzeltilmis_cikti": "Başlıyor\n78.5\nBen Kırmızı bir şekilim",
  "sebepler": [
   {
    "metin": "Metot sınıf adıyla çağrılınca self kendiliğinden gönderilmez; `renk` self yerine geçer ve bir argüman eksik kalır.",
    "dogru": true,
    "neden": "Doğru. `Sekil.__init__(renk)` çağrısında \"Kırmızı\" self olur, renk parametresi boş kalır → TypeError. Çözüm: `super().__init__(renk)` veya `Sekil.__init__(self, renk)`."
   },
   {
    "metin": "Alt sınıflar kendi `__init__` metodunu tanımlayamaz.",
    "dogru": false,
    "neden": "Tanımlayabilir; sadece üst sınıfın yapıcısını doğru çağırmaları gerekir."
   },
   {
    "metin": "`renk` özelliği Daire içinde private olmalıydı.",
    "dogru": false,
    "neden": "Erişim belirleyici bu hatayla ilgili değil."
   },
   {
    "metin": "`alan()` metodu return yerine print kullanmalıydı.",
    "dogru": false,
    "neden": "alan() doğru çalışıyor; program oraya kadar gelemiyor bile."
   }
  ],
  "puan": 25
 },
 {
  "id": 22,
  "konu": "Kalıtım",
  "tur": "cikti",
  "baslik": "Robot Ailesi: isinstance ve type",
  "metin": "`isinstance` miras zincirini de hesaba katar, `type(...) is` ise yalnızca tam sınıfı kontrol eder. Çıktıyı yazın.",
  "kod": "class Robot:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass MobilRobot(Robot):\n    def __init__(self, ad, teker):\n        super().__init__(ad)\n        self.teker = teker\n\nclass TemizlikRobotu(MobilRobot):\n    pass\n\nr = TemizlikRobotu(\"Süpürgeç\", 4)\nm = MobilRobot(\"Gezgin\", 6)\nprint(r.ad, r.teker)\nprint(isinstance(r, Robot), isinstance(m, TemizlikRobotu))\nprint(type(r) is MobilRobot, type(m) is MobilRobot)\nprint(isinstance(r, MobilRobot) and not isinstance(m, Robot))\nprint(type(r).__name__)",
  "ipuclari": [
   "TemizlikRobotu kendi __init__'ini yazmadığı için MobilRobot'unkini kullanır (ad, teker).",
   "isinstance(nesne, ÜstSınıf) True'dur. isinstance(nesne, AltSınıf) ise False'tur."
  ],
  "cozum": "r: TemizlikRobotu → hem MobilRobot hem Robot. m: MobilRobot → TemizlikRobotu değil. type() tam sınıfı verir. Satırlar: \"Süpürgeç 4\", \"True False\", \"False True\", \"False\", \"TemizlikRobotu\".",
  "cikti": "Süpürgeç 4\nTrue False\nFalse True\nFalse\nTemizlikRobotu",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "True True",
    "mesaj": "m bir MobilRobot'tur; alt sınıf olan TemizlikRobotu değildir. Miras aşağıdan yukarıya doğrudur."
   },
   {
    "satir": 3,
    "yanlis": "True True",
    "mesaj": "type(r) TemizlikRobotu'dur; `is MobilRobot` False döner."
   },
   {
    "satir": 4,
    "yanlis": "True",
    "mesaj": "m bir Robot olduğu için `not isinstance(m, Robot)` False olur; `True and False` = False."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 23,
  "konu": "Kalıtım",
  "tur": "bosluk",
  "baslik": "Akıllı Sensör: Çoklu Kalıtım ve MRO",
  "metin": "AkilliSensor iki modülden miras alıyor. `durum()` çağrısının batarya mesajını yazması isteniyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class KablosuzModul:\n    def baglan(self):\n        print(\"Wi-Fi bağlandı\")\n\n    def durum(self):\n        print(\"Durum: kablosuz\")\n\nclass BataryaModulu:\n    def sarj_et(self):\n        print(\"Şarj ediliyor\")\n\n    def durum(self):\n        print(\"Durum: batarya %85\")\n\nclass AkilliSensor([[1]], KablosuzModul):\n    pass\n\ns = AkilliSensor()\ns.baglan()\ns.durum()\nprint([c.__name__ for c in AkilliSensor.[[2]]()])",
  "ipuclari": [
   "`class C(A, B)`: bir metot aranırken önce C'ye, sonra A'ya, sonra B'ye bakılır.",
   "Her sınıfın en sonunda `object` vardır."
  ],
  "cozum": "`class AkilliSensor(BataryaModulu, KablosuzModul)` olunca durum() BataryaModulu'nden gelir. baglan() yalnızca KablosuzModul'de olduğu için oradan gelir. `mro()` sonucu: ['AkilliSensor', 'BataryaModulu', 'KablosuzModul', 'object'].",
  "bosluklar": [
   {
    "cevap": [
     "BataryaModulu"
    ],
    "yon": "İki üst sınıfta aynı isimli metot varsa, parantez içinde ilk yazılan sınıfınki kullanılır.",
    "yaygin": {
     "KablosuzModul": "KablosuzModul zaten ikinci sırada. İlk sıraya batarya mesajını yazan sınıf gelmeli."
    }
   },
   {
    "cevap": [
     "mro"
    ],
    "yon": "Metot arama sırasını (Method Resolution Order) liste olarak döndüren metot.",
    "yaygin": {
     "__mro__": "__mro__ bir özelliktir (tuple), parantezle çağrılmaz. Burada metot hâli lazım: mro"
    }
   }
  ],
  "cikti": "Wi-Fi bağlandı\nDurum: batarya %85\n['AkilliSensor', 'BataryaModulu', 'KablosuzModul', 'object']",
  "tuzaklar": [
   {
    "satir": 3,
    "yanlis": "['AkilliSensor', 'KablosuzModul', 'BataryaModulu', 'object']",
    "mesaj": "MRO, parantez içindeki yazılış sırasını izler: önce BataryaModulu."
   }
  ],
  "cikti_yon": "",
  "puan": 20
 },
 {
  "id": 24,
  "konu": "Kalıtım",
  "tur": "cikti",
  "baslik": "Elmas Problemi ve super() Zinciri",
  "metin": "D sınıfı hem C'den hem B'den türüyor; hepsi super() ile zinciri sürdürüyor. MRO sırasını düşünerek çıktıyı yazın.",
  "kod": "class A:\n    def selam(self):\n        print(\"A\")\n\nclass B(A):\n    def selam(self):\n        print(\"B başla\")\n        super().selam()\n        print(\"B bitti\")\n\nclass C(A):\n    def selam(self):\n        print(\"C\")\n        super().selam()\n\nclass D(C, B):\n    def selam(self):\n        print(\"D\")\n        super().selam()\n\nD().selam()\nprint([k.__name__ for k in D.mro()])",
  "ipuclari": [
   "Önce MRO'yu bul: D → C → B → A → object.",
   "super() \"üst sınıf\" değil, MRO'da sıradaki sınıf demektir. B, A'yı çağırdıktan sonra kendi kalan satırını yazar."
  ],
  "cozum": "MRO: D, C, B, A, object. D yazar → C yazar → C'nin super()'i B'ye gider: \"B başla\" → A → B devam eder: \"B bitti\". Son satır MRO listesidir.",
  "cikti": "D\nC\nB başla\nA\nB bitti\n['D', 'C', 'B', 'A', 'object']",
  "tuzaklar": [
   {
    "satir": 3,
    "yanlis": "A",
    "mesaj": "C içindeki super(), A'ya değil MRO'da C'den sonraki sınıfa, yani B'ye gider."
   },
   {
    "satir": 4,
    "yanlis": "B bitti",
    "mesaj": "B önce super().selam() ile A'yı çağırır. \"B bitti\" ancak A yazdırıldıktan sonra gelir."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 25,
  "konu": "Kalıtım",
  "tur": "hata",
  "baslik": "Temizlik Robotu Yapıcısı",
  "metin": "TemizlikRobotu, MobilRobot'tan türüyor ve tekerlek sayısını da üst sınıfa iletmeli. TemizlikRobotu içindeki hatalı super satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Robot:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass MobilRobot(Robot):\n    def __init__(self, ad, teker):\n        Robot.__init__(self, ad)\n        self.teker = teker\n\nclass TemizlikRobotu(MobilRobot):\n    def __init__(self, ad, teker, hazne):\n        super().__init__(ad)\n        self.hazne = hazne\n\nm = MobilRobot(\"Gezgin\", 6)\nprint(m.ad, m.teker)\nr = TemizlikRobotu(\"Süpürgeç\", 4, 0.8)\nprint(r.ad, r.teker, r.hazne)",
  "ipuclari": [
   "İlk iki satır sorunsuz çalışır. Hata TemizlikRobotu nesnesi oluşturulurken mi, yazdırılırken mi oluşuyor?",
   "MobilRobot'un imzası: `__init__(self, ad, teker)`."
  ],
  "cozum": "Orijinal: \"Gezgin 6\" yazılır, ardından `TemizlikRobotu(...)` TypeError verir. `super().__init__(ad, teker)` ile düzeltince \"Süpürgeç 4 0.8\" yazılır.",
  "hatali_satir_no": 12,
  "duzeltme": [
   "super().__init__(ad, teker)",
   "MobilRobot.__init__(self, ad, teker)",
   "super().__init__(ad=ad, teker=teker)"
  ],
  "satir_yon": "Üst sınıf MobilRobot'un __init__ metodu kaç parametre bekliyor?",
  "satir_yaygin": {
   "super().__init__(ad,teker,hazne)": "MobilRobot'un yapıcısı yalnızca ad ve teker alır; hazne'yi alt sınıf kendisi ayarlıyor.",
   "Robot.__init__(self,ad)": "Robot'a gidersen teker hiç ayarlanmaz ve r.teker AttributeError verir. Doğrudan üst sınıf MobilRobot."
  },
  "orijinal_cikti": "Gezgin 6\nTypeError",
  "duzeltilmis_cikti": "Gezgin 6\nSüpürgeç 4 0.8",
  "sebepler": [
   {
    "metin": "super() burada MobilRobot.__init__'i çağırır; bu metot (ad, teker) bekler ama yalnızca ad verilmiş.",
    "dogru": true,
    "neden": "Doğru. Eksik argüman yüzünden TypeError oluşur. Doğru çağrı: `super().__init__(ad, teker)`."
   },
   {
    "metin": "super() her zaman en üstteki Robot sınıfına gider.",
    "dogru": false,
    "neden": "super() bir üstteki sınıfa (MRO'da sıradakine) gider, yani MobilRobot'a."
   },
   {
    "metin": "Bir sınıfta hem `Robot.__init__` hem `super()` kullanılamaz.",
    "dogru": false,
    "neden": "İkisi de geçerlidir; farklı sınıflarda farklı yöntem kullanmak hataya yol açmaz."
   },
   {
    "metin": "`hazne` özelliği super()'den önce tanımlanmalıydı.",
    "dogru": false,
    "neden": "Sıra burada önemli değil; sorun eksik argüman."
   }
  ],
  "puan": 25
 },
 {
  "id": 26,
  "konu": "Polimorfizm",
  "tur": "cikti",
  "baslik": "Maaş Kartları",
  "metin": "Aynı `kart()` metodu her sınıfta, o sınıfın kendi `maas()` metodunu çağırıyor. Çıktıyı yazın.",
  "kod": "class Calisan:\n    def __init__(self, ad, taban):\n        self.ad = ad\n        self.taban = taban\n\n    def maas(self):\n        return self.taban\n\n    def kart(self):\n        return f\"{self.ad} ({type(self).__name__}): {self.maas()} TL\"\n\nclass Muhendis(Calisan):\n    def maas(self):\n        return self.taban + 15000\n\nclass Stajyer(Calisan):\n    def maas(self):\n        return self.taban // 2\n\nclass Teknisyen(Calisan):\n    pass\n\nekip = [Muhendis(\"Ece\", 40000), Stajyer(\"Can\", 20000), Teknisyen(\"Efe\", 30000)]\ntoplam = 0\nfor k in ekip:\n    print(k.kart())\n    toplam += k.maas()\nprint(\"Toplam:\", toplam)",
  "ipuclari": [
   "`self.maas()` her zaman nesnenin kendi sınıfındaki metodu çağırır (polimorfizm).",
   "Stajyer: 20000 // 2 = 10000. Toplamı da sen hesapla."
  ],
  "cozum": "Ece: 40000 + 15000 = 55000; Can: 20000 // 2 = 10000; Efe: override yok → 30000. Sınıf adları type(self).__name__ ile gelir. Toplam: 95000.",
  "cikti": "Ece (Muhendis): 55000 TL\nCan (Stajyer): 10000 TL\nEfe (Teknisyen): 30000 TL\nToplam: 95000",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "Ece (Calisan): 55000 TL",
    "mesaj": "`type(self)` nesnenin gerçek sınıfını verir: Muhendis."
   },
   {
    "satir": 1,
    "yanlis": "Ece (Muhendis): 40000 TL",
    "mesaj": "kart() içindeki `self.maas()` Muhendis'in ezilmiş metodunu çağırır: 40000 + 15000."
   },
   {
    "satir": 3,
    "yanlis": "Efe (Calisan): 30000 TL",
    "mesaj": "Teknisyen metotları miras alır ama type(self) yine Teknisyen'dir."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 27,
  "konu": "Polimorfizm",
  "tur": "bosluk",
  "baslik": "Fabrika Hücresi",
  "metin": "Hücredeki her robot `gorev()` metodunu kendi bildiği gibi yapıyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Robot:\n    def __init__(self, kod):\n        self.kod = kod\n\n    def gorev(self):\n        return \"Görev tanımsız\"\n\nclass KaynakRobotu(Robot):\n    def [[1]](self):\n        return \"kaynak yapıyor\"\n\nclass BoyaRobotu(Robot):\n    def gorev(self):\n        return \"boya püskürtüyor\"\n\nclass BakimRobotu(Robot):\n    pass\n\nhucre = [KaynakRobotu(\"KR-1\"), BoyaRobotu(\"BR-2\"), BakimRobotu(\"BK-3\")]\nfor r in [[2]]:\n    print(f\"{r.kod}: {r.[[3]]()}\")",
  "ipuclari": [
   "Override = alt sınıfta aynı isimde metot yazmak.",
   "Metodu olmayan alt sınıf, üst sınıfın sürümünü kullanır."
  ],
  "cozum": "`def gorev(self)` override'dır. Döngü `hucre` listesinde döner ve her robot için `r.gorev()` çağrılır. BakimRobotu üst sınıfın \"Görev tanımsız\" sonucunu döndürür.",
  "bosluklar": [
   {
    "cevap": [
     "gorev"
    ],
    "yon": "Üst sınıftaki metodu ezmek için alt sınıfta aynı isimle tanımlanır.",
    "yaygin": {}
   },
   {
    "cevap": [
     "hucre"
    ],
    "yon": "Üzerinde dönülecek robot listesinin adı.",
    "yaygin": {}
   },
   {
    "cevap": [
     "gorev"
    ],
    "yon": "Her robotta çağrılacak ortak metot.",
    "yaygin": {}
   }
  ],
  "cikti": "KR-1: kaynak yapıyor\nBR-2: boya püskürtüyor\nBK-3: Görev tanımsız",
  "tuzaklar": [
   {
    "satir": 3,
    "yanlis": "BK-3: ",
    "mesaj": "BakimRobotu gorev()'i ezmediği için üst sınıfın metodu çalışır: \"Görev tanımsız\"."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 28,
  "konu": "Polimorfizm",
  "tur": "cikti",
  "baslik": "Şarj İstasyonu (Duck Typing)",
  "metin": "Bu sınıfların ortak bir üst sınıfı yok. Ama hepsinde `sarj_et` metodu olduğu için aynı döngüde kullanılabiliyorlar. Çıktıyı yazın.",
  "kod": "class Drone:\n    def __init__(self, kod):\n        self.kod = kod\n        self.batarya = 20\n\n    def sarj_et(self, dk):\n        self.batarya = min(100, self.batarya + dk * 2)\n        return f\"Drone {self.kod}: %{self.batarya}\"\n\nclass Togg:\n    def __init__(self, plaka):\n        self.plaka = plaka\n        self.batarya = 35\n\n    def sarj_et(self, dk):\n        self.batarya = min(100, self.batarya + dk)\n        return f\"Togg {self.plaka}: %{self.batarya}\"\n\nclass Forklift:\n    def __init__(self, no):\n        self.no = no\n        self.aku = 50\n\n    def sarj_et(self, dk):\n        self.aku = min(100, self.aku + dk // 4)\n        return f\"Forklift {self.no}: %{self.aku}\"\n\nistasyon = [Drone(\"D7\"), Togg(\"34 TG 01\"), Forklift(3)]\nfor cihaz in istasyon:\n    print(cihaz.sarj_et(45))\nprint(istasyon[0].sarj_et(10))",
  "ipuclari": [
   "Drone: 20 + 45×2, ama en fazla 100.",
   "`45 // 4` kaç eder? Nesnelerin durumu (batarya) çağrılar arasında korunur."
  ],
  "cozum": "Drone 20+90 → 100 ile sınırlanır. Togg 35+45 = 80. Forklift 50 + 45//4 = 50 + 11 = 61. Drone tekrar şarj edilince hâlâ 100.",
  "cikti": "Drone D7: %100\nTogg 34 TG 01: %80\nForklift 3: %61\nDrone D7: %100",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "Drone D7: %110",
    "mesaj": "min(100, 110) = 100; batarya 100'ü aşamaz."
   },
   {
    "satir": 3,
    "yanlis": "Forklift 3: %61.25",
    "mesaj": "`//` tam sayı bölmesidir: 45 // 4 = 11. Sonuç 50 + 11 = 61."
   },
   {
    "satir": 4,
    "yanlis": "Drone D7: %40",
    "mesaj": "Drone'un bataryası artık 100; min(100, 100 + 20) = 100."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 29,
  "konu": "Polimorfizm",
  "tur": "hata",
  "baslik": "Bakım Aralığı",
  "metin": "Genel motorlar 300, dizel motorlar 500, elektrik motorları 2000 saatte bir bakım görmeli. İlk `if` koşulunu düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Motor:\n    def __init__(self, model):\n        self.model = model\n\nclass DizelMotor(Motor):\n    pass\n\nclass ElektrikMotoru(Motor):\n    pass\n\ndef bakim_araligi(m):\n    if isinstance(m, Motor):\n        return 300\n    elif isinstance(m, DizelMotor):\n        return 500\n    elif isinstance(m, ElektrikMotoru):\n        return 2000\n\nfor m in [Motor(\"Genel\"), DizelMotor(\"S8000\"), ElektrikMotoru(\"E-150\")]:\n    print(m.model, bakim_araligi(m))",
  "ipuclari": [
   "`isinstance(DizelMotor(...), Motor)` sonucu nedir?",
   "`type(m)` nesnenin tam sınıfını verir; mirası hesaba katmaz."
  ],
  "cozum": "Orijinalde üç motor da 300 alır, çünkü hepsi bir Motor'dur. `if type(m) is Motor:` ile düzeltince Genel 300, S8000 500, E-150 2000 olur.",
  "hatali_satir_no": 12,
  "duzeltme": [
   "if type(m) is Motor:",
   "if type(m) == Motor:",
   "if type(m).__name__ == 'Motor':"
  ],
  "satir_yon": "Yalnızca tam olarak Motor sınıfından olan nesneleri yakalayan bir koşul lazım.",
  "satir_yaygin": {
   "ifisinstance(m,DizelMotor):": "Koşulları değiştirirsen sıra da değişmeli. Burada tek satır düzeltiliyor: tam sınıf kontrolü için type(m) is Motor"
  },
  "orijinal_cikti": "Genel 300\nS8000 300\nE-150 300",
  "duzeltilmis_cikti": "Genel 300\nS8000 500\nE-150 2000",
  "sebepler": [
   {
    "metin": "`isinstance` alt sınıfların nesneleri için de True döner; DizelMotor da bir Motor olduğu için ilk koşul hepsini yakalar.",
    "dogru": true,
    "neden": "Doğru. elif'lere hiç sıra gelmez. Tam sınıf kontrolü için `type(m) is Motor` kullanılır (ya da alt sınıflar önce kontrol edilir)."
   },
   {
    "metin": "elif bloklarında isinstance kullanılamaz.",
    "dogru": false,
    "neden": "Her yerde kullanılabilir; sorun ilk koşulun fazla geniş olması."
   },
   {
    "metin": "Fonksiyon sınıfın dışında olduğu için nesnelere erişemez.",
    "dogru": false,
    "neden": "Nesneler parametre olarak geldiği için erişim sorunu yok."
   },
   {
    "metin": "pass içeren sınıflardan nesne üretilemez.",
    "dogru": false,
    "neden": "pass içeren sınıflardan nesne üretilebilir; bu sınıflar üst sınıfın her şeyini miras alır."
   }
  ],
  "puan": 25
 },
 {
  "id": 30,
  "konu": "Soyut Sınıflar",
  "tur": "bosluk",
  "baslik": "Ödeme Sistemi",
  "metin": "Odeme soyut bir sınıf ve her alt sınıf `ode` metodunu yazmak zorunda. tahsil_et yalnızca Odeme türündeki araçları kabul ediyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Odeme([[1]]):\n    @[[2]]\n    def ode(self, tutar):\n        pass\n\nclass KrediKarti(Odeme):\n    def __init__(self, no):\n        self.no = no\n\n    def ode(self, tutar):\n        print(f\"Kart {self.no}: {tutar} TL çekildi\")\n\nclass Havale(Odeme):\n    def __init__(self, iban):\n        self.iban = iban\n\n    def ode(self, tutar):\n        print(f\"IBAN {self.iban}: {tutar} TL gönderildi\")\n\ndef tahsil_et(arac, tutar):\n    if not [[3]](arac, Odeme):\n        print(\"Geçersiz ödeme aracı:\", arac)\n        return\n    arac.ode(tutar)\n\ntahsil_et(KrediKarti(\"**42\"), 250)\ntahsil_et(\"nakit\", 100)\ntahsil_et(Havale(\"TR01\"), 900)",
  "ipuclari": [
   "`from abc import ABC, abstractmethod` satırındaki iki ismi kullan.",
   "\"nakit\" stringi Odeme değildir; uyarı yazılır ve return ile çıkılır."
  ],
  "cozum": "`class Odeme(ABC)` ve `@abstractmethod` soyut yapıyı kurar. `isinstance(arac, Odeme)` kart ve havale için True, \"nakit\" için False döner.",
  "bosluklar": [
   {
    "cevap": [
     "ABC"
    ],
    "yon": "Soyut sınıflar abc modülündeki hangi sınıftan türetilir?",
    "yaygin": {}
   },
   {
    "cevap": [
     "abstractmethod"
    ],
    "yon": "Alt sınıfları bu metodu yazmaya zorlayan dekoratör.",
    "yaygin": {
     "abstract": "Tam adı abstractmethod.",
     "property": "property ile metot zorunlu hâle gelmez; gereken abstractmethod."
    }
   },
   {
    "cevap": [
     "isinstance"
    ],
    "yon": "Bir nesnenin bir sınıftan (ya da onun alt sınıflarından) olup olmadığını kontrol eden fonksiyon.",
    "yaygin": {
     "type": "type() iki argüman alınca başka bir iş yapar. Miras kontrolü için isinstance kullanılır."
    }
   }
  ],
  "cikti": "Kart **42: 250 TL çekildi\nGeçersiz ödeme aracı: nakit\nIBAN TR01: 900 TL gönderildi",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Kart nakit: 100 TL çekildi",
    "mesaj": "\"nakit\" bir string; Odeme türünden değil, bu yüzden isinstance False döner."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 31,
  "konu": "Soyut Sınıflar",
  "tur": "hata",
  "baslik": "Araç Hiyerarşisi",
  "metin": "Otomobil tüm soyut metotları tamamlamalı ki nesnesi üretilebilsin. Otomobil'deki hatalı metot tanımını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Arac(ABC):\n    @abstractmethod\n    def hareket_et(self):\n        pass\n\n    @abstractmethod\n    def yakit_turu(self):\n        pass\n\nclass KaraAraci(Arac):\n    def hareket_et(self):\n        return \"Tekerlek dönüyor\"\n\nclass Otomobil(KaraAraci):\n    def yakit(self):\n        return \"Benzin\"\n\nprint(\"Program başladı\")\no = Otomobil()\nprint(o.hareket_et(), \"-\", o.yakit_turu())",
  "ipuclari": [
   "Bir sınıfın nesnesi üretilebilmesi için tüm soyut metotları tamamlanmış olmalı.",
   "Hata `o = Otomobil()` satırında oluşur; ondan önceki print çalışır."
  ],
  "cozum": "Orijinal: \"Program başladı\" yazılır, ardından TypeError oluşur (soyut sınıftan nesne üretilemez). `def yakit_turu(self):` ile düzeltince \"Tekerlek dönüyor - Benzin\" yazılır.",
  "hatali_satir_no": 17,
  "duzeltme": [
   "def yakit_turu(self):"
  ],
  "satir_yon": "Soyut metodun adı neydi? Alt sınıftaki ad birebir aynı olmalı.",
  "satir_yaygin": {},
  "orijinal_cikti": "Program başladı\nTypeError",
  "duzeltilmis_cikti": "Program başladı\nTekerlek dönüyor - Benzin",
  "sebepler": [
   {
    "metin": "Soyut `yakit_turu` metodu aynı isimle yazılmadığı için Otomobil hâlâ soyut kalır ve nesnesi üretilemez.",
    "dogru": true,
    "neden": "Doğru. `yakit` farklı bir metottur; soyut metot boşta kalır ve `Otomobil()` TypeError verir."
   },
   {
    "metin": "KaraAraci soyut olduğu için Otomobil ondan türeyemez.",
    "dogru": false,
    "neden": "Soyut bir sınıftan türemek serbesttir; eksikleri alt sınıf tamamlar."
   },
   {
    "metin": "ABC sınıflarında return kullanılamaz.",
    "dogru": false,
    "neden": "Böyle bir kural yok."
   },
   {
    "metin": "hareket_et Otomobil içinde tekrar yazılmalıydı.",
    "dogru": false,
    "neden": "hareket_et KaraAraci'dan miras gelir, tekrar yazmaya gerek yok."
   }
  ],
  "puan": 25
 },
 {
  "id": 32,
  "konu": "Soyut Sınıflar",
  "tur": "cikti",
  "baslik": "Isıtıcılar (Soyut Property)",
  "metin": "Her ısıtıcının azami gücü soyut bir property. `guc_ayarla` istenen gücü azami güçle sınırlıyor. Çıktıyı yazın.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Isitici(ABC):\n    @property\n    @abstractmethod\n    def azami_guc(self):\n        pass\n\n    def guc_ayarla(self, istek):\n        guc = min(istek, self.azami_guc)\n        print(f\"{type(self).__name__}: {istek}W istendi -> {guc}W\")\n        return guc\n\nclass Rezistans(Isitici):\n    @property\n    def azami_guc(self):\n        return 3500\n\nclass Induksiyon(Isitici):\n    @property\n    def azami_guc(self):\n        return 2000\n\ntoplam = 0\nfor c in (Rezistans(), Induksiyon(), Rezistans()):\n    toplam += c.guc_ayarla(2500)\nprint(\"Toplam:\", toplam)\nprint(Induksiyon().azami_guc + 1)",
  "ipuclari": [
   "`self.azami_guc` parantezsiz yazılır çünkü bir property'dir.",
   "Fonksiyon değeri hem yazdırıyor hem döndürüyor; toplam döndürülen değerlerle hesaplanıyor."
  ],
  "cozum": "Rezistans 2500 (≤ 3500), İndüksiyon 2000 ile sınırlanır, sonra tekrar Rezistans 2500 → toplam 7000. Son satır 2000 + 1 = 2001.",
  "cikti": "Rezistans: 2500W istendi -> 2500W\nInduksiyon: 2500W istendi -> 2000W\nRezistans: 2500W istendi -> 2500W\nToplam: 7000\n2001",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Induksiyon: 2500W istendi -> 2500W",
    "mesaj": "Induksiyon'un azami gücü 2000; min(2500, 2000) = 2000."
   },
   {
    "satir": 4,
    "yanlis": "Toplam: 7500",
    "mesaj": "2500 + 2000 + 2500 = 7000."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 33,
  "konu": "Soyut Sınıflar",
  "tur": "bosluk",
  "baslik": "Bilet Türleri",
  "metin": "Bilet soyut bir sınıf; alt sınıflar kendi türünü üst sınıfın yapıcısına gönderiyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "from abc import ABC, abstractmethod\n\nclass Bilet(ABC):\n    def __init__(self, tur):\n        self.tur = tur\n\n    @abstractmethod\n    def fiyat(self):\n        pass\n\nclass TamBilet(Bilet):\n    def __init__(self):\n        [[1]](\"TAM\")\n\n    def fiyat(self):\n        return 50\n\nclass OgrenciBileti(Bilet):\n    def __init__(self):\n        super().__init__(\"ÖĞRENCİ\")\n\n    def [[2]](self):\n        return 20\n\nbiletler = [TamBilet(), OgrenciBileti(), TamBilet()]\ngelir = 0\nfor b in biletler:\n    gelir [[3]] b.fiyat()\n    print(b.tur, b.fiyat())\nprint(\"Gelir:\", gelir)\ntry:\n    Bilet(\"BOŞ\")\nexcept TypeError:\n    print(\"Soyut sınıftan nesne üretilemez\")",
  "ipuclari": [
   "Alt sınıfın yapıcısından üst sınıfın yapıcısına: `super().__init__(...)`.",
   "Soyut sınıftan nesne üretmeye çalışmak TypeError verir; burada except o hatayı yakalıyor."
  ],
  "cozum": "`super().__init__(\"TAM\")` türü ayarlar, `def fiyat(self)` soyut metodu tamamlar, `+=` toplar: 120. `Bilet(\"BOŞ\")` TypeError verir ve except bloğu mesajı yazar.",
  "bosluklar": [
   {
    "cevap": [
     "super().__init__"
    ],
    "yon": "OgrenciBileti'nde aynı iş nasıl yapılmış? Ona bak.",
    "yaygin": {
     "super()": "Yalnızca super() yetmez, hangi metodu çağırdığını da yazmalısın: super().__init__",
     "Bilet.__init__": "Sınıf adıyla çağırırsan self'i de elle vermen gerekir. Burada super().__init__ kullan."
    }
   },
   {
    "cevap": [
     "fiyat"
    ],
    "yon": "Soyut metodun adı neydi?",
    "yaygin": {}
   },
   {
    "cevap": [
     "+="
    ],
    "yon": "Geliri her bilet fiyatı kadar artıran birleşik atama operatörü.",
    "yaygin": {
     "=": "= kullanırsan gelir her seferinde son bilet fiyatıyla değiştirilir, toplanmaz."
    }
   }
  ],
  "cikti": "TAM 50\nÖĞRENCİ 20\nTAM 50\nGelir: 120\nSoyut sınıftan nesne üretilemez",
  "tuzaklar": [
   {
    "satir": 4,
    "yanlis": "Gelir: 50",
    "mesaj": "+= ile toplanır: 50 + 20 + 50 = 120."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 34,
  "konu": "Dunder Metotlar",
  "tur": "cikti",
  "baslik": "Süre: __str__ ve __repr__",
  "metin": "`print()` ve f-string, `__str__` metodunu kullanır. Listeler, `repr()` ve `!r` ise `__repr__` metodunu kullanır. Çıktıyı yazın.",
  "kod": "class Sure:\n    def __init__(self, saniye):\n        self.saniye = saniye\n\n    def __str__(self):\n        dk, sn = divmod(self.saniye, 60)\n        return f\"{dk} dk {sn:02d} sn\"\n\n    def __repr__(self):\n        return f\"Sure({self.saniye})\"\n\ns1 = Sure(125)\ns2 = Sure(61)\nprint(s1)\nprint(repr(s2))\nprint([s1, s2])\nprint(f\"Tur: {s2} | ham: {s2!r}\")",
  "ipuclari": [
   "`divmod(125, 60)` = (2, 5).",
   "`{x!r}` f-string içinde repr(x) demektir."
  ],
  "cozum": "125 sn = 2 dk 05 sn. `repr(s2)` → Sure(61). Liste elemanları repr ile yazılır: [Sure(125), Sure(61)]. f-string'de `{s2}` str, `{s2!r}` repr kullanır.",
  "cikti": "2 dk 05 sn\nSure(61)\n[Sure(125), Sure(61)]\nTur: 1 dk 01 sn | ham: Sure(61)",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "2 dk 5 sn",
    "mesaj": "`:02d` biçimi sayıyı en az 2 haneye tamamlar: 05."
   },
   {
    "satir": 3,
    "yanlis": "[2 dk 05 sn, 1 dk 01 sn]",
    "mesaj": "Bir liste yazdırılırken elemanları için __repr__ kullanılır."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 35,
  "konu": "Dunder Metotlar",
  "tur": "bosluk",
  "baslik": "Vektör Operatörleri",
  "metin": "Vektor sınıfı `+`, `-` ve `*` operatörlerini destekliyor ve print edildiğinde okunaklı görünüyor. Boşluklara doğru dunder metot adlarını yazın ve çıktıyı yazın.",
  "kod": "class Vektor:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def [[1]](self, diger):\n        return Vektor(self.x + diger.x, self.y + diger.y)\n\n    def [[2]](self, diger):\n        return Vektor(self.x - diger.x, self.y - diger.y)\n\n    def __mul__(self, k):\n        return Vektor(self.x * k, self.y * k)\n\n    def [[3]](self):\n        return f\"Vektor({self.x}, {self.y})\"\n\na = Vektor(3, 4)\nb = Vektor(1, -2)\nprint(a + b)\nprint(a - b)\nprint((a - b) * 3)",
  "ipuclari": [
   "+ → `__add__`, - → `__sub__`, * → `__mul__`.",
   "`print` önce `__str__`'e bakar, yoksa `__repr__`'ı kullanır; ikisi de kabul."
  ],
  "cozum": "`__add__` ile (4, 2), `__sub__` ile (2, 6), çarpma ile (6, 18). Metne çevirmek için `__str__` (veya `__repr__`) kullanılır.",
  "bosluklar": [
   {
    "cevap": [
     "__add__"
    ],
    "yon": "`+` operatörüne karşılık gelen özel metot.",
    "yaygin": {
     "add": "Özel metotların iki yanında çift alt çizgi olur: __add__",
     "__topla__": "Python'un tanıdığı isim __add__'dir."
    }
   },
   {
    "cevap": [
     "__sub__"
    ],
    "yon": "`-` operatörüne karşılık gelen özel metot (subtract).",
    "yaygin": {
     "__minus__": "Doğrusu __sub__ (subtract)."
    }
   },
   {
    "cevap": [
     "__str__",
     "__repr__"
    ],
    "yon": "print() bir nesneyi metne çevirirken hangi metodu kullanır?",
    "yaygin": {}
   }
  ],
  "cikti": "Vektor(4, 2)\nVektor(2, 6)\nVektor(6, 18)",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Vektor(2, -6)",
    "mesaj": "4 - (-2) = 6."
   },
   {
    "satir": 3,
    "yanlis": "Vektor(2, 6)",
    "mesaj": "Parantezin sonucu 3 ile çarpılır: (2×3, 6×3)."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 36,
  "konu": "Dunder Metotlar",
  "tur": "cikti",
  "baslik": "Ürün Karşılaştırma: __eq__ ve __lt__",
  "metin": "İki ürün barkodları aynıysa eşit sayılıyor; sıralama ise fiyata göre yapılıyor. Çıktıyı yazın.",
  "kod": "class Urun:\n    def __init__(self, barkod, ad, fiyat):\n        self.barkod = barkod\n        self.ad = ad\n        self.fiyat = fiyat\n\n    def __eq__(self, diger):\n        return self.barkod == diger.barkod\n\n    def __lt__(self, diger):\n        return self.fiyat < diger.fiyat\n\n    def __repr__(self):\n        return f\"{self.ad}({self.fiyat})\"\n\nu1 = Urun(\"12\", \"Servo\", 145)\nu2 = Urun(\"13\", \"Step\", 320)\nu3 = Urun(\"12\", \"Servo\", 139)\nprint(u1 == u3, u1 != u2)\nprint(u1 < u2, u3 > u1)\nprint(sorted([u2, u1, u3]))\nprint(max(u1, u2, u3))\nprint(u3 in [u1, u2])",
  "ipuclari": [
   "`!=` için Python __eq__ sonucunun tersini kullanır. `>` için diğer tarafın __lt__ metodu çağrılır.",
   "`sorted` ve `max` karşılaştırırken __lt__ (fiyat) kullanır. `in` ise __eq__ (barkod) kullanır."
  ],
  "cozum": "u1 == u3 True (aynı barkod), u1 != u2 True. u1 < u2 True; u3 > u1 → 145 < 139 False. Fiyata göre sıralı: [Servo(139), Servo(145), Step(320)], en pahalısı Step(320). u3 in [u1, u2] → True.",
  "cikti": "True True\nTrue False\n[Servo(139), Servo(145), Step(320)]\nStep(320)\nTrue",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "False True",
    "mesaj": "Eşitlik barkoda göre: u1 ve u3'ün barkodu aynı (\"12\"), fiyatlarının farklı olması önemli değil."
   },
   {
    "satir": 2,
    "yanlis": "True True",
    "mesaj": "`u3 > u1` aslında `u1 < u3` olarak sorulur: 145 < 139 False."
   },
   {
    "satir": 5,
    "yanlis": "False",
    "mesaj": "`in` operatörü __eq__ kullanır; u3 == u1 True olduğu için sonuç True."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 37,
  "konu": "Dunder Metotlar",
  "tur": "hata",
  "baslik": "Motor Etiketi (__str__)",
  "metin": "`print(m)` motorun model ve gücünü yazdırmalı. `__str__` içindeki hatalı satırı düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Motor:\n    def __init__(self, model, guc):\n        self.model = model\n        self.guc = guc\n\n    def __str__(self):\n        print(f\"{self.model} - {self.guc} kW\")\n\nm = Motor(\"DZ-4000\", 75)\nprint(\"Motor hazır\")\nprint(m)",
  "ipuclari": [
   "`print(m)` önce `m.__str__()` metodunu çalıştırır. Metot çalışırken ekrana bir şey yazar mı?",
   "Metot hiçbir şey döndürmezse sonuç None olur. print, __str__'den None gelince ne yapar?"
  ],
  "cozum": "Orijinal: \"Motor hazır\" yazılır; ardından __str__ içindeki print \"DZ-4000 - 75 kW\" yazar ve None döner, bu da TypeError verir. `return f\"...\"` ile düzeltince \"Motor hazır\" ve \"DZ-4000 - 75 kW\" yazılır.",
  "hatali_satir_no": 7,
  "duzeltme": [
   "return f\"{self.model} - {self.guc} kW\""
  ],
  "satir_yon": "__str__ ekrana yazdırmamalı, bir metin döndürmeli.",
  "satir_yaygin": {
   "returnprint(f\"{self.model}-{self.guc}kW\")": "print() None döndürür; return print(...) yine None döndürür. Metni doğrudan döndür."
  },
  "orijinal_cikti": "Motor hazır\nDZ-4000 - 75 kW\nTypeError",
  "duzeltilmis_cikti": "Motor hazır\nDZ-4000 - 75 kW",
  "sebepler": [
   {
    "metin": "`__str__` bir string döndürmek zorundadır; print kullanıldığı için None döner ve TypeError oluşur.",
    "dogru": true,
    "neden": "Doğru. İçerideki print satırı yine de çalışır (bu yüzden metin bir kez görünür). Ardından None döndüğü için `print(m)` TypeError verir."
   },
   {
    "metin": "`__str__` metodu self parametresi almamalı.",
    "dogru": false,
    "neden": "Tüm nesne metotları gibi self alır."
   },
   {
    "metin": "f-string içinde özelliklere erişilemez.",
    "dogru": false,
    "neden": "Erişilebilir; zaten metin ekrana yazdırılıyor."
   },
   {
    "metin": "print(m) yerine m.__str__() yazılmalıydı.",
    "dogru": false,
    "neden": "print(m) doğru kullanımdır; sorun metodun ne döndürdüğünde."
   }
  ],
  "puan": 25
 },
 {
  "id": 38,
  "konu": "Dunder Metotlar",
  "tur": "bosluk",
  "baslik": "Çalma Listesi: len, [], in",
  "metin": "CalmaListesi; `len()`, köşeli parantezle indeksleme (`cl[0]`) ve `in` operatörünü destekliyor. Boşluklara doğru dunder metot adlarını yazın ve çıktıyı yazın.",
  "kod": "class CalmaListesi:\n    def __init__(self, ad):\n        self.ad = ad\n        self.__sarkilar = []\n\n    def ekle(self, sarki):\n        self.__sarkilar.append(sarki)\n\n    def [[1]](self):\n        return len(self.__sarkilar)\n\n    def [[2]](self, indeks):\n        return self.__sarkilar[indeks]\n\n    def [[3]](self, sarki):\n        return sarki in self.__sarkilar\n\ncl = CalmaListesi(\"Ders\")\nfor s in [\"Nocturne\", \"Clair de Lune\", \"Bolero\"]:\n    cl.ekle(s)\nprint(len(cl))\nprint(cl[0], \"|\", cl[-1])\nprint(\"Bolero\" in cl, \"Tango\" in cl)",
  "ipuclari": [
   "len → `__len__`, [] → `__getitem__`, in → `__contains__`.",
   "`cl[-1]` çağrısı `self.__sarkilar[-1]` olur, yani listenin son elemanı."
  ],
  "cozum": "Üç dunder metot sınıfı liste gibi davranır hâle getirir. Çıktı: 3; \"Nocturne | Bolero\"; \"True False\".",
  "bosluklar": [
   {
    "cevap": [
     "__len__"
    ],
    "yon": "len(nesne) çağrısının arkasındaki metot.",
    "yaygin": {}
   },
   {
    "cevap": [
     "__getitem__"
    ],
    "yon": "nesne[i] ile eleman almanın arkasındaki metot.",
    "yaygin": {
     "__index__": "__index__ başka bir iş yapar; köşeli parantez için __getitem__ kullanılır."
    }
   },
   {
    "cevap": [
     "__contains__"
    ],
    "yon": "x in nesne ifadesinin arkasındaki metot.",
    "yaygin": {
     "__in__": "`in` için Python __contains__ metodunu arar."
    }
   }
  ],
  "cikti": "3\nNocturne | Bolero\nTrue False",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Nocturne | Clair de Lune",
    "mesaj": "-1 indeksi son elemandır: Bolero."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 39,
  "konu": "Dunder Metotlar",
  "tur": "cikti",
  "baslik": "İşlem Süresi: __add__, __mul__, __rmul__",
  "metin": "`sure * 4` ifadesi `__mul__`'u, `3 * sure` ifadesi ise sağdaki nesnenin `__rmul__` metodunu çağırır. Çıktıyı yazın.",
  "kod": "class IslemSuresi:\n    def __init__(self, saniye):\n        self.saniye = saniye\n\n    def __add__(self, diger):\n        return IslemSuresi(self.saniye + diger.saniye)\n\n    def __mul__(self, adet):\n        return IslemSuresi(self.saniye * adet)\n\n    def __rmul__(self, adet):\n        return self * adet\n\n    def __str__(self):\n        dk, sn = divmod(self.saniye, 60)\n        return f\"{dk} dk {sn} sn\"\n\nkesme = IslemSuresi(45)\ndelme = IslemSuresi(80)\nprint(kesme + delme)\nprint(kesme * 4)\nprint(3 * delme)\nprint(2 * kesme + delme)\nprint((kesme + delme).__dict__)",
  "ipuclari": [
   "Saniyeleri hesapla, sonra divmod(x, 60) ile dakika-saniyeye çevir.",
   "İşlem önceliği burada da geçerli: önce `*`, sonra `+`."
  ],
  "cozum": "125 sn → 2 dk 5 sn; 180 → 3 dk 0 sn; 240 → 4 dk 0 sn; 170 → 2 dk 50 sn. __dict__: {'saniye': 125}.",
  "cikti": "2 dk 5 sn\n3 dk 0 sn\n4 dk 0 sn\n2 dk 50 sn\n{'saniye': 125}",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "125",
    "mesaj": "Sonuç bir IslemSuresi nesnesidir; print onun __str__ metodunu kullanır."
   },
   {
    "satir": 4,
    "yanlis": "4 dk 50 sn",
    "mesaj": "Önce çarpma: 2 × 45 = 90, sonra toplama: 90 + 80 = 170 sn."
   },
   {
    "satir": 5,
    "yanlis": "{'saniye': 45}",
    "mesaj": "Toplamın sonucu yeni bir nesnedir: saniye = 125."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 40,
  "konu": "Sınıf ve Statik Metotlar",
  "tur": "cikti",
  "baslik": "Mesai Saati (Sınıf Değişkeni)",
  "metin": "Sınıf değişkeni tüm nesneler tarafından paylaşılır. Ama nesneye aynı isimle atama yapılırsa nesne kendi kopyasını oluşturur. Çıktıyı yazın.",
  "kod": "class Calisan:\n    mesai = 8\n\n    def __init__(self, ad):\n        self.ad = ad\n\n    def bilgi(self):\n        print(f\"{self.ad}: {self.mesai} saat\")\n\nc1 = Calisan(\"Ali\")\nc2 = Calisan(\"Ayşe\")\nCalisan.mesai = 7\nc1.mesai = 9\nc1.bilgi()\nc2.bilgi()\nprint(Calisan.mesai, c1.__dict__)\ndel c1.mesai\nc1.bilgi()\nCalisan.mesai = 6\nc2.bilgi()",
  "ipuclari": [
   "Python önce nesnenin __dict__'ine, bulamazsa sınıfa bakar.",
   "`del c1.mesai` yalnızca nesnenin kendi kopyasını siler."
  ],
  "cozum": "c1: 9 (kendi kopyası), c2: 7 (sınıf). Sınıf 7, c1.__dict__ {'ad': 'Ali', 'mesai': 9}. Silince c1 tekrar 7 görür. Sınıf 6 olunca c2: 6.",
  "cikti": "Ali: 9 saat\nAyşe: 7 saat\n7 {'ad': 'Ali', 'mesai': 9}\nAli: 7 saat\nAyşe: 6 saat",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Ayşe: 9 saat",
    "mesaj": "`c1.mesai = 9` yalnızca c1'e ait bir özellik oluşturur; c2 sınıf değişkenini (7) görür."
   },
   {
    "satir": 3,
    "yanlis": "9 {'ad': 'Ali', 'mesai': 9}",
    "mesaj": "Sınıf değişkeni 7 olarak kaldı; 9 yalnızca c1'in sözlüğünde."
   },
   {
    "satir": 4,
    "yanlis": "Ali: 8 saat",
    "mesaj": "c1'in kendi mesai özelliği silinince yeniden sınıf değişkeni görünür; o da artık 7."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 41,
  "konu": "Sınıf ve Statik Metotlar",
  "tur": "bosluk",
  "baslik": "Sensör Sayacı",
  "metin": "Her yeni sensör oluşturulduğunda ortak sayaç bir artmalı. Sayaç bir sınıf metoduyla okunuyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Sensor:\n    toplam = 0\n\n    def __init__(self, ad):\n        self.ad = ad\n        [[1]].toplam += 1\n\n    @[[2]]\n    def kac_tane(cls):\n        return [[3]].toplam\n\n    @classmethod\n    def sifirla(cls):\n        cls.toplam = 0\n\ns1 = Sensor(\"Sıcaklık\")\ns2 = Sensor(\"Basınç\")\nprint(Sensor.kac_tane(), s1.kac_tane())\nSensor.sifirla()\ns3 = Sensor(\"Nem\")\nprint(Sensor.kac_tane(), s1.toplam)\nprint(s3.__dict__)",
  "ipuclari": [
   "Ortak sayacı artırmak için `SinifAdi.degisken += 1` yazılır.",
   "Sınıf metodu nesne üzerinden de çağrılabilir: `s1.kac_tane()` aynı sonucu verir."
  ],
  "cozum": "`Sensor.toplam += 1` ortak sayacı artırır. `@classmethod` + `cls.toplam` sınıf düzeyinde okur. Çıktı: \"2 2\", sıfırlama ve yeni sensörden sonra \"1 1\", s3'ün sözlüğü {'ad': 'Nem'}.",
  "bosluklar": [
   {
    "cevap": [
     "Sensor",
     "type(self)",
     "self.__class__"
    ],
    "yon": "Sayaç sınıfa ait. Ona sınıf adı üzerinden ulaşılmalı.",
    "yaygin": {
     "self": "self.toplam += 1 nesneye yeni bir özellik yazar; sınıftaki ortak sayaç artmaz.",
     "cls": "__init__ normal bir metottur; burada cls diye bir parametre yok."
    }
   },
   {
    "cevap": [
     "classmethod"
    ],
    "yon": "İlk parametresi cls olan metotları işaretleyen dekoratör.",
    "yaygin": {
     "staticmethod": "staticmethod cls parametresi almaz. cls alan metot classmethod'dur."
    }
   },
   {
    "cevap": [
     "cls",
     "Sensor"
    ],
    "yon": "Sınıf metodunda sınıfın kendisi hangi parametreyle gelir?",
    "yaygin": {}
   }
  ],
  "cikti": "2 2\n1 1\n{'ad': 'Nem'}",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "3 3",
    "mesaj": "sifirla() sayacı 0 yaptı, ardından yalnızca bir sensör (Nem) eklendi: 1."
   },
   {
    "satir": 3,
    "yanlis": "{'ad': 'Nem', 'toplam': 1}",
    "mesaj": "Sayaç sınıfta tutulur; nesnenin sözlüğünde yalnızca ad vardır."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 42,
  "konu": "Sınıf ve Statik Metotlar",
  "tur": "hata",
  "baslik": "Mesai Güncelleme",
  "metin": "Mesai güncellemesi tüm çalışanları etkilemeli (ortak sınıf değişkeni). Metot içindeki hatalı atama satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class Calisan:\n    mesai = 8\n\n    def __init__(self, ad):\n        self.ad = ad\n\n    def mesai_guncelle(self, yeni):\n        if 1 <= yeni <= 12:\n            self.mesai = yeni\n\n    def bilgi(self):\n        print(f\"{self.ad}: {self.mesai}\")\n\nc1 = Calisan(\"Ali\")\nc2 = Calisan(\"Ece\")\nc1.mesai_guncelle(7)\nc1.bilgi()\nc2.bilgi()\nc2.mesai_guncelle(15)\nprint(Calisan.mesai)",
  "ipuclari": [
   "`c1.mesai_guncelle(7)` çağrısından sonra c1.__dict__ içinde ne olur?",
   "c2.mesai_guncelle(15) koşulu geçer mi?"
  ],
  "cozum": "Orijinal: Ali 7, Ece 8, Calisan.mesai 8. Düzeltilmiş (`Calisan.mesai = yeni`): Ali 7, Ece 7, sınıf 7. 15 iki durumda da reddedilir.",
  "hatali_satir_no": 9,
  "duzeltme": [
   "Calisan.mesai = yeni",
   "type(self).mesai = yeni",
   "self.__class__.mesai = yeni"
  ],
  "satir_yon": "Değişiklik nesneye değil, sınıfa yapılmalı.",
  "satir_yaygin": {
   "cls.mesai=yeni": "Bu metot @classmethod değil; burada cls tanımlı değil. Sınıfa adıyla ulaş: Calisan.mesai"
  },
  "orijinal_cikti": "Ali: 7\nEce: 8\n8",
  "duzeltilmis_cikti": "Ali: 7\nEce: 7\n7",
  "sebepler": [
   {
    "metin": "`self.mesai = ...` nesnenin kendi sözlüğüne yeni bir özellik yazar ve sınıf değişkenini yalnızca o nesne için gölgeler.",
    "dogru": true,
    "neden": "Doğru. Yalnızca c1 değişir; c2 ve sınıf 8'de kalır. Sınıf değişkenini değiştirmek için `Calisan.mesai = yeni` yazılır."
   },
   {
    "metin": "15 değeri koşulu geçtiği için mesai 15 olur.",
    "dogru": false,
    "neden": "15 > 12 olduğu için koşul False döner, atama yapılmaz."
   },
   {
    "metin": "bilgi() metodu sınıf değişkenini okuyamaz.",
    "dogru": false,
    "neden": "self.mesai önce nesneye, sonra sınıfa bakar; okuma sorunsuz çalışır."
   },
   {
    "metin": "Sınıf değişkenleri __init__ içinde tanımlanmalıdır.",
    "dogru": false,
    "neden": "Sınıf değişkenleri metotların dışında, sınıfın gövdesinde tanımlanır."
   }
  ],
  "puan": 25
 },
 {
  "id": 43,
  "konu": "Sınıf ve Statik Metotlar",
  "tur": "cikti",
  "baslik": "Sıcaklık Birimi",
  "metin": "Birim, sınıf metoduyla bütün nesneler için değiştiriliyor. Dönüşüm hesabını statik metot yapıyor. Çıktıyı yazın.",
  "kod": "class Sicaklik:\n    birim = \"C\"\n\n    def __init__(self, c):\n        self.c = c\n\n    def goster(self):\n        if self.birim == \"F\":\n            print(f\"{Sicaklik.f_yap(self.c)} F\")\n        else:\n            print(f\"{self.c} C\")\n\n    @classmethod\n    def birim_degistir(cls, yeni):\n        if yeni in (\"C\", \"F\"):\n            cls.birim = yeni\n        else:\n            print(\"Geçersiz birim:\", yeni)\n\n    @staticmethod\n    def f_yap(c):\n        return c * 9 / 5 + 32\n\ns1 = Sicaklik(25)\ns2 = Sicaklik(100)\ns1.goster()\nSicaklik.birim_degistir(\"F\")\ns1.goster()\ns2.goster()\ns2.birim_degistir(\"K\")\nprint(Sicaklik.f_yap(0), s1.birim)",
  "ipuclari": [
   "`/` operatörünün sonucu hep float'tır: 77.0 gibi.",
   "Sınıf metodu nesne üzerinden çağrılsa da (`s2.birim_degistir`) sınıfı değiştirir."
  ],
  "cozum": "25 C → F'ye geçildikten sonra 77.0 F ve 212.0 F. \"K\" geçersiz. f_yap(0) = 32.0, birim F.",
  "cikti": "25 C\n77.0 F\n212.0 F\nGeçersiz birim: K\n32.0 F",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "77 F",
    "mesaj": "`/` bölmesi her zaman float döndürür: 25*9/5 + 32 = 77.0"
   },
   {
    "satir": 3,
    "yanlis": "212 F",
    "mesaj": "100*9/5 + 32 = 212.0 (float)."
   },
   {
    "satir": 5,
    "yanlis": "32.0 C",
    "mesaj": "Birim sınıf düzeyinde F yapıldı; \"K\" reddedildiği için F olarak kaldı."
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 44,
  "konu": "Sınıf ve Statik Metotlar",
  "tur": "bosluk",
  "baslik": "Motor Karşılaştırma",
  "metin": "`karsilastir` ne nesneye ne sınıfa ihtiyaç duyan bir yardımcı metot. Motor sayısı ise sınıf metoduyla okunuyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Motor:\n    sayac = 0\n\n    def __init__(self, model, guc):\n        self.model = model\n        self.guc = guc\n        Motor.sayac += 1\n\n    @classmethod\n    def kac_motor(cls):\n        return cls.sayac\n\n    @[[1]]\n    def karsilastir(m1, m2):\n        if m1.guc > m2.guc:\n            return f\"{m1.model} daha güçlü\"\n        if m1.guc < m2.guc:\n            return f\"{m2.[[2]]} daha güçlü\"\n        return \"Eşit güç\"\n\ne1 = Motor(\"X5\", 220)\ne2 = Motor(\"X7\", 336)\ne3 = Motor(\"S8\", 220)\nprint(Motor.[[3]]())\nprint(Motor.karsilastir(e1, e2))\nprint(Motor.karsilastir(e3, e1))",
  "ipuclari": [
   "self/cls almayan metot: `@staticmethod`.",
   "Üç nesne oluşturuldu; sayaç her __init__'te bir arttı."
  ],
  "cozum": "`@staticmethod` karsilastir'ı yardımcı metot yapar. İkinci return'de `m2.model` kullanılır. `Motor.kac_motor()` → 3, X7 daha güçlü, S8 ile X5 eşit güçte.",
  "bosluklar": [
   {
    "cevap": [
     "staticmethod"
    ],
    "yon": "self veya cls almayan metotları işaretleyen dekoratör.",
    "yaygin": {
     "classmethod": "classmethod ilk parametre olarak cls alır; burada m1 bir motor olurdu ve kayma olurdu. Doğrusu staticmethod."
    }
   },
   {
    "cevap": [
     "model"
    ],
    "yon": "Motorun adını tutan özellik.",
    "yaygin": {}
   },
   {
    "cevap": [
     "kac_motor"
    ],
    "yon": "Sayacı döndüren sınıf metodunun adı.",
    "yaygin": {
     "sayac": "sayac bir değişkendir, çağrılamaz; metot adı kac_motor."
    }
   }
  ],
  "cikti": "3\nX7 daha güçlü\nEşit güç",
  "tuzaklar": [
   {
    "satir": 3,
    "yanlis": "S8 daha güçlü",
    "mesaj": "220 ile 220 eşit; iki if de False olur ve \"Eşit güç\" döner."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 45,
  "konu": "Hata Yönetimi",
  "tur": "cikti",
  "baslik": "Not Ortalaması: try / except / else / finally",
  "metin": "Her derste farklı bir hata oluşabiliyor. `finally` bloğu her durumda, return'den önce bile çalışır. Çıktıyı yazın.",
  "kod": "notlar = {\"fizik\": [70, 85, 90], \"kimya\": [], \"python\": [88, \"yok\"]}\n\ndef ortalama(ders):\n    try:\n        liste = notlar[ders]\n        sonuc = round(sum(liste) / len(liste), 1)\n    except KeyError:\n        print(ders, \"bulunamadı\")\n        return None\n    except ZeroDivisionError:\n        print(ders, \"için not yok\")\n        return 0\n    except TypeError:\n        print(ders, \"listesi bozuk\")\n        return -1\n    else:\n        print(ders, \"hesaplandı\")\n        return sonuc\n    finally:\n        print(\"--\", ders, \"bitti\")\n\nprint(ortalama(\"fizik\"))\nprint(ortalama(\"tarih\"))\nprint(ortalama(\"kimya\"))\nprint(ortalama(\"python\"))",
  "ipuclari": [
   "Sıra: fonksiyonun içindeki print'ler → finally → dışarıdaki print(dönen değer).",
   "fizik: 245/3 ≈ 81.67 → 81.7. tarih: KeyError. kimya: boş liste → ZeroDivisionError. python: 88 + \"yok\" → TypeError."
  ],
  "cozum": "Her ders için önce ilgili except/else mesajı, sonra finally (\"-- ders bitti\"), en son dışarıdaki print dönen değeri yazar: 81.7, None, 0, -1.",
  "cikti": "fizik hesaplandı\n-- fizik bitti\n81.7\ntarih bulunamadı\n-- tarih bitti\nNone\nkimya için not yok\n-- kimya bitti\n0\npython listesi bozuk\n-- python bitti\n-1",
  "tuzaklar": [
   {
    "satir": 1,
    "yanlis": "-- fizik bitti",
    "mesaj": "Fonksiyonun içindeki print'ler, dönen değerin yazdırılmasından önce çalışır: önce \"hesaplandı\"."
   },
   {
    "satir": 3,
    "yanlis": "-- fizik bitti",
    "mesaj": "finally, return değeri dışarıda yazdırılmadan önce çalışır."
   },
   {
    "satir": 3,
    "yanlis": "81.66",
    "mesaj": "round(..., 1) bir ondalık basamağa yuvarlar: 81.7"
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 46,
  "konu": "Hata Yönetimi",
  "tur": "bosluk",
  "baslik": "raise ile Not Doğrulama",
  "metin": "Setter geçersiz bir not gelince hata fırlatıyor. Döngü bu hatayı yakalıyor ve başarılı güncellemeleri ayrıca bildiriyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "class Ogrenci:\n    def __init__(self, ad, notu):\n        self.ad = ad\n        self.__notu = notu\n\n    @property\n    def notu(self):\n        return self.__notu\n\n    @notu.setter\n    def notu(self, yeni):\n        if not 0 <= yeni <= 100:\n            [[1]] ValueError(f\"Not 0-100 arası olmalı: {yeni}\")\n        self.__notu = yeni\n\no = Ogrenci(\"Zeynep\", 85)\nfor yeni in (95, 120, 60):\n    try:\n        o.notu = yeni\n    except [[2]] as e:\n        print(\"Reddedildi:\", e)\n    [[3]]:\n        print(\"Güncellendi:\", o.notu)\nprint(\"Son not:\", o.notu)",
  "ipuclari": [
   "`raise HataTuru(\"mesaj\")` hatayı fırlatır; ondan sonraki satırlar çalışmaz.",
   "`else` yalnızca try içinde hata OLMAZSA çalışır."
  ],
  "cozum": "`raise ValueError(...)` fırlatır, `except ValueError as e` yakalar, `else` başarılı durumda çalışır. 95 → Güncellendi, 120 → Reddedildi + mesaj, 60 → Güncellendi; son not 60.",
  "bosluklar": [
   {
    "cevap": [
     "raise"
    ],
    "yon": "Hatayı bilerek fırlatan anahtar kelime.",
    "yaygin": {
     "return": "return hata fırlatmaz; bir değer döndürür ve except çalışmaz.",
     "throw": "Python'da throw yok, raise var."
    }
   },
   {
    "cevap": [
     "ValueError",
     "Exception"
    ],
    "yon": "Hangi hata türü fırlatılıyor?",
    "yaygin": {}
   },
   {
    "cevap": [
     "else"
    ],
    "yon": "try bloğu hatasız biterse çalışan blok.",
    "yaygin": {
     "finally": "finally hata olsa da çalışır; o zaman 120 için de \"Güncellendi\" yazardı."
    }
   }
  ],
  "cikti": "Güncellendi: 95\nReddedildi: Not 0-100 arası olmalı: 120\nGüncellendi: 60\nSon not: 60",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "Güncellendi: 120",
    "mesaj": "120 için raise çalışır; hata fırlatılınca atama satırına hiç gelinmez."
   },
   {
    "satir": 3,
    "yanlis": "Güncellendi: 95",
    "mesaj": "60 geçerli; not 60 olur."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 },
 {
  "id": 47,
  "konu": "Hata Yönetimi",
  "tur": "hata",
  "baslik": "Fırın Sıcaklık Hatası (Özel İstisna)",
  "metin": "SicaklikHatasi kendi tanımladığımız bir hata türü olmalı ve except ile yakalanabilmeli. Hatalı sınıf tanım satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "class SicaklikHatasi:\n    pass\n\nclass Firin:\n    def __init__(self):\n        self.hedef = 20\n\n    def hedef_ayarla(self, derece):\n        if derece > 400:\n            raise SicaklikHatasi(f\"{derece} derece sınırı aşıyor\")\n        self.hedef = derece\n\nf = Firin()\nfor d in (250, 450, 300):\n    try:\n        f.hedef_ayarla(d)\n        print(\"hedef:\", f.hedef)\n    except SicaklikHatasi as e:\n        print(\"Fırın hatası:\", e)",
  "ipuclari": [
   "250 sorunsuz atanır. 450 geldiğinde `raise SicaklikHatasi(...)` ne yapar?",
   "Özel hata: `class BenimHatam(Exception): pass`."
  ],
  "cozum": "Orijinal: \"hedef: 250\" yazılır, 450'de TypeError oluşur ve program durur. `class SicaklikHatasi(Exception):` ile düzeltince 450 yakalanır (\"Fırın hatası: 450 derece sınırı aşıyor\") ve 300 de atanır.",
  "hatali_satir_no": 1,
  "duzeltme": [
   "class SicaklikHatasi(Exception):",
   "class SicaklikHatasi(ValueError):",
   "class SicaklikHatasi(BaseException):"
  ],
  "satir_yon": "Özel bir hata sınıfı, Python'un hangi temel hata sınıfından türemeli?",
  "satir_yaygin": {
   "classSicaklikHatasi(Error):": "Python'da Error diye bir temel sınıf yok. Özel hatalar Exception'dan türetilir."
  },
  "orijinal_cikti": "hedef: 250\nTypeError",
  "duzeltilmis_cikti": "hedef: 250\nFırın hatası: 450 derece sınırı aşıyor\nhedef: 300",
  "sebepler": [
   {
    "metin": "Özel hata sınıfları Exception'dan (BaseException ailesinden) türemelidir; türemeyen bir sınıf raise ile fırlatılamaz ve except ile yakalanamaz.",
    "dogru": true,
    "neden": "Doğru. Python'da ancak BaseException'dan türeyen sınıflar fırlatılıp yakalanabilir. Burada TypeError oluşur."
   },
   {
    "metin": "pass içeren sınıf hata mesajı taşıyamaz.",
    "dogru": false,
    "neden": "Exception'dan türerse pass'li sınıf da mesaj taşıyabilir; mesajı üst sınıf saklar."
   },
   {
    "metin": "raise yalnızca fonksiyonların dışında kullanılabilir.",
    "dogru": false,
    "neden": "raise metotların içinde de kullanılabilir."
   },
   {
    "metin": "for döngüsü içinde try kullanılamaz.",
    "dogru": false,
    "neden": "Kullanılabilir; zaten her derece ayrı ayrı deneniyor."
   }
  ],
  "puan": 25
 },
 {
  "id": 48,
  "konu": "Hata Yönetimi",
  "tur": "cikti",
  "baslik": "Sensör Okumaları",
  "metin": "Bozuk okumalar ValueError ile atlanıyor. Dikkat: `continue` olsa bile `finally` çalışır. Çıktıyı yazın.",
  "kod": "okumalar = [\"24.5\", \"hata\", \"26.5\", \"\", \"24\"]\ngecerli = []\nbozuk = 0\nfor ham in okumalar:\n    try:\n        deger = float(ham)\n    except ValueError:\n        bozuk += 1\n        continue\n    else:\n        gecerli.append(deger)\n    finally:\n        print(\"okundu:\", repr(ham))\nprint(gecerli)\nprint(\"Bozuk:\", bozuk, \"Ortalama:\", sum(gecerli) / len(gecerli))",
  "ipuclari": [
   "float(\"\") de ValueError verir. repr() string'i tırnaklarıyla yazar.",
   "finally, continue'dan önce de olsa her turda çalışır."
  ],
  "cozum": "Beş okuma için de \"okundu: ...\" yazılır (finally her zaman çalışır). Geçerli olanlar [24.5, 26.5, 24.0]. Bozuk 2, ortalama 75 / 3 = 25.0.",
  "cikti": "okundu: '24.5'\nokundu: 'hata'\nokundu: '26.5'\nokundu: ''\nokundu: '24'\n[24.5, 26.5, 24.0]\nBozuk: 2 Ortalama: 25.0",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "okundu: '26.5'",
    "mesaj": "\"hata\" için except çalışır, continue'dan önce finally yine çalışır ve \"okundu: 'hata'\" yazar."
   },
   {
    "satir": 6,
    "yanlis": "[24.5, 26.5, 24]",
    "mesaj": "float(\"24\") sonucu 24.0'dır."
   },
   {
    "satir": 7,
    "yanlis": "Bozuk: 2 Ortalama: 25",
    "mesaj": "`/` bölmesi float verir: 75 / 3 = 25.0"
   }
  ],
  "cikti_yon": "",
  "puan": 15
 },
 {
  "id": 49,
  "konu": "Hata Yönetimi",
  "tur": "hata",
  "baslik": "Güvenli Bölme",
  "metin": "Sıfıra bölme programı çökertmemeli; \"Hesaplanamadı\" yazıp None döndürmeli. Hatalı except satırını düzeltin, iki çıktıyı da yazın ve sebebi seçin.",
  "kod": "def bol(a, b):\n    try:\n        sonuc = a / b\n    except ValueError:\n        print(\"Hesaplanamadı\")\n        return None\n    return round(sonuc, 2)\n\nprint(bol(10, 4))\nprint(bol(7, 0))\nprint(\"Bitti\")",
  "ipuclari": [
   "`bol(10, 4)` sorunsuz çalışır: 2.5. `7 / 0` hangi hatayı verir?",
   "Düzeltilmiş kodda fonksiyon hem bir şey yazdırır hem de None döndürür; dışarıdaki print o None'u da yazar."
  ],
  "cozum": "Orijinal: 2.5 yazılır, ardından ZeroDivisionError ile program çöker. `except ZeroDivisionError:` ile düzeltince 2.5, \"Hesaplanamadı\", None, \"Bitti\" yazılır.",
  "hatali_satir_no": 4,
  "duzeltme": [
   "except ZeroDivisionError:",
   "except ZeroDivisionError as e:",
   "except (ValueError, ZeroDivisionError):",
   "except Exception:",
   "except Exception as e:"
  ],
  "satir_yon": "Bir sayıyı sıfıra bölünce Python hangi hata türünü fırlatır?",
  "satir_yaygin": {
   "except:": "Çıplak except her hatayı yakalar ve çalışır, ama hataları gizlediği için kötü bir alışkanlıktır. Hata türünü yaz: except ZeroDivisionError:",
   "exceptTypeError:": "Sıfıra bölme TypeError değil, ZeroDivisionError verir."
  },
  "orijinal_cikti": "2.5\nZeroDivisionError",
  "duzeltilmis_cikti": "2.5\nHesaplanamadı\nNone\nBitti",
  "sebepler": [
   {
    "metin": "Sıfıra bölme ValueError değil ZeroDivisionError fırlatır; except yanlış türü beklediği için hata yakalanmaz ve program çöker.",
    "dogru": true,
    "neden": "Doğru. except yalnızca kendi türünü (ve alt türlerini) yakalar. Yakalanmayan ZeroDivisionError programı durdurur."
   },
   {
    "metin": "try bloğunda return olmadığı için hata oluşuyor.",
    "dogru": false,
    "neden": "return try'ın dışında olabilir; sorun hata türünde."
   },
   {
    "metin": "round() fonksiyonu 0 ile çalışmaz.",
    "dogru": false,
    "neden": "Program round'a hiç gelmiyor; hata bölmede oluşuyor."
   },
   {
    "metin": "Fonksiyonun içinde try kullanılamaz.",
    "dogru": false,
    "neden": "Kullanılabilir; bol(10, 4) zaten sorunsuz çalışıyor."
   }
  ],
  "puan": 25
 },
 {
  "id": 50,
  "konu": "Modüller",
  "tur": "bosluk",
  "baslik": "Birim Dönüşümleri (import)",
  "metin": "math modülü `m` takma adıyla içe aktarılıyor, karekök fonksiyonu ise doğrudan `kok` adıyla alınıyor. Boşlukları doldurun ve çıktıyı yazın.",
  "kod": "import [[1]] as m\nfrom math import [[2]] as kok\n\ndef rpm_to_rad_s(devir):\n    return devir * 2 * m.pi / 60\n\ndef hipotenus(a, b):\n    return kok(a ** 2 + b ** 2)\n\nprint(round(rpm_to_rad_s(3000), 2))\nprint(hipotenus(3, 4))\nprint(round(m.[[3]], 4))",
  "ipuclari": [
   "`import modul as takma_ad` ve `from modul import isim as takma_ad`.",
   "100π ≈ 314.159..., √25 = 5.0 (float), π ≈ 3.14159..."
  ],
  "cozum": "`import math as m`, `from math import sqrt as kok`, `m.pi`. Çıktı: 314.16, 5.0, 3.1416.",
  "bosluklar": [
   {
    "cevap": [
     "math"
    ],
    "yon": "pi ve karekök fonksiyonunu içeren standart modül.",
    "yaygin": {}
   },
   {
    "cevap": [
     "sqrt"
    ],
    "yon": "Karekök fonksiyonunun İngilizce kısaltması (square root).",
    "yaygin": {
     "karekok": "Fonksiyonun math modülündeki adı sqrt."
    }
   },
   {
    "cevap": [
     "pi"
    ],
    "yon": "π sayısını tutan sabitin adı. Parantez yok, çünkü bir fonksiyon değil.",
    "yaygin": {}
   }
  ],
  "cikti": "314.16\n5.0\n3.1416",
  "tuzaklar": [
   {
    "satir": 2,
    "yanlis": "5",
    "mesaj": "math.sqrt her zaman float döndürür: 5.0"
   },
   {
    "satir": 1,
    "yanlis": "314.15",
    "mesaj": "3000 × 2π / 60 = 100π ≈ 314.159 → 2 basamakta 314.16."
   }
  ],
  "cikti_yon": "",
  "puan": 25
 }
];
