# -*- coding: utf-8 -*-
"""
Soruları doğrular ve site için js/sorular.js dosyasını üretir.

    python araclar/derle.py

- Boşluk sorularında: her kabul edilen cevap koda yerleştirilir, kod çalıştırılır,
  hepsinin aynı çıktıyı verdiği kontrol edilir. Çıktı buradan alınır.
- Hata sorularında: orijinal kod ve her kabul edilen düzeltme çalıştırılır.
- Kod hata verirse çıktının son satırı hatanın türü olur (ör. TypeError).
"""
import contextlib
import io
import json
import os
import re
import sys
import textwrap

BURASI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BURASI)
from sorular import SORULAR  # noqa: E402

PUAN = {"bosluk": 5, "cikti": 10, "orijinal": 5, "duzeltilmis": 5, "satir": 10, "sebep": 5}


def norm_kod(s):
    """JS tarafındaki normKod ile birebir aynı olmalı."""
    return re.sub(r"\s+", "", s).replace("'", '"')


def calistir(kod):
    tampon = io.StringIO()
    g = {"__name__": "__main__"}
    with contextlib.redirect_stdout(tampon):
        try:
            exec(compile(kod, "<soru>", "exec"), g)
        except Exception as e:  # noqa: BLE001
            print(type(e).__name__)
    satirlar = [s.rstrip() for s in tampon.getvalue().replace("\r", "").split("\n")]
    while satirlar and not satirlar[-1]:
        satirlar.pop()
    return "\n".join(satirlar)


def doldur(kod, secim):
    return re.sub(r"\[\[(\d+)\]\]", lambda m: secim[int(m.group(1)) - 1], kod)


def hata(no, mesaj):
    raise SystemExit(f"[Soru {no}] {mesaj}")


def tuzak_kontrol(no, s, cikti):
    satirlar = cikti.split("\n")
    out = []
    for satir, yanlis, mesaj in s.get("tuzaklar", []):
        if not 1 <= satir <= len(satirlar):
            hata(no, f"tuzak satırı {satir} çıktıda yok")
        if yanlis.strip() == satirlar[satir - 1].strip():
            hata(no, f"tuzak doğru cevapla aynı: {yanlis!r}")
        out.append({"satir": satir, "yanlis": yanlis, "mesaj": mesaj})
    return out


def isle(no, s):
    kod = textwrap.dedent(s["kod"]).strip("\n")
    q = {
        "id": no, "konu": s["konu"], "tur": s["tur"], "baslik": s["baslik"],
        "metin": s["metin"], "kod": kod, "ipuclari": s["ipuclari"], "cozum": s["cozum"],
    }
    tur = s["tur"]
    if tur == "bosluk":
        bos = s["bosluklar"]
        isaretler = sorted({int(x) for x in re.findall(r"\[\[(\d+)\]\]", kod)})
        if isaretler != list(range(1, len(bos) + 1)):
            hata(no, f"boşluk işaretleri {isaretler} ile boşluk sayısı {len(bos)} uyuşmuyor")
        temel = [b["cevap"][0] for b in bos]
        cikti = calistir(doldur(kod, temel))
        for i, b in enumerate(bos):
            for alt in b["cevap"][1:]:
                secim = list(temel)
                secim[i] = alt
                c2 = calistir(doldur(kod, secim))
                if c2 != cikti:
                    hata(no, f"boşluk {i + 1} alternatifi {alt!r} farklı çıktı veriyor:\n{c2}")
            for yanlis in b["yaygin"]:
                if norm_kod(yanlis) in [norm_kod(c) for c in b["cevap"]]:
                    hata(no, f"yaygın yanlış {yanlis!r} kabul edilen cevaplarda var")
        q["bosluklar"] = [{
            "cevap": b["cevap"],
            "yon": b["yon"],
            "yaygin": {norm_kod(k): v for k, v in b["yaygin"].items()},
        } for b in bos]
        q["cikti"] = cikti
        q["tuzaklar"] = tuzak_kontrol(no, s, cikti)
        q["cikti_yon"] = s.get("cikti_yon", "")
        q["puan"] = PUAN["bosluk"] * len(bos) + PUAN["cikti"]
    elif tur == "cikti":
        if "[[" in kod:
            hata(no, "çıktı sorusunda boşluk olmaz")
        cikti = calistir(kod)
        q["cikti"] = cikti
        q["tuzaklar"] = tuzak_kontrol(no, s, cikti)
        q["cikti_yon"] = s.get("cikti_yon", "")
        q["puan"] = PUAN["cikti"] + 5
    elif tur == "hata":
        satirlar = kod.split("\n")
        eslesen = [i for i, l in enumerate(satirlar) if l.strip() == s["hatali_satir"]]
        if len(eslesen) != 1:
            hata(no, f"hatalı satır {len(eslesen)} kez bulundu: {s['hatali_satir']!r}")
        idx = eslesen[0]
        girinti = satirlar[idx][: len(satirlar[idx]) - len(satirlar[idx].lstrip())]
        orijinal = calistir(kod)
        duzeltilmis = None
        for d in s["duzeltme"]:
            yeni = list(satirlar)
            yeni[idx] = girinti + d
            c = calistir("\n".join(yeni))
            if duzeltilmis is None:
                duzeltilmis = c
            elif c != duzeltilmis:
                hata(no, f"düzeltme {d!r} farklı çıktı veriyor:\n{c}")
        if orijinal == duzeltilmis:
            hata(no, "orijinal ve düzeltilmiş çıktı aynı")
        for yanlis in s.get("satir_yaygin", {}):
            if norm_kod(yanlis) in [norm_kod(d) for d in s["duzeltme"]]:
                hata(no, f"satır yaygın yanlışı {yanlis!r} kabul edilenlerde var")
        dogrular = [x for x in s["sebepler"] if x["dogru"]]
        if len(dogrular) != 1:
            hata(no, "tam olarak bir doğru sebep olmalı")
        q.update({
            "hatali_satir_no": idx + 1,
            "duzeltme": s["duzeltme"],
            "satir_yon": s.get("satir_yon", ""),
            "satir_yaygin": {norm_kod(k): v for k, v in s.get("satir_yaygin", {}).items()},
            "orijinal_cikti": orijinal,
            "duzeltilmis_cikti": duzeltilmis,
            "sebepler": s["sebepler"],
            "puan": PUAN["orijinal"] + PUAN["duzeltilmis"] + PUAN["satir"] + PUAN["sebep"],
        })
    else:
        hata(no, f"bilinmeyen tür {tur}")
    return q


def main():
    sorular = [isle(i + 1, s) for i, s in enumerate(SORULAR)]
    hedef = os.path.join(BURASI, "..", "js", "sorular.js")
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    with open(hedef, "w", encoding="utf-8") as f:
        f.write("// Bu dosya araclar/derle.py tarafından üretilir. Elle düzenlemeyin.\n")
        f.write("window.SORULAR = ")
        json.dump(sorular, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    if "-v" in sys.argv:
        for q in sorular:
            print(f"\n===== {q['id']}. [{q['tur']}] {q['konu']} · {q['baslik']}")
            if q["tur"] == "hata":
                print("--- orijinal:\n" + q["orijinal_cikti"])
                print("--- düzeltilmiş:\n" + q["duzeltilmis_cikti"])
            else:
                print(q["cikti"])
    turler = {}
    for q in sorular:
        turler[q["tur"]] = turler.get(q["tur"], 0) + 1
    print(f"\n{len(sorular)} soru doğrulandı ve yazıldı: {os.path.normpath(hedef)}  {turler}")
    print("Toplam puan:", sum(q["puan"] for q in sorular))
    kartlari_derle("-v" in sys.argv)


def kartlari_derle(ayrintili=False):
    from kartlar import KARTLAR
    sorular_konular = {s["konu"] for s in SORULAR}
    cikti = []
    for i, k in enumerate(KARTLAR, 1):
        if k["konu"] not in sorular_konular:
            raise SystemExit(f"[Kart {i}] bilinmeyen konu: {k['konu']}")
        c = {"id": i, "konu": k["konu"], "baslik": k["baslik"], "on": k["on"],
             "arka": textwrap.dedent(k["arka"]).strip()}
        if k.get("on_kod"):
            c["on_kod"] = textwrap.dedent(k["on_kod"]).strip("\n")
            c["cevap"] = calistir(c["on_kod"])
        if k.get("kod"):
            c["kod"] = textwrap.dedent(k["kod"]).strip("\n")
            if k.get("calistirma", True):
                c["kod_cikti"] = calistir(c["kod"])
        if k.get("dikkat"):
            c["dikkat"] = k["dikkat"]
        cikti.append(c)
        if ayrintili:
            print(f"\n##### KART {i} · {c['konu']} · {c['baslik']}")
            if "cevap" in c:
                print("--- cevap:\n" + c["cevap"])
            if "kod_cikti" in c:
                print("--- örnek çıktı:\n" + c["kod_cikti"])
    hedef = os.path.join(BURASI, "..", "js", "kartlar.js")
    with open(hedef, "w", encoding="utf-8") as f:
        f.write("// Bu dosya araclar/derle.py tarafından üretilir. Elle düzenlemeyin.\n")
        f.write("window.KARTLAR = ")
        json.dump(cikti, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print(f"{len(cikti)} bilgi kartı yazıldı: {os.path.normpath(hedef)}")


if __name__ == "__main__":
    main()
