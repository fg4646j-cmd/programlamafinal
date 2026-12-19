/* =========================================================
   OOP Sınav Kampı - uygulama
   Sorular js/sorular.js içinde (araclar/derle.py üretir).
   ========================================================= */
(() => {
  'use strict';

  const SORULAR = window.SORULAR || [];
  const SORU = Object.fromEntries(SORULAR.map(q => [q.id, q]));
  const KONULAR = [...new Set(SORULAR.map(q => q.konu))];
  const RENKLER = ['#5aa9ff', '#ffd43b', '#34d399', '#f472b6', '#a78bfa', '#fb923c', '#22d3ee', '#facc15', '#fb7185', '#4ade80'];
  const KONU_RENK = Object.fromEntries(KONULAR.map((k, i) => [k, RENKLER[i % RENKLER.length]]));
  const TUR_AD = { bosluk: 'Boşluk doldurma', cikti: 'Çıktı bulma', hata: 'Hata bulma' };
  const ANAHTAR = 'oopSinavKampi.v1';
  const MAX_PUAN = SORULAR.reduce((t, q) => t + q.puan, 0);

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------------- Durum ---------------- */
  let D = yukle();
  function yukle() {
    try {
      const d = JSON.parse(localStorage.getItem(ANAHTAR));
      if (d && d.q) return d;
    } catch (e) { /* bozuk kayıt */ }
    return { q: {}, sira: null, filtre: null, aktif: null, karisik: false };
  }
  let kayitZamani = null;
  function kaydet(hemen) {
    clearTimeout(kayitZamani);
    const yaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(D)); } catch (e) { /* kota */ } };
    if (hemen) yaz(); else kayitZamani = setTimeout(yaz, 250);
  }
  function qs(id) { return D.q[id] || (D.q[id] = { g: {}, d: {}, p: {}, h: 0, a: 0 }); }

  function alanlar(q) {
    if (q.tur === 'bosluk') return [...q.bosluklar.map((_, i) => ['b' + (i + 1), 5]), ['out', 10]];
    if (q.tur === 'cikti') return [['out', 15]];
    return [['orj', 5], ['duz', 5], ['satir', 10], ['sebep', 5]];
  }
  function soruDurumu(id) {
    const q = SORU[id], st = D.q[id];
    if (!st) return 'bos';
    const a = alanlar(q);
    const hepsi = a.every(([f]) => st.d[f]);
    if (hepsi) return a.every(([f]) => st.d[f] === 'ok') ? 'tam' : 'cozuldu';
    return a.some(([f]) => st.d[f]) ? 'kismi' : 'bos';
  }
  const soruPuani = id => { const st = D.q[id]; return st ? Object.values(st.p).reduce((t, x) => t + x, 0) : 0; };
  const toplamPuan = () => SORULAR.reduce((t, q) => t + soruPuani(q.id), 0);
  const bitenSayisi = () => SORULAR.filter(q => ['tam', 'cozuldu'].includes(soruDurumu(q.id))).length;

  /* ---------------- Yardımcılar ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zengin = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const normKod = s => String(s || '').replace(/\s+/g, '').replace(/'/g, '"');
  const gevsek = s => s.trim().replace(/\s+/g, ' ');
  const hataSatiri = s => /^[A-Z]\w*(Error|Exception)$/.test(s);
  function satirlar(t) {
    const l = String(t || '').replace(/\r/g, '').split('\n').map(x => x.replace(/\s+$/, ''));
    while (l.length && !l[0]) l.shift();
    while (l.length && !l[l.length - 1]) l.pop();
    return l;
  }
  function tohumluKaristir(dizi, tohum) {
    let s = tohum * 7919 + 17;
    const a = [...dizi];
    for (let i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const ikon = {
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    no: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    goz: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="2.4" fill="none"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
    ampul: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    uyari: '<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2L12 3z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M12 10v5M12 18h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    kitap: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 7h7M8 11h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    kupa: '<svg viewBox="0 0 24 24"><path d="M7 4h10v4a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sol: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sag: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const durumIkon = t => `<span class="durum-ikon ${t}">${ikon[t]}</span>`;

  /* ---------------- Sözdizimi renklendirme ---------------- */
  const KW = new Set('and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
  const SABIT = new Set(['True', 'False', 'None']);
  const YERLESIK = new Set('print len range sum min max round type isinstance issubclass super sorted repr str int float list dict tuple set abs divmod enumerate zip map filter any all object property classmethod staticmethod Exception ValueError TypeError KeyError ZeroDivisionError AttributeError NameError BaseException'.split(' '));
  const TOKEN = /(#.*$)|((?:\b[rRfFbBuU]{1,2})?(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'))|(@[\p{L}_][\p{L}\p{N}_.]*)|(\b\d+(?:\.\d+)?\b)|([\p{L}_][\p{L}\p{N}_]*)|([\uE000-\uE0FF])|(\s+)|([\s\S])/gu;

  function vurgula(satir) {
    let html = '', onceki = '';
    for (const m of satir.matchAll(TOKEN)) {
      const [t, yorum, str, dek, sayi, ad, yer, bos] = m;
      if (yorum) html += `<span class="t-yo">${esc(t)}</span>`;
      else if (str) {
        let ic = esc(t);
        if (/^[rRbBuU]?[fF]/.test(t)) ic = ic.replace(/\{[^}]*\}/g, x => `<span class="t-du">${x}</span>`);
        html += `<span class="t-st">${ic}</span>`;
      } else if (dek) html += `<span class="t-de">${esc(t)}</span>`;
      else if (sayi) html += `<span class="t-nu">${t}</span>`;
      else if (ad) {
        let c = '';
        if (SABIT.has(t)) c = 't-sb';
        else if (KW.has(t)) c = 't-kw';
        else if (t === 'self' || t === 'cls') c = 't-se';
        else if (onceki === 'def') c = /^__\w+__$/.test(t) ? 't-du' : 't-fn';
        else if (onceki === 'class') c = 't-cl';
        else if (/^__\w+__$/.test(t)) c = 't-du';
        else if (YERLESIK.has(t)) c = 't-bi';
        else if (/^[A-ZÇĞİÖŞÜ]/.test(t)) c = 't-cl';
        html += c ? `<span class="${c}">${esc(t)}</span>` : esc(t);
      } else if (yer) html += t;
      else if (bos) html += t;
      else html += /[=+\-*/<>%!]/.test(t) ? `<span class="t-op">${esc(t)}</span>` : esc(t);
      if (!bos) onceki = t;
    }
    return html;
  }

  /* ---------------- Kontrol fonksiyonları ---------------- */
  function bosKontrol(b, deger) {
    const v = normKod(deger);
    if (!v) return { ok: false, mesaj: 'Bu boşluğu boş bıraktın.' };
    if (b.cevap.some(c => normKod(c) === v)) return { ok: true };
    if (b.yaygin[v]) return { ok: false, mesaj: b.yaygin[v] };
    if (b.cevap.some(c => normKod(c).toLowerCase() === v.toLowerCase()))
      return { ok: false, mesaj: 'Çok yakın! Büyük/küçük harfe dikkat et: Python harf duyarlıdır.' };
    return { ok: false, mesaj: b.yon || 'Bu boşluk yanlış.' };
  }

  function satirKontrol(q, deger) {
    const v = normKod(deger);
    if (!v) return { ok: false, mesaj: 'Düzeltilmiş satırı yazmadın.' };
    const kabul = q.duzeltme.map(normKod);
    if (kabul.includes(v)) return { ok: true };
    const orijinal = q.kod.split('\n')[q.hatali_satir_no - 1];
    if (normKod(orijinal) === v) return { ok: false, mesaj: 'Bu satır zaten hatalı olan satırın kendisi. Hatayı düzeltmek için değiştirmen gerekiyor.' };
    if (q.satir_yaygin[v]) return { ok: false, mesaj: q.satir_yaygin[v] };
    if (kabul.includes(v + ':')) return { ok: false, mesaj: 'Neredeyse! Satırın sonundaki iki noktayı (:) unuttun.' };
    if (kabul.some(k => k.toLowerCase() === v.toLowerCase())) return { ok: false, mesaj: 'Çok yakın! Büyük/küçük harfe dikkat et.' };
    return { ok: false, mesaj: q.satir_yon || 'Bu düzeltme hatayı gidermiyor.' };
  }

  function ciktiKontrol(kullanici, beklenen, tuzaklar = []) {
    const u = satirlar(kullanici), e = satirlar(beklenen);
    const satir = [];
    let ok = true, boslukFarki = false;
    const n = Math.max(u.length, e.length);
    for (let i = 0; i < n; i++) {
      const us = u[i], es = e[i];
      if (es === undefined) { satir.push({ t: us, d: 'no', m: 'Fazladan satır: beklenen çıktıda bu satır yok.' }); ok = false; }
      else if (us === undefined) { satir.push({ t: 'eksik satır', d: 'eksik' }); ok = false; }
      else if (us === es || (hataSatiri(es) && us.trim().startsWith(es))) satir.push({ t: us, d: 'ok' });
      else if (gevsek(us) === gevsek(es)) { satir.push({ t: us, d: 'ok' }); boslukFarki = true; }
      else {
        const tz = tuzaklar.find(x => x.satir === i + 1 && gevsek(x.yanlis) === gevsek(us));
        satir.push({ t: us, d: 'no', m: tz ? tz.mesaj : '' });
        ok = false;
      }
    }
    return { ok, satir, boslukFarki, uSay: u.length, eSay: e.length, hataVar: e.some(hataSatiri), kullaniciHata: u.some(x => hataSatiri(x.split(':')[0].trim())) };
  }

  /* ---------------- Görünümler ---------------- */
  function goster(ad) {
    ['giris', 'quiz', 'sonuc', 'kartlar'].forEach(g => { $('#' + g).hidden = g !== ad; });
    $('#ustIlerleme').hidden = ad !== 'quiz';
    const el = $('#' + ad);
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    window.scrollTo(0, 0);
    if (ad === 'giris') girisCiz();
    if (ad === 'sonuc') sonucCiz();
    if (ad === 'kartlar') { kartArka = false; kartlarCiz(); }
    $('#kartlarUstBtn').classList.toggle('aktif', ad === 'kartlar');
  }

  function girisCiz() {
    $('#istSoru').textContent = SORULAR.length;
    $('#istKonu').textContent = KONULAR.length;
    $('#istPuan').textContent = Math.round((toplamPuan() / MAX_PUAN) * 100) + '%';
    $('#karisikSec').checked = !!D.karisik;
    const ilerleme = Object.keys(D.q).length > 0 && D.aktif;
    $('#baslaYazi').textContent = ilerleme ? 'Kaldığın yerden devam et' : 'Başla';
    $('#konuIzgara').innerHTML = KONULAR.map((k, i) => {
      const ids = SORULAR.filter(q => q.konu === k).map(q => q.id);
      const biten = ids.filter(id => ['tam', 'cozuldu'].includes(soruDurumu(id))).length;
      return `<button class="konu-kart" data-konu="${esc(k)}" style="--renk:${KONU_RENK[k]};animation-delay:${0.55 + i * 0.05}s">
        <span class="konu-no">${String(i + 1).padStart(2, '0')}</span>
        <span class="konu-ad">${esc(k)}</span>
        <span class="konu-sayi">${ids.length} soru · ${biten} bitti</span>
        <div class="konu-cubuk"><i data-w="${(biten / ids.length) * 100}"></i></div>
      </button>`;
    }).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => $$('.konu-cubuk i').forEach(i => { i.style.width = i.dataset.w + '%'; })));
    puanGuncelle(false);
  }

  function liste() {
    let ids = D.sira && D.sira.length === SORULAR.length ? D.sira : SORULAR.map(q => q.id);
    if (D.filtre) ids = ids.filter(id => D.filtre.ids.includes(id));
    return ids;
  }

  function baslat(secenek = {}) {
    if (secenek.konu) {
      D.filtre = { ad: secenek.konu, ids: SORULAR.filter(q => q.konu === secenek.konu).map(q => q.id) };
    } else if (secenek.eksik) {
      const ids = SORULAR.filter(q => soruDurumu(q.id) !== 'tam').map(q => q.id);
      if (!ids.length) { tost('Eksik soru yok, hepsi tam!', 'iyi'); return; }
      D.filtre = { ad: 'Eksik sorular', ids };
    } else if (!secenek.devam) {
      D.filtre = null;
    }
    if (secenek.karisikDegisti) D.sira = D.karisik ? tohumluKaristir(SORULAR.map(q => q.id), Date.now() % 100000) : null;
    const l = liste();
    let hedef = l.includes(D.aktif) ? D.aktif : l[0];
    if (secenek.konu || secenek.eksik) hedef = l.find(id => soruDurumu(id) !== 'tam') || l[0];
    goster('quiz');
    gezginCiz();
    soruGoster(hedef, 'sag');
  }

  /* ---------------- Gezgin ---------------- */
  function gezginCiz() {
    const l = liste();
    const fc = $('#filtreCip');
    if (D.filtre) {
      fc.hidden = false;
      fc.innerHTML = `<span>${esc(D.filtre.ad)} · ${l.length} soru</span><button id="filtreTemizle">Tümünü göster</button>`;
    } else fc.hidden = true;
    const gruplar = {};
    l.forEach(id => { (gruplar[SORU[id].konu] = gruplar[SORU[id].konu] || []).push(id); });
    $('#gezgin').innerHTML = KONULAR.filter(k => gruplar[k]).map(k => `
      <div class="gezgin-grup">
        <div class="gezgin-baslik" style="color:${KONU_RENK[k]}">${esc(k)}</div>
        <div class="gezgin-kutular">${gruplar[k].map(id =>
          `<button class="gk ${soruDurumu(id)} ${id === D.aktif ? 'aktif' : ''}" data-git="${id}" title="Soru ${id}: ${esc(SORU[id].baslik)}">${id}</button>`).join('')}
        </div>
      </div>`).join('');
  }
  function gezginGuncelle() {
    $$('#gezgin .gk').forEach(b => {
      const id = +b.dataset.git;
      b.className = `gk ${soruDurumu(id)} ${id === D.aktif ? 'aktif' : ''}`;
    });
    const b = bitenSayisi();
    $('#ilerlemeDolu').style.width = (b / SORULAR.length) * 100 + '%';
    $('#ilerlemeYazi').textContent = `${b} / ${SORULAR.length}`;
  }

  /* ---------------- Soru kartı ---------------- */
  const geriBildirim = {}; // id -> son geri bildirim HTML'i (oturumluk)

  function kodHTML(q, st) {
    const satir = q.kod.split('\n');
    const bosluk = n => {
      const b = q.bosluklar[n - 1];
      const en = Math.max(5, ...b.cevap.map(c => c.length)) + 1;
      const f = 'b' + n, d = st.d[f];
      const sinif = d === 'ok' ? 'dogru' : d === 'goz' ? 'gosterildi' : '';
      return `<span class="bosluk ${sinif}" data-bosluk="${f}"><input data-alan="${f}" value="${esc(st.g[f] || '')}" style="width:calc(${en}ch + 18px)" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Boşluk ${n}" ${d ? 'readonly tabindex="-1"' : ''}><sup>${n}</sup></span>`;
    };
    const hataGoster = q.tur === 'hata' && st.d.satir;
    let html = '';
    satir.forEach((l, i) => {
      const isaretli = l.replace(/\[\[(\d+)\]\]/g, (_, n) => String.fromCharCode(0xE000 + +n));
      let ic = vurgula(isaretli).replace(/[\uE000-\uE0FF]/g, ch => bosluk(ch.charCodeAt(0) - 0xE000));
      const hatali = hataGoster && i + 1 === q.hatali_satir_no;
      html += `<div class="ks ${hatali ? 'hatali' : ''}"><span class="ksn">${i + 1}</span><span class="ksk">${ic || ' '}</span></div>`;
      if (hatali) {
        const girinti = l.match(/^\s*/)[0];
        html += `<div class="ks duzeltilmis"><span class="ksn">✓</span><span class="ksk">${vurgula(girinti + q.duzeltme[0])}</span></div>`;
      }
    });
    const dosya = { bosluk: 'bosluk_doldur.py', cikti: 'cikti_bul.py', hata: 'hatayi_bul.py' }[q.tur];
    return `<div class="kod-blok"><div class="kod-ust"><i></i><i></i><i></i><span>${dosya}</span></div><div class="kod-icerik">${html}</div></div>`;
  }

  function alanSinif(st, f) { return st.d[f] === 'ok' ? 'dogru' : st.d[f] === 'goz' ? 'gosterildi' : ''; }
  function alanIkon(st, f) { return st.d[f] === 'ok' ? durumIkon('ok') : st.d[f] === 'goz' ? durumIkon('goz') : ''; }

  function ciktiAlani(st, f, etiket, kurallar = true) {
    return `<div class="alan ${alanSinif(st, f)}" data-alan-kap="${f}">
      <div class="alan-etiket">${etiket}${kurallar ? ' <button class="kural-btn" data-kurallar>yazım kuralları</button>' : ''}${alanIkon(st, f)}</div>
      <div class="kurallar" hidden><ul>
        <li>Her <code>print</code> çağrısı ayrı bir satırdır; satırları sırayla alt alta yaz.</li>
        <li>Kod bir noktada hata verip duruyorsa, o ana kadarki çıktıları yaz ve son satıra yalnızca hatanın türünü yaz (ör. <code>TypeError</code>).</li>
        <li>Tırnaklar, virgüller ve boşluklar Python'un yazdırdığı gibi olmalı.</li>
      </ul></div>
      <textarea data-alan="${f}" spellcheck="false" placeholder="Çıktıyı buraya satır satır yaz…" ${st.d[f] ? 'readonly tabindex="-1"' : ''}>${esc(st.g[f] || '')}</textarea>
    </div>`;
  }

  function cevapHTML(q, st) {
    if (q.tur === 'bosluk' || q.tur === 'cikti') {
      return `<div class="cevaplar">${ciktiAlani(st, 'out', 'Çıktı')}</div>`;
    }
    const sira = tohumluKaristir(q.sebepler.map((_, i) => i), q.id);
    const kilit = !!st.d.sebep;
    const sebepler = sira.map((oi, k) => {
      const s = q.sebepler[oi];
      let c = '';
      if (st.g.sebep === oi) c = kilit ? (s.dogru ? 'dogru' : 'yanlis') : 'secili';
      if (kilit && s.dogru) c = 'dogru';
      return `<button class="sebep ${c}" data-sebep="${oi}" ${kilit ? 'disabled' : ''}><span class="harf">${'ABCD'[k]}</span><span>${zengin(s.metin)}</span></button>`;
    }).join('');
    return `<div class="cevaplar">
      <div class="cevaplar iki">
        ${ciktiAlani(st, 'orj', 'Orijinal kodun çıktısı')}
        ${ciktiAlani(st, 'duz', 'Düzeltilmiş kodun çıktısı', false)}
      </div>
      <div class="alan ${alanSinif(st, 'satir')}" data-alan-kap="satir">
        <div class="alan-etiket">Düzeltilmiş satır <small>(hatalı satırın doğru hâli)</small>${alanIkon(st, 'satir')}</div>
        <input class="satir-girdi" data-alan="satir" value="${esc(st.g.satir || '')}" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="ör. self.__stok = deger" ${st.d.satir ? 'readonly tabindex="-1"' : ''}>
      </div>
      <div class="alan" data-alan-kap="sebep">
        <div class="alan-etiket">Hatanın sebebi${alanIkon(st, 'sebep')}</div>
        <div class="sebepler">${sebepler}</div>
      </div>
    </div>`;
  }

  function ipucuHTML(q, st) {
    return q.ipuclari.slice(0, st.h).map((h, i) =>
      `<div class="ipucu"><span class="ipucu-ikon">${ikon.ampul}</span><div><b>İpucu ${i + 1}.</b> ${zengin(h)}</div></div>`).join('');
  }

  function cozumHTML(q, st) {
    const durum = soruDurumu(q.id);
    if (durum !== 'tam' && durum !== 'cozuldu') return '';
    const pre = t => `<pre>${esc(t)}</pre>`;
    let cikti = '';
    if (q.tur === 'hata') {
      cikti = `<div class="cozum-cikti iki"><div><b>Orijinal çıktı</b>${pre(q.orijinal_cikti)}</div><div><b>Düzeltilmiş çıktı</b>${pre(q.duzeltilmis_cikti)}</div></div>
        <div class="cozum-cikti"><div><b>Düzeltilmiş satır</b>${pre(q.duzeltme[0])}</div></div>`;
    } else {
      let bos = '';
      if (q.tur === 'bosluk') bos = `<div><b>Boşluklar</b>${pre(q.bosluklar.map((b, i) => `(${i + 1}) ${b.cevap.join('  veya  ')}`).join('\n'))}</div>`;
      cikti = `<div class="cozum-cikti ${bos ? 'iki' : ''}">${bos}<div><b>Doğru çıktı</b>${pre(q.cikti)}</div></div>`;
    }
    const p = soruPuani(q.id);
    const bant = durum === 'tam'
      ? `<div class="tamam-bant">${ikon.kupa}<span>Tebrikler! Bu soruyu tamamen doğru çözdün: <b>${p} / ${q.puan}</b> puan.</span></div>`
      : `<div class="tamam-bant mor">${ikon.goz}<span>Çözüm gösterildi. Bu sorudan aldığın puan: <b>${p} / ${q.puan}</b>. Konuyu aşağıdan oku, sonra devam et.</span></div>`;
    return `${bant}<div class="cozum"><h4>${ikon.kitap} Çözüm ve açıklama</h4><p>${zengin(q.cozum)}</p>${cikti}</div>`;
  }

  function soruGoster(id, yon = 'sag', yenile = false) {
    const q = SORU[id];
    if (!q) return;
    D.aktif = id; kaydet();
    const st = qs(id);
    const l = liste();
    const konum = l.indexOf(id);
    const bitti = ['tam', 'cozuldu'].includes(soruDurumu(id));
    const ipucuKalan = q.ipuclari.length - st.h;
    const kap = $('#soruKap');
    kap.innerHTML = `
      <article class="soru-kart ${yenile ? '' : yon === 'sol' ? 'kart-gir-sol' : 'kart-gir-sag'}" data-id="${id}">
        <div class="soru-bas">
          <span class="soru-no">SORU ${id}</span>
          <span class="cip" style="color:${KONU_RENK[q.konu]};border-color:${KONU_RENK[q.konu]}55">${esc(q.konu)}</span>
          <span class="cip c-${q.tur}">${TUR_AD[q.tur]}</span>
          <span class="cip cip-puan">${soruPuani(id)} / ${q.puan} puan</span>
        </div>
        <h2 class="soru-baslik">${esc(q.baslik)}</h2>
        <p class="soru-metin">${zengin(q.metin)}</p>
        ${kodHTML(q, st)}
        ${cevapHTML(q, st)}
        <div class="aksiyonlar">
          <button class="btn btn-ipucu" id="ipucuBtn" ${ipucuKalan <= 0 || bitti ? 'disabled' : ''}>
            ${ikon.ampul.replace('<svg', '<svg width="18" height="18"')} İpucu al <span>(${st.h}/${q.ipuclari.length})</span>
          </button>
          <button class="btn btn-hayalet" id="cozumBtn" ${bitti ? 'disabled' : ''}>Çözümü göster</button>
          <span class="ayrac"></span>
          <span class="kisayol"><kbd>Ctrl</kbd> + <kbd>Enter</kbd></span>
          <button class="btn btn-ana" id="kontrolBtn" ${bitti ? 'disabled' : ''}>Kontrol et</button>
        </div>
        <div class="ipuclari" id="ipuclari">${ipucuHTML(q, st)}</div>
        <div class="geri-bildirim" id="geriBildirim">${yenile ? (geriBildirim[id] || '') : ''}</div>
        <div id="cozumAlan">${cozumHTML(q, st)}</div>
        <div class="gezinme">
          <button class="btn btn-hayalet" id="oncekiBtn" ${konum <= 0 ? 'disabled' : ''}>${ikon.sol} Önceki</button>
          <span class="kisayol" style="align-self:center">${konum + 1} / ${l.length}</span>
          <button class="btn ${bitti ? 'btn-ana nabiz' : 'btn-hayalet'}" id="sonrakiBtn">${konum >= l.length - 1 ? 'Sonuçları gör' : 'Sonraki'} ${ikon.sag}</button>
        </div>
      </article>`;
    $$('textarea', kap).forEach(boyutla);
    gezginGuncelle();
    if (!yenile) {
      const kart = $('.soru-kart', kap);
      const ust = kart.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > ust) window.scrollTo({ top: ust, behavior: 'smooth' });
      $('#kenar').classList.remove('acik'); $('#kenarPerde').classList.remove('acik');
    }
  }

  function boyutla(t) { t.style.height = 'auto'; t.style.height = Math.max(96, t.scrollHeight + 2) + 'px'; }

  /* ---------------- Kontrol ---------------- */
  function gb(tur, baslik, govde = '') {
    const ik = { iyi: ikon.ok, kotu: ikon.no, uyari: ikon.uyari }[tur];
    return `<div class="gb ${tur}"><div class="gb-bas">${ik}<span>${baslik}</span></div>${govde}</div>`;
  }

  function ciktiGeriBildirim(ad, r, q, st, ekYon) {
    if (r.ok) return r.boslukFarki ? gb('uyari', `${ad}: doğru`, '<p>Küçük boşluk farkları göz ardı edildi. Sınavda boşlukları da Python\'un yazdırdığı gibi yazmaya dikkat et.</p>') : '';
    const dogruSay = r.satir.filter(x => x.d === 'ok').length;
    let p = [];
    if (!r.uSay) return gb('kotu', `${ad}: boş`, '<p>Bu alana henüz bir şey yazmadın.</p>');
    if (r.uSay !== r.eSay) p.push(`Beklenen çıktı <b>${r.eSay}</b> satır, sen <b>${r.uSay}</b> satır yazdın.`);
    p.push(`Yazdığın satırlardan <b>${dogruSay}</b> tanesi doğru yerde ve doğru.`);
    if (st.a >= 2 && r.hataVar && !r.kullaniciHata) p.push('Dikkat: kod bir noktada hata verip duruyor olabilir. Öyleyse son satıra hatanın türünü yaz.');
    if (!r.hataVar && r.kullaniciHata) p.push('Bu kod hata vermeden sonuna kadar çalışıyor. Hata adı yazmana gerek yok.');
    const fark = '<div class="fark">' + r.satir.map((x, i) => `
      <div class="fark-satir ${x.d}"><span class="fn">${i + 1}</span><span class="fi">${x.d === 'ok' ? '✓' : '✗'}</span>
      <span class="ft">${esc(x.t)}${x.m ? `<span class="fm">→ ${zengin(x.m)}</span>` : ''}</span></div>`).join('') + '</div>';
    const yon = ekYon ? `<p>${zengin(ekYon)}</p>` : '';
    return gb('kotu', `${ad}: hatalı`, `<p>${p.join(' ')}</p>${fark}${yon}`);
  }

  function kontrol() {
    const kart = $('.soru-kart');
    if (!kart) return;
    const id = +kart.dataset.id, q = SORU[id], st = qs(id);
    if (['tam', 'cozuldu'].includes(soruDurumu(id))) return;
    st.a++;
    const onceki = soruPuani(id);
    const yeniDogru = [], yanlis = [], parcalar = [];
    const puanlar = Object.fromEntries(alanlar(q));
    const dogruYap = f => { st.d[f] = 'ok'; st.p[f] = puanlar[f]; yeniDogru.push(f); };

    if (q.tur === 'bosluk') {
      const dogruB = [], yanlisB = [];
      q.bosluklar.forEach((b, i) => {
        const f = 'b' + (i + 1);
        if (st.d[f]) return;
        const r = bosKontrol(b, st.g[f]);
        if (r.ok) { dogruYap(f); dogruB.push(i + 1); } else { yanlis.push(f); yanlisB.push(`<li><b>(${i + 1})</b> ${zengin(r.mesaj)}</li>`); }
      });
      if (dogruB.length) parcalar.push(gb('iyi', `Doğru boşluk${dogruB.length > 1 ? 'lar' : ''}: ${dogruB.map(n => `(${n})`).join(', ')}`));
      if (yanlisB.length) parcalar.push(gb('kotu', `Hatalı boşluk${yanlisB.length > 1 ? 'lar' : ''}`, `<ul>${yanlisB.join('')}</ul>`));
    }
    if (q.tur === 'bosluk' || q.tur === 'cikti') {
      if (!st.d.out) {
        const r = ciktiKontrol(st.g.out, q.cikti, q.tuzaklar);
        if (r.ok) dogruYap('out'); else yanlis.push('out');
        let ek = q.cikti_yon;
        if (!r.ok && q.tur === 'bosluk' && yanlis.some(f => f[0] === 'b')) ek = (ek ? ek + ' ' : '') + 'Önce boşlukları doğru doldur; çıktı onlara bağlı.';
        const h = ciktiGeriBildirim('Çıktı', r, q, st, ek);
        if (h) parcalar.push(h);
        if (r.ok && !r.boslukFarki) parcalar.push(gb('iyi', 'Çıktı doğru'));
      }
    }
    if (q.tur === 'hata') {
      [['orj', 'Orijinal çıktı', q.orijinal_cikti], ['duz', 'Düzeltilmiş çıktı', q.duzeltilmis_cikti]].forEach(([f, ad, bek]) => {
        if (st.d[f]) return;
        const r = ciktiKontrol(st.g[f], bek, []);
        if (r.ok) { dogruYap(f); parcalar.push(r.boslukFarki ? ciktiGeriBildirim(ad, r, q, st) : gb('iyi', `${ad} doğru`)); }
        else {
          yanlis.push(f);
          const ek = f === 'duz' && !st.d.satir ? 'Önce hatayı bul ve düzelt; düzeltilmiş kodu kafanda baştan çalıştır.' : '';
          parcalar.push(ciktiGeriBildirim(ad, r, q, st, ek));
        }
      });
      if (!st.d.satir) {
        const r = satirKontrol(q, st.g.satir);
        if (r.ok) { dogruYap('satir'); parcalar.push(gb('iyi', 'Düzeltilmiş satır doğru')); }
        else { yanlis.push('satir'); parcalar.push(gb('kotu', 'Düzeltilmiş satır hatalı', `<p>${zengin(r.mesaj)}</p>`)); }
      }
      if (!st.d.sebep) {
        if (st.g.sebep === undefined || st.g.sebep === null) { yanlis.push('sebep'); parcalar.push(gb('kotu', 'Sebep seçilmedi', '<p>Hatanın sebebini seçeneklerden seç.</p>')); }
        else {
          const s = q.sebepler[st.g.sebep];
          if (s.dogru) { dogruYap('sebep'); parcalar.push(gb('iyi', 'Sebep doğru', `<p>${zengin(s.neden)}</p>`)); }
          else { yanlis.push('sebep'); parcalar.push(gb('kotu', 'Bu sebep yanlış', `<p>${zengin(s.neden)}</p>`)); }
        }
      }
    }

    const tamam = soruDurumu(id) === 'tam';
    if (tamam) parcalar.unshift(gb('iyi', 'Hepsi doğru! Harika iş.'));
    else if (!yanlis.length) { /* olamaz */ }
    else if (st.h < q.ipuclari.length && st.a >= 2) parcalar.push(gb('uyari', 'Takıldın mı?', '<p>Bir ipucu almayı dene. Hâlâ zorlanıyorsan çözümü görüp açıklamayı okuyabilirsin.</p>'));
    geriBildirim[id] = parcalar.join('');
    kaydet(true);

    soruGoster(id, 'sag', true);
    // animasyonlar
    requestAnimationFrame(() => {
      yanlis.forEach(f => {
        const el = $(`[data-bosluk="${f}"]`) || $(`[data-alan-kap="${f}"]`);
        if (!el) return;
        el.classList.add('yanlis', 'salla');
        setTimeout(() => el.classList.remove('salla'), 600);
        if (f === 'sebep') { const sec = $('.sebep.secili'); if (sec) { sec.classList.remove('secili'); sec.classList.add('yanlis'); } }
      });
      yeniDogru.forEach(f => {
        const el = $(`[data-bosluk="${f}"] input`) || $(`[data-alan-kap="${f}"] textarea`) || $(`[data-alan-kap="${f}"] input`) || $(`[data-alan-kap="${f}"] .sebep.dogru`);
        if (el) el.classList.add('parla');
      });
      const kazanc = soruPuani(id) - onceki;
      if (tamam) {
        const b = $('#cozumAlan');
        const r = (b || kart).getBoundingClientRect();
        konfeti(window.innerWidth / 2, Math.min(r.top, window.innerHeight * 0.6));
        tost(`Mükemmel! +${kazanc} puan`, 'iyi');
      } else if (kazanc > 0) tost(`+${kazanc} puan`, 'iyi');
      puanGuncelle(kazanc > 0);
      const hedef = tamam ? $('#cozumAlan') : $('#geriBildirim');
      if (hedef) {
        const r = hedef.getBoundingClientRect();
        if (r.top > window.innerHeight - 120 || r.top < 70) window.scrollTo({ top: r.top + window.scrollY - 140, behavior: 'smooth' });
      }
      const ilkYanlis = yanlis.map(f => $(`[data-alan="${f}"]`)).find(Boolean);
      if (ilkYanlis && document.activeElement !== ilkYanlis) ilkYanlis.focus({ preventScroll: true });
    });
  }

  function ipucuAl() {
    const kart = $('.soru-kart'); if (!kart) return;
    const id = +kart.dataset.id, q = SORU[id], st = qs(id);
    if (st.h >= q.ipuclari.length) return;
    st.h++; kaydet();
    $('#ipuclari').innerHTML = ipucuHTML(q, st);
    const b = $('#ipucuBtn');
    b.querySelector('span').textContent = `(${st.h}/${q.ipuclari.length})`;
    if (st.h >= q.ipuclari.length) b.disabled = true;
    const son = $('#ipuclari').lastElementChild;
    if (son) { const r = son.getBoundingClientRect(); if (r.bottom > window.innerHeight) window.scrollTo({ top: r.bottom + window.scrollY - window.innerHeight + 40, behavior: 'smooth' }); }
  }

  let cozumOnay = null;
  function cozumGoster() {
    const kart = $('.soru-kart'); if (!kart) return;
    const id = +kart.dataset.id, q = SORU[id], st = qs(id);
    const btn = $('#cozumBtn');
    if (cozumOnay !== id) {
      cozumOnay = id;
      btn.textContent = 'Emin misin? Evet, göster';
      btn.classList.add('btn-tehlike');
      setTimeout(() => { if (cozumOnay === id && btn.isConnected) { cozumOnay = null; btn.textContent = 'Çözümü göster'; btn.classList.remove('btn-tehlike'); } }, 4000);
      return;
    }
    cozumOnay = null;
    alanlar(q).forEach(([f]) => {
      if (st.d[f]) return;
      st.d[f] = 'goz';
      if (f[0] === 'b') st.g[f] = q.bosluklar[+f.slice(1) - 1].cevap[0];
      else if (f === 'out') st.g[f] = q.cikti;
      else if (f === 'orj') st.g[f] = q.orijinal_cikti;
      else if (f === 'duz') st.g[f] = q.duzeltilmis_cikti;
      else if (f === 'satir') st.g[f] = q.duzeltme[0];
      else if (f === 'sebep') st.g[f] = q.sebepler.findIndex(s => s.dogru);
    });
    geriBildirim[id] = '';
    kaydet(true);
    soruGoster(id, 'sag', true);
    requestAnimationFrame(() => {
      const c = $('#cozumAlan');
      if (c) window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
    });
  }

  function git(adim) {
    const l = liste(); const i = l.indexOf(D.aktif);
    const j = i + adim;
    if (j < 0) return;
    if (j >= l.length) { goster('sonuc'); return; }
    soruGoster(l[j], adim > 0 ? 'sag' : 'sol');
  }

  /* ---------------- Sonuç ---------------- */
  function sonucCiz() {
    const p = toplamPuan(), yuzde = Math.round((p / MAX_PUAN) * 100);
    const tam = SORULAR.filter(q => soruDurumu(q.id) === 'tam').length;
    const biten = bitenSayisi();
    $('#sonucPuan').textContent = `${p} / ${MAX_PUAN} puan`;
    const baslik = yuzde >= 85 ? 'Sınava hazırsın!' : yuzde >= 60 ? 'Çok iyi gidiyorsun!' : yuzde >= 30 ? 'Güzel bir başlangıç' : biten ? 'Çalışmaya devam!' : 'Henüz başlamadın';
    $('#sonucBaslik').textContent = baslik;
    $('#sonucAlt').textContent = `${SORULAR.length} sorudan ${tam} tanesini tamamen doğru çözdün, ${biten - tam} sorunun çözümüne baktın. ${SORULAR.length - biten} soru henüz bitmedi.`;
    const halka = $('#halkaDolu');
    halka.style.transition = 'none'; halka.style.strokeDashoffset = 326.7; void halka.offsetWidth;
    halka.style.transition = '';
    halka.style.stroke = yuzde >= 60 ? 'var(--yesil)' : yuzde >= 30 ? 'var(--sari)' : 'var(--kirmizi)';
    requestAnimationFrame(() => { halka.style.strokeDashoffset = 326.7 * (1 - yuzde / 100); });
    sayiAnimasyon($('#sonucYuzde'), 0, yuzde, 1400, v => v + '%');
    $('#konuCubuklar').innerHTML = KONULAR.map(k => {
      const qs_ = SORULAR.filter(q => q.konu === k);
      const mx = qs_.reduce((t, q) => t + q.puan, 0), al = qs_.reduce((t, q) => t + soruPuani(q.id), 0);
      const y = Math.round((al / mx) * 100);
      return `<button class="kc" data-konu="${esc(k)}" style="--renk:${KONU_RENK[k]}"><b>${esc(k)}</b><div class="kc-iz"><i data-w="${y}"></i></div><span>${y}%</span></button>`;
    }).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => $$('.kc-iz i').forEach(i => { i.style.width = i.dataset.w + '%'; })));
    puanGuncelle(false);
  }

  /* ---------------- Puan, tost, konfeti ---------------- */
  let gosterilenPuan = 0;
  function puanGuncelle(zipla) {
    const yeni = toplamPuan();
    const el = $('#puanYazi');
    sayiAnimasyon(el, gosterilenPuan, yeni, 700, v => v);
    gosterilenPuan = yeni;
    if (zipla) { const h = $('.puan-hap'); h.classList.remove('zipla'); void h.offsetWidth; h.classList.add('zipla'); }
  }
  function sayiAnimasyon(el, a, b, sure, bicim) {
    const t0 = performance.now();
    const adim = t => {
      const k = Math.min(1, (t - t0) / sure), e = 1 - Math.pow(1 - k, 3);
      el.textContent = bicim(Math.round(a + (b - a) * e));
      if (k < 1) requestAnimationFrame(adim);
    };
    requestAnimationFrame(adim);
  }
  function tost(m, tur = '') {
    const t = document.createElement('div');
    t.className = 'tost ' + tur; t.textContent = m;
    $('#tostKap').appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  const kanvas = $('#konfeti'), ctx = kanvas.getContext('2d');
  let parcaciklar = [], konfetiCalisiyor = false;
  function kanvasBoyut() { const r = window.devicePixelRatio || 1; kanvas.width = innerWidth * r; kanvas.height = innerHeight * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
  function konfeti(x, y) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    kanvasBoyut();
    const renk = ['#ffd43b', '#5aa9ff', '#34d399', '#f472b6', '#a78bfa', '#fb923c'];
    for (let i = 0; i < 140; i++) {
      const a = Math.random() * Math.PI * 2, h = 4 + Math.random() * 9;
      parcaciklar.push({ x, y, vx: Math.cos(a) * h, vy: Math.sin(a) * h - 6, g: 0.25 + Math.random() * 0.12, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6,
        r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: renk[i % renk.length], o: 1 });
    }
    if (!konfetiCalisiyor) { konfetiCalisiyor = true; requestAnimationFrame(konfetiKare); }
  }
  function konfetiKare() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parcaciklar = parcaciklar.filter(p => p.o > 0.02 && p.y < innerHeight + 40);
    for (const p of parcaciklar) {
      p.vx *= 0.985; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.o -= 0.006;
      ctx.save(); ctx.globalAlpha = Math.max(0, p.o); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); ctx.restore();
    }
    if (parcaciklar.length) requestAnimationFrame(konfetiKare);
    else { konfetiCalisiyor = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* ---------------- Bilgi kartları ---------------- */
  const KARTLAR = window.KARTLAR || [];
  const KART = Object.fromEntries(KARTLAR.map(k => [k.id, k]));
  const KART_KONULAR = [...new Set(KARTLAR.map(k => k.konu))];
  const KART_ANAHTAR = 'oopSinavKampi.kartlar.v1';
  let K = kartYukle();
  let kartArka = false, kartMesgul = false;
  function kartYukle() {
    const v = { d: {}, konu: null, idx: 0, mod: 'deste', gizle: false, sira: null };
    try { const d = JSON.parse(localStorage.getItem(KART_ANAHTAR)); if (d && d.d) return Object.assign(v, d); } catch (e) { /* bozuk kayıt */ }
    return v;
  }
  function kartKaydet() { try { localStorage.setItem(KART_ANAHTAR, JSON.stringify(K)); } catch (e) { /* kota */ } }
  ikon.cevir = '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M18 3v4h-4M6 21v-4h4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  ikon.tekrar = '<svg viewBox="0 0 24 24"><path d="M4 4v6h6M4.5 15a8 8 0 1 0 1.8-8.3L4 10" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function kartListesi() {
    let l = K.sira ? K.sira.map(id => KART[id]).filter(Boolean) : KARTLAR.slice();
    if (K.konu) l = l.filter(k => k.konu === K.konu);
    if (K.gizle) l = l.filter(k => K.d[k.id] !== 'bil');
    return l;
  }

  // Kart metni: boş satır = yeni blok, "- " = madde, "|" = tablo, `kod`, **kalın**
  function satirIci(s) {
    const kodlar = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => { kodlar.push(c); return String.fromCharCode(0xE100 + kodlar.length - 1); });
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/[\uE100-\uE1FF]/g, ch => `<code>${esc(kodlar[ch.charCodeAt(0) - 0xE100])}</code>`);
  }
  function zenginBlok(metin) {
    let html = '';
    for (const blok of String(metin || '').split(/\n\s*\n/)) {
      const gruplar = [];
      for (const l of blok.split('\n')) {
        if (!l.trim()) continue;
        const tur = /^\s*- /.test(l) ? 'ul' : /^\s*\|/.test(l) ? 'tablo' : 'p';
        const son = gruplar[gruplar.length - 1];
        if (son && son.tur === tur) son.satir.push(l); else gruplar.push({ tur, satir: [l] });
      }
      for (const g of gruplar) {
        if (g.tur === 'ul') html += '<ul>' + g.satir.map(l => `<li>${satirIci(l.replace(/^\s*- /, ''))}</li>`).join('') + '</ul>';
        else if (g.tur === 'p') html += `<p>${g.satir.map(satirIci).join('<br>')}</p>`;
        else {
          const hucre = l => { const h = l.trim().split('|').map(x => x.trim()); if (h[0] === '') h.shift(); if (h[h.length - 1] === '') h.pop(); return h; };
          const [bas, ...govde] = g.satir.map(hucre);
          html += '<div class="tablo-kap"><table><thead><tr>' + bas.map(h => `<th>${satirIci(h)}</th>`).join('') + '</tr></thead><tbody>' +
            govde.map(r => '<tr>' + r.map(h => `<td>${satirIci(h)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
        }
      }
    }
    return html;
  }
  function kodMini(kod, etiket) {
    const s = String(kod).replace(/\n+$/, '').split('\n');
    return `<div class="kod-mini"><div class="kod-mini-bas"><span>${esc(etiket)}</span><span>${s.length} satır</span></div><div class="kod-icerik">` +
      s.map((l, i) => `<div class="ks"><span class="ksn">${i + 1}</span><span class="ksk">${vurgula(l) || ' '}</span></div>`).join('') + '</div></div>';
  }
  const ciktiKutu = (baslik, metin, ek = '') => `<div class="cikti-kutu ${ek}"><b>${baslik}</b><pre>${esc(String(metin).replace(/\n+$/, '')) || '(çıktı yok)'}</pre></div>`;
  const kartRozet = id => K.d[id] === 'bil' ? '<span class="rozet bil">Biliyorum</span>' : K.d[id] === 'tek' ? '<span class="rozet tek">Tekrar edilecek</span>' : '';
  const konuRozet = konu => `<span class="rozet konu" style="--renk:${KONU_RENK[konu] || 'var(--mavi)'}">${esc(konu)}</span>`;
  function arkaIcerik(k) {
    let h = '';
    if (k.cevap != null) h += ciktiKutu('Cevap: kodun çıktısı', k.cevap, 'cevap-kutu');
    h += `<div class="zt">${zenginBlok(k.arka)}</div>`;
    if (k.kod) {
      h += kodMini(k.kod, k.kod_cikti != null ? 'ornek.py' : 'örnek kod');
      if (k.kod_cikti != null) h += ciktiKutu('Çıktı', k.kod_cikti);
    }
    if (k.dikkat) h += `<div class="dikkat-kutu">${ikon.uyari}<div><b>Sınavda dikkat:</b> ${satirIci(k.dikkat)}</div></div>`;
    return h;
  }
  function kartYuzu(k, sira, toplam) {
    const ust = `<div class="bkart-ust">${konuRozet(k.konu)}${kartRozet(k.id)}<span class="bkart-no">#${k.id}</span></div>`;
    if (!kartArka) {
      return ust + `<div class="bkart-govde"><p class="bkart-soru">${satirIci(k.on)}</p>${k.on_kod ? kodMini(k.on_kod, 'soru.py') : ''}</div>` +
        `<div class="bkart-alt">${ikon.cevir}<span>Cevabı görmek için karta dokun ya da <b>Boşluk</b> tuşuna bas</span></div>`;
    }
    return ust + `<h3 class="bkart-baslik">${esc(k.baslik)}</h3><p class="bkart-kucuksoru">${satirIci(k.on)}</p>${k.on_kod ? kodMini(k.on_kod, 'soru.py') : ''}${arkaIcerik(k)}`;
  }

  function kartlarCiz() {
    const bilinen = KARTLAR.filter(k => K.d[k.id] === 'bil').length;
    $('#kartAlt').textContent = `${KARTLAR.length} kart · ${KART_KONULAR.length} konu · ${bilinen} tanesini biliyorsun`;
    $$('[data-kartmod]').forEach(b => b.classList.toggle('aktif', b.dataset.kartmod === K.mod));
    $('#kartGizleSec').checked = !!K.gizle;
    const kb = $('#kartKaristirBtn');
    kb.textContent = K.sira ? 'Sıraya diz' : 'Karıştır';
    kb.hidden = K.mod !== 'deste';
    const say = konu => { const l = KARTLAR.filter(k => !konu || k.konu === konu); return `${l.filter(k => K.d[k.id] === 'bil').length}/${l.length}`; };
    $('#kartKonular').innerHTML = `<button class="kcip ${!K.konu ? 'aktif' : ''}" data-kkonu="">Tümü <small>${say(null)}</small></button>` +
      KART_KONULAR.map(k => `<button class="kcip ${K.konu === k ? 'aktif' : ''}" data-kkonu="${esc(k)}" style="--renk:${KONU_RENK[k] || 'var(--mavi)'}"><i></i>${esc(k)} <small>${say(k)}</small></button>`).join('');
    if (K.mod === 'liste') listeCiz(); else desteCiz();
  }

  function desteCiz(giris) {
    const l = kartListesi();
    const alan = $('#kartAlan');
    if (!l.length) {
      alan.innerHTML = `<div class="bos-durum">${durumIkon('ok')}<h3>Bu destedeki bütün kartları biliyorsun</h3><p>"Bildiklerimi gizle" açık olduğu için kart kalmadı.</p><button class="btn btn-ana" id="kartGosterBtn">Bildiklerimi göster</button></div>`;
      return;
    }
    if (K.idx > l.length) K.idx = l.length;
    if (K.idx < 0) K.idx = 0;
    const bil = l.filter(k => K.d[k.id] === 'bil').length, tek = l.filter(k => K.d[k.id] === 'tek').length;
    const ust = `<div class="deste-ust"><span class="say">${Math.min(K.idx + 1, l.length)} / ${l.length}</span><div class="ilerleme-cubuk"><div class="ilerleme-dolu" style="width:${(K.idx / l.length) * 100}%"></div></div><span class="bil">✓ ${bil}</span><span class="tek">↻ ${tek}</span></div>`;
    if (K.idx === l.length) {
      alan.innerHTML = `<div class="deste">${ust}<div class="bos-durum">${ikon.kupa.replace('<svg', '<svg class="bitis-ikon"')}<h3>Desteyi bitirdin</h3><p>${bil} kartı biliyorsun, ${tek} kart tekrar listende.</p>` +
        `<div class="bitis-btnler"><button class="btn btn-ana" id="kartBastanBtn">Baştan başla</button>` +
        (!K.gizle && bil ? '<button class="btn btn-hayalet" id="kartEksikBtn">Bildiklerimi gizleyip tekrar et</button>' : '') + '</div></div></div>';
      return;
    }
    const k = l[K.idx];
    alan.innerHTML = `<div class="deste">${ust}<div class="kart-sahne"><div class="bkart ${kartArka ? 'arka' : ''}" id="bkart" tabindex="0" role="button" aria-label="Kartı çevir" style="--renk:${KONU_RENK[k.konu] || 'var(--mavi)'}">${kartYuzu(k, K.idx + 1, l.length)}</div></div>` +
      `<div class="deste-kontrol"><button class="btn btn-hayalet ok-btn" id="kartOnceki" title="Önceki (←)" ${K.idx === 0 ? 'disabled' : ''}>${ikon.sol}</button>` +
      `<button class="btn btn-tekrar" id="kartTekrar">${ikon.tekrar} Tekrar et</button>` +
      `<button class="btn btn-cevir" id="kartCevir">${ikon.cevir} ${kartArka ? 'Soruya dön' : 'Çevir'}</button>` +
      `<button class="btn btn-bil" id="kartBil">${ikon.ok} Biliyorum</button>` +
      `<button class="btn btn-hayalet ok-btn" id="kartSonraki" title="Sonraki (→)">${ikon.sag}</button></div>` +
      `<div class="kart-kisayol"><kbd>Boşluk</kbd> çevir · <kbd>←</kbd><kbd>→</kbd> gez · <kbd>B</kbd> biliyorum · <kbd>T</kbd> tekrar et</div></div>`;
    if (giris) {
      const el = $('#bkart');
      const dx = giris === 'sol' ? -60 : 60;
      el.animate([{ opacity: 0, transform: `translateX(${dx}px) scale(0.97)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(0.22,1,0.36,1)' });
    }
  }

  function kartCevir() {
    const el = $('#bkart');
    if (!el || kartMesgul) return;
    kartMesgul = true;
    const l = kartListesi(), k = l[K.idx];
    const yon = kartArka ? -1 : 1;
    el.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${90 * yon}deg)` }], { duration: 170, easing: 'cubic-bezier(0.5,0,1,1)' }).onfinish = () => {
      kartArka = !kartArka;
      el.classList.toggle('arka', kartArka);
      el.innerHTML = kartYuzu(k, K.idx + 1, l.length);
      const cb = $('#kartCevir'); if (cb) cb.innerHTML = `${ikon.cevir} ${kartArka ? 'Soruya dön' : 'Çevir'}`;
      el.animate([{ transform: `rotateY(${-90 * yon}deg)` }, { transform: `rotateY(${8 * yon}deg)`, offset: 0.75 }, { transform: 'rotateY(0deg)' }], { duration: 320, easing: 'cubic-bezier(0,0,0.3,1)' }).onfinish = () => { kartMesgul = false; };
    };
  }

  function desteyeKaydir() { const d = $('.deste'); if (d && d.getBoundingClientRect().top < 64) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function kartGit(adim) {
    const l = kartListesi();
    const yeni = K.idx + adim;
    if (kartMesgul || yeni < 0 || yeni > l.length) return;
    K.idx = yeni; kartArka = false; kartKaydet();
    desteCiz(adim < 0 ? 'sol' : 'sag');
    desteyeKaydir();
  }

  function kartIsaretle(durum) {
    const el = $('#bkart');
    if (!el || kartMesgul) return;
    const l = kartListesi(), k = l[K.idx];
    K.d[k.id] = durum;
    if (!(K.gizle && durum === 'bil')) K.idx++;
    kartArka = false; kartKaydet();
    kartMesgul = true;
    const dx = durum === 'bil' ? 1 : -1;
    el.style.boxShadow = durum === 'bil' ? '0 0 0 2px rgba(52,211,153,0.7), 0 20px 60px -20px rgba(52,211,153,0.5)' : '0 0 0 2px rgba(251,113,133,0.7), 0 20px 60px -20px rgba(251,113,133,0.5)';
    el.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${dx * 70}%) rotate(${dx * 9}deg)`, opacity: 0 }], { duration: 340, easing: 'cubic-bezier(0.5,0,0.75,0)', fill: 'forwards' }).onfinish = () => {
      kartMesgul = false;
      kartlarCiz();
      desteyeKaydir();
      const yeni = $('#bkart');
      if (yeni) yeni.animate([{ opacity: 0, transform: 'translateY(16px) scale(0.96)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(0.34,1.56,0.64,1)' });
    };
  }

  function listeCiz() {
    const l = kartListesi().slice().sort((a, b) => a.id - b.id);
    if (!l.length) {
      $('#kartAlan').innerHTML = `<div class="bos-durum">${durumIkon('ok')}<h3>Gösterilecek kart kalmadı</h3><p>Bildiğin kartlar gizleniyor.</p><button class="btn btn-ana" id="kartGosterBtn">Bildiklerimi göster</button></div>`;
      return;
    }
    let html = '<div class="kliste">', onceki = null, i = 0;
    for (const k of l) {
      const renk = KONU_RENK[k.konu] || 'var(--mavi)';
      if (k.konu !== onceki) { html += `<h2 class="kliste-grup" style="--renk:${renk}">${esc(k.konu)}</h2>`; onceki = k.konu; }
      html += `<article class="knot" style="--renk:${renk};animation-delay:${Math.min(i++ * 35, 500)}ms"><div class="knot-bas"><h3>${esc(k.baslik)}</h3>${kartRozet(k.id)}<span class="bkart-no">#${k.id}</span></div>` +
        `<p class="knot-soru">${satirIci(k.on)}</p>${k.on_kod ? kodMini(k.on_kod, 'soru.py') : ''}${arkaIcerik(k)}</article>`;
    }
    $('#kartAlan').innerHTML = html + '</div>';
  }

  function kartlarClick(t) {
    const kc = t.closest('[data-kkonu]');
    if (kc) { K.konu = kc.dataset.kkonu || null; K.idx = 0; kartArka = false; kartKaydet(); kartlarCiz(); return true; }
    const km = t.closest('[data-kartmod]');
    if (km) { K.mod = km.dataset.kartmod; kartArka = false; kartKaydet(); kartlarCiz(); return true; }
    const bk = t.closest('#bkart');
    if (bk) {
      if (kartArka && (String(window.getSelection()) || t.closest('.kod-mini, .tablo-kap, .cikti-kutu'))) return true;
      kartCevir(); return true;
    }
    const btn = t.closest('button');
    if (!btn) return false;
    switch (btn.id) {
      case 'kartlarBtn': case 'kartlarUstBtn': goster('kartlar'); return true;
      case 'kartCevir': kartCevir(); return true;
      case 'kartOnceki': kartGit(-1); return true;
      case 'kartSonraki': kartGit(1); return true;
      case 'kartBil': kartIsaretle('bil'); return true;
      case 'kartTekrar': kartIsaretle('tek'); return true;
      case 'kartBastanBtn': K.idx = 0; kartArka = false; kartKaydet(); desteCiz('sag'); return true;
      case 'kartEksikBtn': K.gizle = true; K.idx = 0; kartArka = false; kartKaydet(); kartlarCiz(); return true;
      case 'kartGosterBtn': K.gizle = false; K.idx = 0; kartKaydet(); kartlarCiz(); return true;
      case 'kartKaristirBtn': {
        if (K.sira) { K.sira = null; tost('Kartlar sıraya dizildi'); }
        else { K.sira = tohumluKaristir(KARTLAR.map(k => k.id), Date.now() % 100000); tost('Kartlar karıştırıldı'); }
        K.idx = 0; kartArka = false; kartKaydet(); kartlarCiz();
        return true;
      }
    }
    return false;
  }
  $('#kartGizleSec').addEventListener('change', e => { K.gizle = e.target.checked; K.idx = 0; kartArka = false; kartKaydet(); kartlarCiz(); });

  function kartlarTus(e) {
    if (K.mod !== 'deste' || e.ctrlKey || e.metaKey || e.altKey) return;
    const a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
    const tus = e.key.toLowerCase();
    if (e.key === ' ' || (e.key === 'Enter' && !(a && a.tagName === 'BUTTON'))) { if ($('#bkart')) { e.preventDefault(); kartCevir(); } }
    else if (e.key === 'ArrowRight') kartGit(1);
    else if (e.key === 'ArrowLeft') kartGit(-1);
    else if (tus === 'b') kartIsaretle('bil');
    else if (tus === 't') kartIsaretle('tek');
  }

  /* ---------------- Olaylar ---------------- */
  document.addEventListener('input', e => {
    const el = e.target.closest('[data-alan]');
    if (!el) return;
    const kart = el.closest('.soru-kart'); if (!kart) return;
    const st = qs(+kart.dataset.id);
    st.g[el.dataset.alan] = el.value;
    kaydet();
    if (el.tagName === 'TEXTAREA') boyutla(el);
    const kap = el.closest('.bosluk') || el.closest('.alan');
    if (kap) kap.classList.remove('yanlis');
  });

  document.addEventListener('click', e => {
    const t = e.target;
    if (kartlarClick(t)) return;
    const kc = t.closest('.konu-kart, .kc');
    if (kc) { baslat({ konu: kc.dataset.konu }); return; }
    const gk = t.closest('[data-git]');
    if (gk) { const id = +gk.dataset.git; const l = liste(); soruGoster(id, l.indexOf(id) < l.indexOf(D.aktif) ? 'sol' : 'sag'); return; }
    const sb = t.closest('.sebep');
    if (sb && !sb.disabled) {
      const kart = sb.closest('.soru-kart'); const st = qs(+kart.dataset.id);
      st.g.sebep = +sb.dataset.sebep; kaydet();
      $$('.sebep', kart).forEach(x => { x.classList.toggle('secili', x === sb); x.classList.remove('yanlis'); });
      sb.closest('.alan').classList.remove('yanlis');
      return;
    }
    if (t.closest('[data-kurallar]')) { const k = t.closest('.alan').querySelector('.kurallar'); k.hidden = !k.hidden; return; }
    const btn = t.closest('button');
    if (!btn) return;
    switch (btn.id) {
      case 'kontrolBtn': kontrol(); break;
      case 'ipucuBtn': ipucuAl(); break;
      case 'cozumBtn': cozumGoster(); break;
      case 'oncekiBtn': git(-1); break;
      case 'sonrakiBtn': git(1); break;
      case 'filtreTemizle': D.filtre = null; kaydet(); gezginCiz(); soruGoster(D.aktif, 'sag', true); break;
      case 'kenarAc': $('#kenar').classList.add('acik'); $('#kenarPerde').classList.add('acik'); break;
      case 'kenarKapat': $('#kenar').classList.remove('acik'); $('#kenarPerde').classList.remove('acik'); break;
      case 'logoBtn': case 'girisDonBtn': goster('giris'); break;
      case 'sonucBtn': goster('sonuc'); break;
      case 'yanlislaraDonBtn': baslat({ eksik: true }); break;
      case 'baslaBtn': {
        const k = $('#karisikSec').checked;
        const degisti = k !== !!D.karisik || (k && !D.sira);
        D.karisik = k;
        baslat({ devam: true, karisikDegisti: degisti });
        break;
      }
      case 'sifirlaBtn': sifirla(btn); break;
    }
  });
  $('#kenarPerde').addEventListener('click', () => { $('#kenar').classList.remove('acik'); $('#kenarPerde').classList.remove('acik'); });

  let sifirlaOnay = false;
  function sifirla(btn) {
    if (!sifirlaOnay) {
      sifirlaOnay = true;
      btn.textContent = 'Emin misin? Tüm ilerleme silinecek';
      btn.classList.add('btn-tehlike');
      setTimeout(() => { sifirlaOnay = false; btn.textContent = 'İlerlemeyi sıfırla'; btn.classList.remove('btn-tehlike'); }, 4000);
      return;
    }
    sifirlaOnay = false;
    D = { q: {}, sira: null, filtre: null, aktif: null, karisik: false };
    kaydet(true);
    Object.keys(geriBildirim).forEach(k => delete geriBildirim[k]);
    btn.textContent = 'İlerlemeyi sıfırla'; btn.classList.remove('btn-tehlike');
    tost('İlerleme sıfırlandı');
    girisCiz();
  }

  document.addEventListener('keydown', e => {
    if (!$('#kartlar').hidden) { kartlarTus(e); return; }
    if ($('#quiz').hidden) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); kontrol(); return; }
    const yaziyor = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if (yaziyor) return;
    if (e.key === 'ArrowRight') git(1);
    else if (e.key === 'ArrowLeft') git(-1);
  });
  window.addEventListener('resize', () => { if (konfetiCalisiyor) kanvasBoyut(); });

  /* ---------------- Başlangıç ---------------- */
  if (!SORULAR.length) {
    $('#giris').innerHTML = '<div class="hero"><h1>Sorular yüklenemedi</h1><p class="hero-alt">js/sorular.js bulunamadı. <code>python araclar/derle.py</code> komutunu çalıştırın.</p></div>';
    return;
  }
  gosterilenPuan = toplamPuan();
  $('#puanYazi').textContent = gosterilenPuan;
  goster('giris');
})();
