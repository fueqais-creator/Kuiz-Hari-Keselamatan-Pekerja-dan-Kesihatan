/* =========================================================
   Kuiz KKP – ABPM Wilayah Tengah
   Aplikasi kiosk offline: Kuiz, Hazard Hunt, Roda Hadiah, Admin
   ========================================================= */
(function () {
  "use strict";

  // ---------------------------------------------------------
  // Utiliti
  // ---------------------------------------------------------
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function kocok(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function idBaru() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function muat(k, asal) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : asal; } catch (e) { return asal; } }
  function simpan(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mesej("⚠️ Gagal menyimpan data"); } }
  var tMesej;
  function mesej(t) { var el = $("#mesej-ringkas"); el.textContent = t; el.classList.add("papar"); clearTimeout(tMesej); tMesej = setTimeout(function () { el.classList.remove("papar"); }, 2600); }

  // ---------------------------------------------------------
  // Data tersimpan
  // ---------------------------------------------------------
  var K = { tetapan: "kkp_tetapan", hadiah: "kkp_hadiah", rekod: "kkp_rekod" };
  var TETAPAN_ASAL = {
    pin: "1234",
    bilanganSoalan: 5,
    masaSoalan: 20,      // saat, 0 = tiada had
    masaHazard: 90,      // saat
    bilanganSoalanKanak: 5,
    masaSoalanKanak: 0,  // saat, 0 = tiada had (kanak-kanak)
    masaApi: 45,         // saat, permainan Bomba Cilik
    emasMinApi: 70,      // % api dipadam untuk Emas (Bomba Cilik)
    perakMinApi: 40,     // % api dipadam untuk Perak (Bomba Cilik)
    emasMin: 100,        // % markah minimum untuk Emas
    perakMin: 60,        // % markah minimum untuk Perak
    idle: 60,            // saat tanpa sentuhan sebelum kembali ke skrin utama
    bunyi: true,
    rodaSemua: true,     // papar semua hadiah pada roda (true) atau hadiah kategori sahaja (false)
    sheetsUrl: "",
    namaPeranti: "Kiosk 1"
  };
  var tetapan = Object.assign({}, TETAPAN_ASAL, muat(K.tetapan, {}));

  function muatHadiah() {
    var tersimpan = muat(K.hadiah, null);
    var versi = muat("kkp_hadiah_versi", 1);
    if (!tersimpan || versi !== HADIAH_VERSI) {
      simpan("kkp_hadiah_versi", HADIAH_VERSI);
      var baru = HADIAH_ASAL.map(function (h) { return Object.assign({}, h); });
      simpan(K.hadiah, baru);
      return baru;
    }
    var ada = {};
    tersimpan.forEach(function (h) { ada[h.id] = true; });
    HADIAH_ASAL.forEach(function (h) { if (!ada[h.id]) tersimpan.push(Object.assign({}, h)); });
    return tersimpan;
  }
  var hadiah = muatHadiah();
  var rekod = muat(K.rekod, []);

  function simpanHadiah() { simpan(K.hadiah, hadiah); }
  function simpanRekod() { simpan(K.rekod, rekod); }
  function simpanTetapan() { simpan(K.tetapan, tetapan); }

  if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () {}); }

  // ---------------------------------------------------------
  // Ikon SVG
  // ---------------------------------------------------------
  var IKON = {
    topi: '<svg viewBox="0 0 100 100"><path d="M12 66 Q12 22 50 20 Q88 22 88 66Z" fill="#ffcc00"/><path d="M50 20 V66 M36 24 Q34 44 36 66 M64 24 Q66 44 64 66" stroke="#d9a400" stroke-width="4" fill="none"/><rect x="4" y="62" width="92" height="12" rx="6" fill="#ffb300"/></svg>',
    pemadam: '<svg viewBox="0 0 100 100"><rect x="36" y="8" width="22" height="10" rx="3" fill="#333"/><path d="M58 12 h16 l8 10" stroke="#333" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="30" y="18" width="34" height="76" rx="14" fill="#ff3b4e"/><rect x="34" y="44" width="26" height="20" rx="3" fill="#fff"/><path d="M64 26 q22 6 16 40" stroke="#333" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
    kon: '<svg viewBox="0 0 100 100"><path d="M40 10 h20 l22 74 h-64z" fill="#ff7a1a"/><path d="M33 40 h34 l5 16 h-44z" fill="#fff"/><rect x="8" y="82" width="84" height="12" rx="4" fill="#ff7a1a"/></svg>',
    hadiah: '<svg viewBox="0 0 100 100"><rect x="12" y="40" width="76" height="52" rx="6" fill="#7c5cff"/><rect x="6" y="28" width="88" height="18" rx="5" fill="#9b82ff"/><rect x="44" y="28" width="12" height="64" fill="#ffcc00"/><path d="M50 28 C40 6 18 14 30 28 M50 28 C60 6 82 14 70 28" stroke="#ffcc00" stroke-width="7" fill="none"/></svg>',
    kuiz: '<svg viewBox="0 0 100 100"><rect x="8" y="10" width="84" height="64" rx="16" fill="#fff"/><path d="M30 74 L24 92 L46 74Z" fill="#fff"/><path d="M40 34 q0 -12 12 -12 q12 0 12 11 q0 8 -9 12 q-4 2 -4 8" stroke="#7c5cff" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="51" cy="62" r="5" fill="#7c5cff"/></svg>',
    kanta: '<svg viewBox="0 0 100 100"><circle cx="42" cy="42" r="28" fill="#fff" opacity=".35"/><circle cx="42" cy="42" r="28" stroke="#fff" stroke-width="10" fill="none"/><path d="M62 62 L88 88" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M38 30 l4 16 M42 54 v1" stroke="#ff3b4e" stroke-width="8" stroke-linecap="round"/></svg>',
    lori: '<svg viewBox="0 0 200 110"><rect x="10" y="40" width="120" height="50" rx="8" fill="#ff3b4e"/><path d="M130 50 h36 l22 24 v16 h-58z" fill="#ff3b4e"/><path d="M138 56 h24 l14 16 h-38z" fill="#bde0fe"/><rect x="20" y="28" width="104" height="8" rx="4" fill="#adb5bd"/><path d="M24 32 L120 32 M36 28 v8 M52 28 v8 M68 28 v8 M84 28 v8 M100 28 v8" stroke="#6c757d" stroke-width="3"/><rect x="20" y="58" width="100" height="8" fill="#ffcc00"/><circle cx="45" cy="92" r="14" fill="#212529"/><circle cx="45" cy="92" r="6" fill="#adb5bd"/><circle cx="160" cy="92" r="14" fill="#212529"/><circle cx="160" cy="92" r="6" fill="#adb5bd"/><rect x="150" y="38" width="16" height="10" rx="3" fill="#1fb6ff"/></svg>',
    jam: '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="38" fill="#ff7a1a"/><circle cx="50" cy="54" r="29" fill="#fff"/><path d="M50 54 V34 M50 54 L64 62" stroke="#1a1f3d" stroke-width="7" stroke-linecap="round"/><rect x="42" y="6" width="16" height="10" rx="3" fill="#ff7a1a"/></svg>'
  };
  $$("[data-ikon]").forEach(function (el) { el.innerHTML = IKON[el.getAttribute("data-ikon")] || ""; });

  // ---------------------------------------------------------
  // Bunyi (Web Audio, tanpa fail)
  // ---------------------------------------------------------
  var audio = null;
  function sediaAudio() {
    if (audio) { if (audio.state === "suspended") audio.resume(); return; }
    try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; }
  }
  function nada(freq, mula, tempoh, jenis, vol) {
    if (!audio || !tetapan.bunyi) return;
    var t = audio.currentTime + (mula || 0);
    var o = audio.createOscillator(), g = audio.createGain();
    o.type = jenis || "sine"; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tempoh);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + tempoh + 0.05);
  }
  var bunyi = {
    ketik: function () { nada(660, 0, 0.06, "triangle", 0.12); },
    betul: function () { nada(660, 0, 0.12, "triangle", 0.25); nada(990, 0.1, 0.22, "triangle", 0.25); },
    salah: function () { nada(200, 0, 0.25, "sawtooth", 0.12); nada(150, 0.12, 0.3, "sawtooth", 0.12); },
    jumpa: function () { nada(880, 0, 0.1, "sine", 0.25); nada(1320, 0.08, 0.18, "sine", 0.22); },
    detik: function () { nada(1200, 0, 0.03, "square", 0.05); },
    amaran: function () { nada(520, 0, 0.08, "square", 0.08); },
    menang: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { nada(f, i * 0.11, 0.35, "triangle", 0.22); }); }
  };

  // ---------------------------------------------------------
  // Navigasi skrin & keadaan sesi
  // ---------------------------------------------------------
  var sesi = { nama: "", kumpulan: "dewasa", cabaran: null, skor: 0, jumlah: 0, kategori: "gangsa", rekodId: null };
  var skrinKini = "s-mula";
  var pemasaAktif = [];

  function hentiPemasa() { pemasaAktif.forEach(function (t) { clearInterval(t); clearTimeout(t); }); pemasaAktif = []; }

  function ke(id) {
    hentiPemasa();
    $$(".skrin").forEach(function (s) { s.classList.remove("aktif"); });
    $("#" + id).classList.add("aktif");
    skrinKini = id;
    $$(".nama-peserta").forEach(function (el) { el.textContent = sesi.nama; });
    setIdle();
  }

  $$("[data-ke]").forEach(function (b) {
    b.addEventListener("click", function () { bunyi.ketik(); ke(b.getAttribute("data-ke")); });
  });

  function skrinPenuh() {
    var d = document.documentElement;
    if (!document.fullscreenElement && d.requestFullscreen) { d.requestFullscreen().catch(function () {}); }
  }

  function tamatSesi() {
    sesi = { nama: "", kumpulan: "dewasa", cabaran: null, skor: 0, jumlah: 0, kategori: "gangsa", rekodId: null };
    document.body.classList.remove("mod-kanak");
    namaInput = "";
    kemaskiniNama();
    $("#o-hadiah").classList.add("tersembunyi");
    $("#o-idle").classList.add("tersembunyi");
    ke("s-mula");
  }

  // ---------------------------------------------------------
  // Pemasa tiada aktiviti (idle)
  // ---------------------------------------------------------
  var tIdle = null, tIdleKira = null, rodaBerputar = false;
  function setIdle() {
    clearTimeout(tIdle); clearInterval(tIdleKira);
    $("#o-idle").classList.add("tersembunyi");
    if (skrinKini === "s-mula" || skrinKini === "s-admin") return;
    var had = Math.max(15, Number(tetapan.idle) || 60);
    tIdle = setTimeout(amaranIdle, (had - 10) * 1000);
  }
  function amaranIdle() {
    if (rodaBerputar) { setIdle(); return; }
    var n = 10;
    $("#idle-kira").textContent = n;
    $("#o-idle").classList.remove("tersembunyi");
    tIdleKira = setInterval(function () {
      n--; $("#idle-kira").textContent = n;
      if (n <= 0) { clearInterval(tIdleKira); tamatSesi(); }
    }, 1000);
  }
  document.addEventListener("pointerdown", function () {
    sediaAudio();
    if ($("#o-idle").classList.contains("tersembunyi")) setIdle();
  }, true);
  $("#btn-idle-teruskan").addEventListener("click", setIdle);

  // Halang menu tekan-lama / zum (kecuali di halaman Admin: perlu untuk Copy/Paste)
  document.addEventListener("contextmenu", function (e) {
    if (e.target && e.target.closest && e.target.closest("#s-admin")) return;
    e.preventDefault();
  });
  document.addEventListener("gesturestart", function (e) { e.preventDefault(); });

  // ---------------------------------------------------------
  // SKRIN MULA
  // ---------------------------------------------------------
  $("#btn-mula").addEventListener("click", function () {
    sediaAudio(); skrinPenuh(); bunyi.ketik();
    ke("s-kumpulan");
  });

  // ---------------------------------------------------------
  // SKRIN KUMPULAN (Dewasa / Kanak-kanak)
  // ---------------------------------------------------------
  function pilihKumpulan(k) {
    sesi.kumpulan = k;
    document.body.classList.toggle("mod-kanak", k === "kanak");
    bunyi.ketik();
    ke("s-nama");
  }
  $("#btn-kumpulan-dewasa").addEventListener("click", function () { pilihKumpulan("dewasa"); });
  $("#btn-kumpulan-kanak").addEventListener("click", function () { pilihKumpulan("kanak"); });

  // Tekan lama logo 3 saat → Admin
  (function () {
    var t = null, logo = $("#logo-mula");
    logo.addEventListener("pointerdown", function () { t = setTimeout(bukaPin, 3000); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { logo.addEventListener(ev, function () { clearTimeout(t); }); });
  })();

  // ---------------------------------------------------------
  // SKRIN NAMA – papan kekunci dalam app
  // ---------------------------------------------------------
  var namaInput = "";
  var BARIS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM'-", ["@", "/", "RUANG", "PADAM"]];
  (function binaPapan() {
    var pk = $("#papan-kekunci");
    BARIS.forEach(function (baris) {
      var row = document.createElement("div"); row.className = "baris-kekunci";
      var kunci = typeof baris === "string" ? baris.split("") : baris;
      kunci.forEach(function (k) {
        var b = document.createElement("button"); b.className = "kekunci"; b.type = "button";
        if (k === "RUANG") { b.classList.add("lebar"); b.textContent = "RUANG"; b.setAttribute("data-k", " "); }
        else if (k === "PADAM") { b.classList.add("padam"); b.textContent = "⌫ PADAM"; b.setAttribute("data-k", "DEL"); }
        else { b.textContent = k; b.setAttribute("data-k", k); }
        row.appendChild(b);
      });
      pk.appendChild(row);
    });
    pk.addEventListener("click", function (e) {
      var b = e.target.closest(".kekunci"); if (!b) return;
      var k = b.getAttribute("data-k");
      bunyi.ketik();
      if (k === "DEL") namaInput = namaInput.slice(0, -1);
      else if (namaInput.length < 30) {
        if (k === " " && (namaInput === "" || namaInput.slice(-1) === " ")) return;
        namaInput += k;
      }
      kemaskiniNama();
    });
  })();
  function kemaskiniNama() {
    $("#teks-nama").textContent = namaInput;
    $("#btn-nama-seterusnya").disabled = namaInput.trim().replace(/[^A-Z]/g, "").length < 2;
  }
  $("#btn-nama-seterusnya").addEventListener("click", function () {
    sesi.nama = namaInput.trim();
    bunyi.ketik();
    ke("s-pilih");
  });

  // ---------------------------------------------------------
  // SKRIN PILIH
  // ---------------------------------------------------------
  function kemaskiniInfo() {
    $("#info-kuiz").textContent = "Jawab " + tetapan.bilanganSoalan + " soalan keselamatan";
    $("#info-kuiz-kanak").textContent = "Jawab " + tetapan.bilanganSoalanKanak + " soalan yang seronok";
    $("#info-api").textContent = "Padam seberapa banyak api dalam " + tetapan.masaApi + " saat";
  }
  kemaskiniInfo();
  $("#btn-pilih-kuiz").addEventListener("click", function () { bunyi.ketik(); mulaKuiz(false); });
  $("#btn-pilih-kuiz-kanak").addEventListener("click", function () { bunyi.ketik(); mulaKuiz(true); });
  $("#btn-pilih-api").addEventListener("click", function () { bunyi.ketik(); mulaApi(); });
  $("#btn-pilih-hazard").addEventListener("click", function () { bunyi.ketik(); mulaHazard(); });

  // ---------------------------------------------------------
  // KUIZ
  // ---------------------------------------------------------
  var kuiz = { soalan: [], i: 0, betul: 0, keputusan: [] };

  function mulaKuiz(kanak) {
    var bank = kanak ? BANK_SOALAN_KANAK : BANK_SOALAN;
    var n = Math.min(Number(kanak ? tetapan.bilanganSoalanKanak : tetapan.bilanganSoalan) || 5, bank.length);
    kuiz = { soalan: kocok(bank).slice(0, n), i: 0, betul: 0, keputusan: [], masa: Number(kanak ? tetapan.masaSoalanKanak : tetapan.masaSoalan) || 0 };
    sesi.cabaran = kanak ? "Kuiz Cilik" : "Kuiz";
    ke("s-kuiz");
    paparSoalan();
  }

  function paparLangkah() {
    var h = "";
    for (var i = 0; i < kuiz.soalan.length; i++) {
      var c = kuiz.keputusan[i] === true ? "betul" : kuiz.keputusan[i] === false ? "salah" : i === kuiz.i ? "kini" : "";
      h += '<i class="' + c + '"></i>';
    }
    $("#kuiz-langkah").innerHTML = h;
  }

  function paparSoalan() {
    hentiPemasa();
    var s = kuiz.soalan[kuiz.i];
    paparLangkah();
    $("#kuiz-topik").textContent = "Soalan " + (kuiz.i + 1) + " / " + kuiz.soalan.length + " · " + s.topik;
    $("#kuiz-soalan").textContent = s.soalan;
    var em = $("#kuiz-emoji");
    em.textContent = s.emoji || ""; em.classList.toggle("tersembunyi", !s.emoji);
    $("#kuiz-terangan").classList.add("tersembunyi");
    $("#btn-kuiz-seterusnya").classList.add("tersembunyi");
    var senarai = $("#kuiz-pilihan");
    senarai.classList.remove("kunci", "tersembunyi");
    var pilihan = kocok(s.pilihan.map(function (t, idx) { return { t: t, betul: idx === 0 }; }));
    senarai.innerHTML = pilihan.map(function (p, i) {
      return '<button class="pilihan" data-betul="' + (p.betul ? 1 : 0) + '"><span class="huruf">' + "ABCD"[i] + "</span><span>" + esc(p.t) + "</span></button>";
    }).join("");
    // Pemasa soalan
    var had = kuiz.masa;
    var pem = $(".pemasa", $("#s-kuiz"));
    var bar = $("#kuiz-bar");
    if (had > 0) {
      pem.style.visibility = "visible"; $(".bar-masa", $("#s-kuiz")).style.visibility = "visible";
      var mula = Date.now();
      $("#kuiz-masa").textContent = had;
      bar.style.transform = "scaleX(1)";
      pem.classList.remove("kritikal");
      var t = setInterval(function () {
        var baki = had - (Date.now() - mula) / 1000;
        bar.style.transform = "scaleX(" + Math.max(0, baki / had) + ")";
        var s2 = Math.ceil(Math.max(0, baki));
        if (String(s2) !== $("#kuiz-masa").textContent) {
          $("#kuiz-masa").textContent = s2;
          if (s2 <= 5 && s2 > 0) { pem.classList.add("kritikal"); bunyi.amaran(); }
        }
        if (baki <= 0) { clearInterval(t); jawab(null); }
      }, 100);
      pemasaAktif.push(t);
    } else {
      pem.style.visibility = "hidden"; $(".bar-masa", $("#s-kuiz")).style.visibility = "hidden";
    }
  }

  $("#kuiz-pilihan").addEventListener("click", function (e) {
    var b = e.target.closest(".pilihan"); if (!b) return;
    jawab(b);
  });

  function jawab(butang) {
    hentiPemasa();
    $(".pemasa", $("#s-kuiz")).classList.remove("kritikal");
    var senarai = $("#kuiz-pilihan");
    if (senarai.classList.contains("kunci")) return;
    senarai.classList.add("kunci");
    var betul = !!(butang && butang.getAttribute("data-betul") === "1");
    $$(".pilihan", senarai).forEach(function (p) {
      if (p.getAttribute("data-betul") === "1") p.classList.add("betul");
      else if (p === butang) p.classList.add("salah");
      else p.classList.add("tersembunyi"); // sorok pilihan lain supaya terangan & butang muat skrin
    });
    kuiz.keputusan[kuiz.i] = betul;
    if (betul) { kuiz.betul++; bunyi.betul(); } else bunyi.salah();
    paparLangkah();
    var s = kuiz.soalan[kuiz.i];
    var tr = $("#kuiz-terangan");
    tr.className = "kad-terangan " + (betul ? "betul" : "salah");
    var pujian = sesi.kumpulan === "kanak" ? kocok(["Hebat!", "Bijak!", "Syabas!", "Pandai!"])[0] : "Betul!";
    tr.innerHTML = "<b>" + (betul ? "✅ " + pujian : (butang ? "❌ Kurang tepat" : "⏰ Masa tamat!")) + "</b>" + esc(s.terangan);
    var btn = $("#btn-kuiz-seterusnya");
    btn.textContent = kuiz.i + 1 < kuiz.soalan.length ? "SOALAN SETERUSNYA ›" : "LIHAT KEPUTUSAN ›";
    btn.classList.remove("tersembunyi");
  }

  $("#btn-kuiz-seterusnya").addEventListener("click", function () {
    bunyi.ketik();
    kuiz.i++;
    if (kuiz.i < kuiz.soalan.length) paparSoalan();
    else tamatCabaran(kuiz.betul, kuiz.soalan.length, "jawapan betul");
  });

  // ---------------------------------------------------------
  // HAZARD HUNT
  // ---------------------------------------------------------
  var hz = { babak: null, jumpa: [], tamat: false };

  function mulaHazard() {
    var babak = BABAK_HAZARD[Math.floor(Math.random() * BABAK_HAZARD.length)];
    hz = { babak: babak, jumpa: [], tamat: false };
    sesi.cabaran = "Hazard Hunt";
    $("#hazard-nama-babak").textContent = "🔍 " + babak.nama;
    $("#hazard-img").src = babak.gambar;
    $("#hazard-penanda").innerHTML = "";
    $("#hazard-arahan").innerHTML = "Ketik pada setiap <b>BAHAYA</b> yang anda nampak! (" + babak.bahaya.length + " bahaya)";
    $("#hazard-toast").innerHTML = "<span>Cari dan ketik bahaya dalam gambar. Ketik tepat pada objek berbahaya.</span>";
    $("#btn-hazard-tamat").disabled = false;
    kiraHazard();
    ke("s-hazard");
    var had = Number(tetapan.masaHazard) || 90;
    var mula = Date.now();
    var pem = $(".pemasa", $("#s-hazard"));
    pem.classList.remove("kritikal");
    $("#hazard-masa").textContent = had;
    var t = setInterval(function () {
      var baki = had - (Date.now() - mula) / 1000;
      $("#hazard-bar").style.transform = "scaleX(" + Math.max(0, baki / had) + ")";
      var s = Math.ceil(Math.max(0, baki));
      if (String(s) !== $("#hazard-masa").textContent) {
        $("#hazard-masa").textContent = s;
        if (s <= 10 && s > 0) { pem.classList.add("kritikal"); bunyi.amaran(); }
      }
      if (baki <= 0) { clearInterval(t); tamatHazard("⏰ Masa tamat!"); }
    }, 100);
    pemasaAktif.push(t);
  }

  function kiraHazard() { $("#hazard-kiraan").textContent = hz.jumpa.length + "/" + hz.babak.bahaya.length; }

  function letakPenanda(b, no, kelas) {
    var el = document.createElement("div");
    el.className = "penanda" + (kelas ? " " + kelas : "");
    var d = b.r * 2;
    el.style.left = b.x + "%"; el.style.top = b.y + "%";
    el.style.width = d + "%";
    el.style.height = (d * hzNisbah()) + "%";
    el.innerHTML = "<span>" + (kelas ? "!" : no) + "</span>";
    $("#hazard-penanda").appendChild(el);
  }
  function hzNisbah() { var img = $("#hazard-img"); return img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0.75; }

  $("#hazard-gambar").addEventListener("pointerdown", function (e) {
    if (hz.tamat) return;
    var kotak = this.getBoundingClientRect();
    var px = (e.clientX - kotak.left) / kotak.width * 100;   // % lebar
    var py = (e.clientY - kotak.top) / kotak.height * 100;   // % tinggi
    var nisbahTinggi = kotak.height / kotak.width;           // tukar % tinggi → unit % lebar
    var terbaik = -1, jarakTerbaik = 1e9;
    hz.babak.bahaya.forEach(function (b, i) {
      if (hz.jumpa.indexOf(i) >= 0) return;
      var dx = px - b.x, dy = (py - b.y) * nisbahTinggi;
      var jarak = Math.sqrt(dx * dx + dy * dy);
      if (jarak <= b.r * 1.15 && jarak < jarakTerbaik) { terbaik = i; jarakTerbaik = jarak; }
    });
    if (terbaik >= 0) {
      hz.jumpa.push(terbaik);
      var b = hz.babak.bahaya[terbaik];
      letakPenanda(b, hz.jumpa.length);
      bunyi.jumpa();
      var toast = $("#hazard-toast");
      toast.classList.remove("baru"); void toast.offsetWidth; toast.classList.add("baru");
      toast.innerHTML = "<b>✅ " + esc(b.nama) + "</b><span>" + esc(b.terangan) + "</span>";
      kiraHazard();
      if (hz.jumpa.length === hz.babak.bahaya.length) {
        hentiPemasa();
        setTimeout(function () { tamatHazard("🎉 Hebat! Semua bahaya dijumpai!"); }, 900);
      }
    } else {
      var x = document.createElement("div"); x.className = "silang"; x.textContent = "✕";
      x.style.left = px + "%"; x.style.top = py + "%";
      $("#hazard-penanda").appendChild(x);
      setTimeout(function () { x.remove(); }, 800);
      bunyi.salah();
    }
  });

  function tamatHazard(teks) {
    if (hz.tamat) return;
    hz.tamat = true;
    hentiPemasa();
    $("#btn-hazard-tamat").disabled = true;
    var terlepas = [];
    hz.babak.bahaya.forEach(function (b, i) { if (hz.jumpa.indexOf(i) < 0) { letakPenanda(b, 0, "terlepas"); terlepas.push(b.nama); } });
    var toast = $("#hazard-toast");
    toast.innerHTML = "<b>" + esc(teks) + "</b><span>" + (terlepas.length ? "Bahaya terlepas (bulatan merah): " + esc(terlepas.join(", ")) : "Anda memang peka terhadap keselamatan!") + "</span>";
    var t = setTimeout(function () { tamatCabaran(hz.jumpa.length, hz.babak.bahaya.length, "bahaya dijumpai"); }, terlepas.length ? 4500 : 1800);
    pemasaAktif.push(t);
  }
  $("#btn-hazard-tamat").addEventListener("click", function () { bunyi.ketik(); tamatHazard("Cabaran tamat"); });

  // ---------------------------------------------------------
  // BOMBA CILIK: PADAM API! (kanak-kanak)
  // ---------------------------------------------------------
  var api = { tamat: true, padam: 0, salah: 0, muncul: 0 };
  var TIPS_API = [
    "Jika berlaku kebakaran, keluar segera dan hubungi 999!",
    "Jangan bermain dengan mancis atau pemetik api.",
    "Jika ada asap, merangkak rendah untuk keluar.",
    "Jika baju terbakar: berhenti, baring dan guling!",
    "Jangan bersembunyi semasa kebakaran. Keluar dan beritahu orang dewasa."
  ];
  (function binaTingkap() {
    var g = $("#api-tingkap"), h = "";
    for (var i = 0; i < 12; i++) h += '<div class="tingkap" data-i="' + i + '"><span class="isi"></span></div>';
    g.innerHTML = h;
  })();

  function kemaskiniApi() { $("#api-skor").textContent = Math.max(0, api.padam - api.salah); }

  function mulaApi() {
    api = { tamat: false, padam: 0, salah: 0, muncul: 0, mula: Date.now(), had: Math.max(15, Number(tetapan.masaApi) || 45) };
    sesi.cabaran = "Bomba Cilik";
    $$(".tingkap", $("#api-tingkap")).forEach(kosongkan);
    $("#api-tip").innerHTML = "<b>🚒 Sedia, Bomba Cilik!</b><span>Ketik 🔥 untuk memadam api. Jangan ketik 🐱 dan 👦 ya!</span>";
    kemaskiniApi();
    ke("s-api");
    var pem = $(".pemasa", $("#s-api"));
    pem.classList.remove("kritikal");
    $("#api-masa").textContent = api.had;
    $("#api-bar").style.transform = "scaleX(1)";
    var t = setInterval(function () {
      var baki = api.had - (Date.now() - api.mula) / 1000;
      $("#api-bar").style.transform = "scaleX(" + Math.max(0, baki / api.had) + ")";
      var sk = Math.ceil(Math.max(0, baki));
      if (String(sk) !== $("#api-masa").textContent) {
        $("#api-masa").textContent = sk;
        if (sk <= 5 && sk > 0) { pem.classList.add("kritikal"); bunyi.amaran(); }
      }
      if (baki <= 0) { clearInterval(t); tamatApi(); }
    }, 100);
    pemasaAktif.push(t);
    pemasaAktif.push(setTimeout(jelma, 900));
  }

  function jelma() {
    if (api.tamat) return;
    var kemajuan = Math.min(1, (Date.now() - api.mula) / 1000 / api.had);
    var kosong = $$(".tingkap", $("#api-tingkap")).filter(function (t) { return !t.classList.contains("ada"); });
    if (kosong.length) {
      var t = kosong[Math.floor(Math.random() * kosong.length)];
      var r = Math.random();
      var jenis = r < 0.75 ? "api" : r < 0.88 ? "kucing" : "budak";
      var hayat = jenis === "api" ? 1900 - 800 * kemajuan : 1500;
      var token = idBaru();
      t.className = "tingkap ada " + jenis;
      t.setAttribute("data-token", token);
      $(".isi", t).textContent = jenis === "api" ? "🔥" : jenis === "kucing" ? "🐱" : "👦";
      if (jenis === "api") api.muncul++;
      pemasaAktif.push(setTimeout(function () { if (t.getAttribute("data-token") === token) kosongkan(t); }, hayat));
    }
    pemasaAktif.push(setTimeout(jelma, 1200 - 500 * kemajuan));
  }

  function kosongkan(t) { t.className = "tingkap"; t.removeAttribute("data-token"); $(".isi", t).textContent = ""; }

  function percik(t, teks) {
    var p = document.createElement("span");
    p.className = "percik"; p.textContent = teks;
    t.appendChild(p);
    setTimeout(function () { p.remove(); }, 700);
  }

  $("#api-tingkap").addEventListener("pointerdown", function (e) {
    if (api.tamat) return;
    var t = e.target.closest(".tingkap");
    if (!t || !t.classList.contains("ada")) return;
    if (t.classList.contains("api")) {
      api.padam++;
      bunyi.jumpa();
      kosongkan(t); percik(t, "💦");
    } else {
      api.salah++;
      bunyi.salah();
      var kucing = t.classList.contains("kucing");
      kosongkan(t); percik(t, "❌");
      $("#api-tip").innerHTML = "<b>Alamak!</b><span>" + (kucing ? "Itu kucing, bukan api! Selamatkan kucing ya. 🐱" : "Itu kawan kita, bukan api! 👦") + "</span>";
    }
    kemaskiniApi();
  });

  function tamatApi() {
    if (api.tamat) return;
    api.tamat = true;
    hentiPemasa();
    $$(".tingkap", $("#api-tingkap")).forEach(kosongkan);
    var jumlah = Math.max(1, api.muncul);
    var skor = Math.min(jumlah, Math.max(0, api.padam - api.salah));
    $("#api-tip").innerHTML = "<b>⏰ Masa tamat! Kamu padam " + api.padam + " api!</b><span>💡 " + esc(kocok(TIPS_API)[0]) + "</span>";
    pemasaAktif.push(setTimeout(function () { tamatCabaran(skor, jumlah, "api dipadam"); }, 3000));
  }

  // ---------------------------------------------------------
  // KEPUTUSAN
  // ---------------------------------------------------------
  function kiraKategori(skor, jumlah) {
    var pct = jumlah ? skor / jumlah * 100 : 0;
    var api = sesi.cabaran === "Bomba Cilik";
    if (pct >= Number(api ? tetapan.emasMinApi : tetapan.emasMin)) return "emas";
    if (pct >= Number(api ? tetapan.perakMinApi : tetapan.perakMin)) return "perak";
    return "gangsa";
  }
  var LABEL_KAT = { emas: "EMAS", perak: "PERAK", gangsa: "GANGSA" };
  var MESEJ_KAT = {
    emas: "Luar biasa! Anda seorang pakar keselamatan. Anda layak memutar Roda Hadiah Kategori EMAS! 🏆",
    perak: "Bagus! Pengetahuan keselamatan anda mantap. Anda layak memutar Roda Hadiah Kategori PERAK! 🥈",
    gangsa: "Terima kasih kerana mencuba! Teruskan belajar tentang keselamatan. Anda layak memutar Roda Hadiah Kategori GANGSA! 🥉"
  };

  var MESEJ_KAT_KANAK = {
    emas: "Wah, hebatnya! Kamu memang Wira Keselamatan! Jom putar Roda Hadiah EMAS! 🏆",
    perak: "Bagus sekali! Kamu sangat bijak! Jom putar Roda Hadiah PERAK! 🥈",
    gangsa: "Syabas kerana mencuba! Jom putar Roda Hadiah GANGSA! 🥉"
  };

  function tamatCabaran(skor, jumlah, label) {
    sesi.skor = skor; sesi.jumlah = jumlah;
    sesi.kategori = kiraKategori(skor, jumlah);
    var r = {
      id: idBaru(), masa: Date.now(), nama: sesi.nama, kumpulan: sesi.kumpulan, cabaran: sesi.cabaran,
      skor: skor, jumlah: jumlah, kategori: sesi.kategori, hadiah: "(tidak diputar)", hantar: false
    };
    rekod.push(r); simpanRekod();
    sesi.rekodId = r.id;
    $("#pingat").className = "pingat " + sesi.kategori;
    $("#pingat-label").textContent = LABEL_KAT[sesi.kategori];
    var bomba = sesi.cabaran === "Bomba Cilik";
    $("#skor-nilai").textContent = bomba ? skor + " 🔥" : skor + "/" + jumlah;
    $("#skor-label").textContent = bomba ? "api dipadam (daripada " + jumlah + " api)" : label;
    $("#keputusan-mesej").textContent = (sesi.kumpulan === "kanak" ? MESEJ_KAT_KANAK : MESEJ_KAT)[sesi.kategori];
    ke("s-keputusan");
    if (sesi.kategori !== "gangsa") { bunyi.menang(); konfeti(1500); } else bunyi.betul();
  }

  $("#btn-ke-roda").addEventListener("click", function () { bunyi.ketik(); sediaRoda(); });

  // ---------------------------------------------------------
  // RODA HADIAH
  // ---------------------------------------------------------
  var WARNA_SEGMEN = ["#ff3b4e", "#ffcc00", "#1fb6ff", "#ff7a1a", "#7c5cff", "#22c55e", "#ff4d9d", "#2ec4b6"];
  var TERTIB = { emas: ["emas", "perak", "gangsa"], perak: ["perak", "gangsa", "emas"], gangsa: ["gangsa", "perak", "emas"] };
  var cacheImej = {};
  var roda = { segmen: [], sudut: 0, kategoriSebenar: null };

  function imej(src) {
    if (cacheImej[src]) return cacheImej[src];
    cacheImej[src] = new Promise(function (ok) {
      var im = new Image();
      im.onload = function () { ok(im); }; im.onerror = function () { ok(null); };
      im.src = src;
    });
    return cacheImej[src];
  }

  function hadiahTersedia(kat) {
    return hadiah.filter(function (h) { return h.kategori === kat && Number(h.stok) > 0; });
  }

  function sediaRoda() {
    var urutan = TERTIB[sesi.kategori] || TERTIB.gangsa;
    var kat = null, senarai = [];
    for (var i = 0; i < urutan.length; i++) { senarai = hadiahTersedia(urutan[i]); if (senarai.length) { kat = urutan[i]; break; } }
    roda.kategoriSebenar = kat;
    roda.senarai = senarai;
    if (!kat) {
      // Semua hadiah habis
      kemaskiniRekodHadiah("Tiada (stok habis)");
      paparHadiah(null);
      return;
    }
    // Segmen: papar SEMUA hadiah (yang masih ada stok) pada roda. Dewasa & kanak-kanak berkongsi stok.
    // Hadiah yang dimenangi tetap dipilih daripada kategori markah peserta.
    var seg = hadiah.filter(function (h) { return Number(h.stok) > 0; });
    if (!tetapan.rodaSemua) seg = senarai.slice();
    var asas = seg.slice();
    while (seg.length < 6) seg = seg.concat(asas);
    if (seg.length > 16) seg = seg.slice(0, 16);
    roda.segmen = seg;
    $("#roda-kategori").textContent = (sesi.kumpulan === "kanak" ? "Hadiah Cilik" : "Roda Hadiah") + " · Kategori " + LABEL_KAT[kat].charAt(0) + LABEL_KAT[kat].slice(1).toLowerCase();
    $("#btn-putar").disabled = false;
    $("#btn-putar").textContent = "PUTAR!";
    roda.sudut = 0;
    $("#roda").style.transform = "rotate(0deg)";
    ke("s-roda");
    lukisRoda();
  }

  function lukisRoda() {
    var cv = $("#roda"), ctx = cv.getContext("2d");
    var saiz = Math.round(Math.min(1000, cv.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2))) || 800;
    cv.width = saiz; cv.height = saiz;
    var R = saiz / 2, n = roda.segmen.length, sudutSeg = Math.PI * 2 / n;
    ctx.clearRect(0, 0, saiz, saiz);
    // Roda hanya papar NOMBOR hadiah; gambar hanya pada paparan hadiah selepas putaran.
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      ctx.clearRect(0, 0, saiz, saiz);
      for (var i = 0; i < n; i++) {
        var a0 = -Math.PI / 2 + i * sudutSeg, a1 = a0 + sudutSeg, tengah = a0 + sudutSeg / 2;
        ctx.beginPath(); ctx.moveTo(R, R); ctx.arc(R, R, R, a0, a1); ctx.closePath();
        ctx.fillStyle = WARNA_SEGMEN[i % WARNA_SEGMEN.length];
        if (n % WARNA_SEGMEN.length === 1 && i === n - 1) ctx.fillStyle = WARNA_SEGMEN[2];
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = saiz * 0.006; ctx.stroke();
        ctx.save();
        ctx.translate(R, R); ctx.rotate(tengah);
        // nama hadiah
        ctx.fillStyle = "#fff"; ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = saiz * 0.008;
        var nm = String(roda.segmen[i].no || roda.segmen[i].nama), pendek = nm.length <= 3;
        var fs = Math.round(saiz * (pendek ? Math.min(0.1, 0.9 / n) : n > 8 ? 0.032 : 0.038)), ruang = R * 0.5;
        ctx.font = "700 " + fs + "px Fredoka, Arial, sans-serif";
        while (ctx.measureText(nm).width > ruang && fs > saiz * 0.018) { fs--; ctx.font = "700 " + fs + "px Fredoka, Arial, sans-serif"; }
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        var xT = pendek ? R * 0.68 : R * 0.55;
        ctx.save(); ctx.translate(xT, 0); if (pendek) ctx.rotate(Math.PI / 2);
        ctx.strokeText(nm, 0, 0); ctx.fillText(nm, 0, 0);
        if (nm === "6" || nm === "9") { // garis bawah supaya 6 dan 9 tidak tertukar
          var gw = ctx.measureText(nm).width * 0.9, gy = fs * 0.5;
          ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(-gw / 2 - 2, gy - 2, gw + 4, fs * 0.1 + 4);
          ctx.fillStyle = "#fff"; ctx.fillRect(-gw / 2, gy, gw, fs * 0.1);
        }
        ctx.restore();
        ctx.restore();
      }
      // Titik lampu di tepi
      for (var j = 0; j < n * 2; j++) {
        var a = -Math.PI / 2 + j * sudutSeg / 2;
        ctx.beginPath(); ctx.arc(R + Math.cos(a) * R * 0.955, R + Math.sin(a) * R * 0.955, saiz * 0.011, 0, Math.PI * 2);
        ctx.fillStyle = j % 2 ? "#fff" : "#ffcc00"; ctx.fill();
      }
    });
  }

  function pilihHadiahBerwajaran(senarai) {
    var jumlah = senarai.reduce(function (s, h) { return s + Number(h.stok); }, 0);
    var r = Math.random() * jumlah;
    for (var i = 0; i < senarai.length; i++) { r -= Number(senarai[i].stok); if (r < 0) return senarai[i]; }
    return senarai[senarai.length - 1];
  }

  function easeOut(t) { return 1 - Math.pow(1 - t, 4); }

  $("#btn-putar").addEventListener("click", function () {
    if (rodaBerputar) return;
    var btn = this; btn.disabled = true; btn.textContent = "BERPUTAR...";
    rodaBerputar = true;
    var senarai = hadiahTersedia(roda.kategoriSebenar);
    var menang = pilihHadiahBerwajaran(senarai);
    if (!roda.segmen.some(function (h) { return h.id === menang.id; })) menang = senarai[0];
    var calon = [];
    roda.segmen.forEach(function (h, i) { if (h.id === menang.id) calon.push(i); });
    var idx = calon[Math.floor(Math.random() * calon.length)];
    var n = roda.segmen.length, darjahSeg = 360 / n;
    var tengahSeg = (idx + 0.5) * darjahSeg;
    var jitter = (Math.random() - 0.5) * darjahSeg * 0.6;
    var mula = roda.sudut % 360;
    var sasaran = 360 * 7 + (360 - tengahSeg) + jitter;
    var tempoh = 6000, t0 = performance.now(), segAkhir = -1;
    var cv = $("#roda");
    function langkah(now) {
      var p = Math.min(1, (now - t0) / tempoh);
      var sudut = mula + (sasaran - mula) * easeOut(p);
      cv.style.transform = "rotate(" + sudut + "deg)";
      var segKini = Math.floor(sudut / darjahSeg);
      if (segKini !== segAkhir) { segAkhir = segKini; bunyi.detik(); }
      if (p < 1) requestAnimationFrame(langkah);
      else {
        roda.sudut = sasaran;
        rodaBerputar = false;
        // Tolak stok & kemas kini rekod
        var h = hadiah.filter(function (x) { return x.id === menang.id; })[0];
        if (h) { h.stok = Math.max(0, Number(h.stok) - 1); simpanHadiah(); }
        kemaskiniRekodHadiah(namaPenuh(menang));
        setTimeout(function () { paparHadiah(menang); }, 400);
      }
    }
    requestAnimationFrame(langkah);
  });

  function namaPenuh(h) { return h.no ? "No. " + h.no + " - " + h.nama : h.nama; }

  function kemaskiniRekodHadiah(namaHadiah) {
    var r = rekod.filter(function (x) { return x.id === sesi.rekodId; })[0];
    if (r) { r.hadiah = namaHadiah; r.hantar = false; simpanRekod(); }
  }

  function paparHadiah(h) {
    var o = $("#o-hadiah");
    if (h) {
      $("#hadiah-img").src = h.gambar; $("#hadiah-img").style.display = "";
      $("#hadiah-nama").textContent = h.nama;
      $("#hadiah-no").textContent = h.no ? "Hadiah No. " + h.no : "";
      $(".tahniah", o).textContent = "TAHNIAH!";
    } else {
      $("#hadiah-img").style.display = "none";
      $("#hadiah-nama").textContent = "Maaf, hadiah telah habis";
      $(".tahniah", o).textContent = "SYABAS!";
    }
    $$(".nama-peserta").forEach(function (el) { el.textContent = sesi.nama; });
    o.classList.remove("tersembunyi");
    if (h) { bunyi.menang(); konfeti(3500); }
    setIdle();
  }

  $("#btn-cabaran-lain").addEventListener("click", function () {
    bunyi.ketik();
    $("#o-hadiah").classList.add("tersembunyi");
    ke("s-pilih");
  });
  $("#btn-selesai").addEventListener("click", function () { bunyi.ketik(); tamatSesi(); });

  // ---------------------------------------------------------
  // KONFETI (ringan)
  // ---------------------------------------------------------
  var konfetiAktif = false;
  function konfeti(tempoh) {
    var cv = $("#konfeti"), ctx = cv.getContext("2d");
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    var W = cv.width, H = cv.height, warna = ["#ffcc00", "#ff3b4e", "#22c55e", "#1fb6ff", "#7c5cff", "#ff7a1a", "#fff"];
    var zarah = [];
    for (var i = 0; i < 120; i++) {
      zarah.push({ x: Math.random() * W, y: -Math.random() * H * 0.6, vx: (Math.random() - 0.5) * 4, vy: 3 + Math.random() * 5,
        s: 8 + Math.random() * 12, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: warna[i % warna.length] });
    }
    var t0 = performance.now();
    if (konfetiAktif) return; konfetiAktif = true;
    (function lukis(now) {
      var habis = now - t0 > tempoh;
      ctx.clearRect(0, 0, W, H);
      var ada = false;
      zarah.forEach(function (z) {
        z.x += z.vx; z.y += z.vy; z.r += z.vr;
        if (z.y > H + 20) { if (!habis) { z.y = -20; z.x = Math.random() * W; } else return; }
        ada = true;
        ctx.save(); ctx.translate(z.x, z.y); ctx.rotate(z.r); ctx.fillStyle = z.c;
        ctx.fillRect(-z.s / 2, -z.s / 4, z.s, z.s / 2); ctx.restore();
      });
      if (ada) requestAnimationFrame(lukis); else { ctx.clearRect(0, 0, W, H); konfetiAktif = false; }
    })(t0);
  }

  // ---------------------------------------------------------
  // PIN ADMIN
  // ---------------------------------------------------------
  var pinMasuk = "";
  function bukaPin() {
    pinMasuk = ""; $("#pin-paparan").textContent = "";
    $("#o-pin").classList.remove("tersembunyi");
  }
  (function () {
    var pad = $("#pin-pad");
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"].forEach(function (k) {
      var b = document.createElement("button");
      b.className = "btn " + (k === "OK" ? "btn-hijau" : k === "C" ? "btn-merah" : "btn-kuning");
      b.textContent = k; b.setAttribute("data-k", k); pad.appendChild(b);
    });
    pad.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var k = b.getAttribute("data-k");
      if (k === "C") pinMasuk = "";
      else if (k === "OK") {
        if (pinMasuk === String(tetapan.pin)) { $("#o-pin").classList.add("tersembunyi"); bukaAdmin(); }
        else { bunyi.salah(); mesej("PIN salah"); pinMasuk = ""; }
      } else if (pinMasuk.length < 8) pinMasuk += k;
      $("#pin-paparan").textContent = pinMasuk.replace(/./g, "●");
    });
    $("#btn-pin-batal").addEventListener("click", function () { $("#o-pin").classList.add("tersembunyi"); });
  })();

  // ---------------------------------------------------------
  // ADMIN
  // ---------------------------------------------------------
  function bukaAdmin() { ke("s-admin"); paparTab("t-rekod"); }
  $("#btn-admin-keluar").addEventListener("click", function () { kemaskiniInfo(); tamatSesi(); });
  $$(".tab").forEach(function (t) { t.addEventListener("click", function () { paparTab(t.getAttribute("data-tab")); }); });

  function paparTab(id) {
    $$(".tab").forEach(function (t) { t.classList.toggle("aktif", t.getAttribute("data-tab") === id); });
    $$(".tab-isi").forEach(function (t) { t.classList.toggle("aktif", t.id === id); });
    ({ "t-rekod": tabRekod, "t-hadiah": tabHadiah, "t-tetapan": tabTetapan, "t-koordinat": tabKoordinat })[id]();
  }

  function fmtTarikh(ms) { var d = new Date(ms); return pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function fmtMasa(ms) { var d = new Date(ms); return pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds()); }
  function labelKat(k) { return k ? k.charAt(0).toUpperCase() + k.slice(1) : ""; }

  // ----- Tab Rekod -----
  function tabRekod() {
    var el = $("#t-rekod");
    var hariIni = fmtTarikh(Date.now());
    var kiraHari = rekod.filter(function (r) { return fmtTarikh(r.masa) === hariIni; }).length;
    var belum = rekod.filter(function (r) { return !r.hantar; }).length;
    var kat = { emas: 0, perak: 0, gangsa: 0 };
    rekod.forEach(function (r) { if (kat[r.kategori] != null) kat[r.kategori]++; });
    var baris = rekod.slice(-100).reverse().map(function (r) {
      return "<tr><td>" + fmtTarikh(r.masa) + "<br><small>" + fmtMasa(r.masa) + "</small></td><td>" + (r.kumpulan === "kanak" ? "🎈 " : "") + esc(r.nama) + "</td><td>" + esc(r.cabaran) +
        "</td><td>" + r.skor + "/" + r.jumlah + "</td><td>" + labelKat(r.kategori) + "</td><td>" + esc(r.hadiah) + "</td><td>" + (r.hantar ? "✅" : "⏳") + "</td></tr>";
    }).join("");
    el.innerHTML =
      '<div class="statistik">' +
      '<div class="stat"><b>' + rekod.length + '</b><span>Jumlah penyertaan</span></div>' +
      '<div class="stat"><b>' + kiraHari + '</b><span>Hari ini</span></div>' +
      '<div class="stat"><b>' + belum + '</b><span>Belum dihantar</span></div>' +
      '<div class="stat"><b>' + kat.emas + '</b><span>Emas</span></div>' +
      '<div class="stat"><b>' + kat.perak + '</b><span>Perak</span></div>' +
      '<div class="stat"><b>' + kat.gangsa + '</b><span>Gangsa</span></div></div>' +
      '<div class="admin-btn-baris">' +
      '<button id="a-hantar" class="btn btn-hijau">☁️ Hantar ke Google Sheets (' + belum + ')</button>' +
      '<button id="a-csv" class="btn btn-kuning">⬇️ Eksport CSV</button>' +
      '<button id="a-padam" class="btn btn-merah">🗑 Padam semua rekod</button></div>' +
      (tetapan.sheetsUrl ? "" : '<p class="kotak-info">Pautan Google Sheets belum ditetapkan. Masukkan di tab <b>Tetapan</b>.</p>') +
      "<h3>Rekod terkini (100 terakhir)</h3>" +
      '<table class="jadual"><tr><th>Tarikh</th><th>Nama</th><th>Cabaran</th><th>Markah</th><th>Kategori</th><th>Hadiah</th><th>☁️</th></tr>' + (baris || '<tr><td colspan="7">Tiada rekod lagi.</td></tr>') + "</table>";
    $("#a-csv").addEventListener("click", eksportCSV);
    $("#a-hantar").addEventListener("click", hantarSheets);
    $("#a-padam").addEventListener("click", function () {
      if (!rekod.length) return;
      if (!confirm("Padam SEMUA " + rekod.length + " rekod? Pastikan anda sudah eksport atau hantar ke Google Sheets.")) return;
      if (!confirm("Pasti? Tindakan ini tidak boleh dibatalkan.")) return;
      rekod = []; simpanRekod(); tabRekod(); mesej("Semua rekod dipadam");
    });
  }

  function barisRekod(r) {
    return [r.id, fmtTarikh(r.masa), fmtMasa(r.masa), r.nama, r.cabaran, r.skor + "/" + r.jumlah,
      Math.round(r.jumlah ? r.skor / r.jumlah * 100 : 0), labelKat(r.kategori), r.hadiah, tetapan.namaPeranti, r.kumpulan === "kanak" ? "Kanak-kanak" : "Dewasa"];
  }
  var KEPALA_REKOD = ["ID", "Tarikh", "Masa", "Nama", "Cabaran", "Markah", "Peratus", "Kategori", "Hadiah", "Peranti", "Kumpulan"];

  function eksportCSV() {
    if (!rekod.length) { mesej("Tiada rekod untuk dieksport"); return; }
    var csvSel = function (v) { v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var teks = [KEPALA_REKOD].concat(rekod.map(barisRekod)).map(function (b) { return b.map(csvSel).join(","); }).join("\r\n");
    var blob = new Blob(["\ufeff" + teks], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    var d = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = "rekod-kuiz-kkp-" + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + "-" + pad2(d.getHours()) + pad2(d.getMinutes()) + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    mesej("Fail CSV disimpan dalam folder Download");
  }

  function hantarSheets() {
    var url = (tetapan.sheetsUrl || "").trim();
    if (!url) { mesej("Sila tetapkan pautan Google Sheets di tab Tetapan"); return; }
    if (!navigator.onLine) { mesej("Tiada sambungan internet"); return; }
    var belum = rekod.filter(function (r) { return !r.hantar; });
    if (!belum.length) { mesej("Semua rekod sudah dihantar ✅"); return; }
    var btn = $("#a-hantar"); btn.disabled = true; btn.textContent = "Menghantar...";
    var kumpulan = [];
    for (var i = 0; i < belum.length; i += 200) kumpulan.push(belum.slice(i, i + 200));
    var berjaya = 0;
    (function seterusnya() {
      if (!kumpulan.length) { simpanRekod(); mesej("✅ " + berjaya + " rekod dihantar ke Google Sheets"); tabRekod(); return; }
      var k = kumpulan.shift();
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ kepala: KEPALA_REKOD, rekod: k.map(barisRekod) })
      }).then(function (res) { return res.json(); }).then(function (j) {
        if (!j || !j.ok) throw new Error((j && j.ralat) || "Respons tidak sah");
        k.forEach(function (r) { r.hantar = true; }); berjaya += k.length;
        seterusnya();
      }).catch(function (e) {
        simpanRekod();
        mesej("❌ Gagal menghantar: " + e.message);
        tabRekod();
      });
    })();
  }

  // ----- Tab Hadiah -----
  function tabHadiah() {
    var el = $("#t-hadiah");
    function barisH(h, i) {
      return '<tr data-i="' + i + '"><td>' + (h.no ? "<b>" + h.no + "</b> " : "") + '<img src="' + esc(h.gambar) + '" alt=""></td>' +
        '<td><input class="h-nama" value="' + esc(h.nama) + '"></td>' +
        '<td><select class="h-kat"><option value="emas"' + (h.kategori === "emas" ? " selected" : "") + '>Emas</option><option value="perak"' + (h.kategori === "perak" ? " selected" : "") + '>Perak</option><option value="gangsa"' + (h.kategori === "gangsa" ? " selected" : "") + ">Gangsa</option></select></td>" +
        '<td><div class="stok-kawal"><button class="h-tolak">−</button><input class="h-stok" type="number" min="0" value="' + Number(h.stok) + '"><button class="h-tambah">+</button></div></td></tr>';
    }
    function bahagian(tajuk) {
      var ringkas = ["emas", "perak", "gangsa"].map(function (k) {
        var n = hadiah.filter(function (h) { return h.kategori === k; }).reduce(function (s, h) { return s + Number(h.stok); }, 0);
        return '<div class="stat"><b>' + n + "</b><span>Baki " + labelKat(k) + "</span></div>";
      }).join("");
      var baris = hadiah.map(barisH).join("");
      var jumlah = hadiah.reduce(function (s, h) { return s + Number(h.stok); }, 0);
      ringkas = '<div class="stat"><b>' + jumlah + "</b><span>Jumlah Baki</span></div>" + ringkas;
      return "<h3>" + tajuk + '</h3><div class="statistik">' + ringkas + "</div>" +
        '<table class="jadual" style="margin-top:.8rem"><tr><th></th><th>Nama</th><th>Kategori</th><th>Stok</th></tr>' + baris + "</table>";
    }
    el.innerHTML = bahagian("🎁 Hadiah (Dewasa &amp; Kanak-kanak berkongsi stok)") +
      '<div class="admin-btn-baris"><button id="a-h-simpan" class="btn btn-hijau">💾 Simpan</button><button id="a-h-asal" class="btn btn-merah">↺ Set semula ke senarai asal</button></div>' +
      '<p class="kotak-info">Hadiah dengan stok 0 tidak akan muncul pada roda. Jika semua hadiah dalam satu kategori habis, peserta akan mendapat roda kategori lain. Untuk menambah hadiah baharu atau menukar gambar, kemas kini fail <b>js/data-hadiah.js</b>.</p>';
    $$("tr[data-i]", el).forEach(function (tr) {
      var inp = $(".h-stok", tr);
      $(".h-tolak", tr).addEventListener("click", function () { inp.value = Math.max(0, Number(inp.value) - 1); });
      $(".h-tambah", tr).addEventListener("click", function () { inp.value = Number(inp.value) + 1; });
    });
    $("#a-h-simpan").addEventListener("click", function () {
      $$("tr[data-i]", el).forEach(function (tr) {
        var h = hadiah[Number(tr.getAttribute("data-i"))];
        h.nama = $(".h-nama", tr).value.trim() || h.nama;
        h.kategori = $(".h-kat", tr).value;
        h.stok = Math.max(0, parseInt($(".h-stok", tr).value, 10) || 0);
      });
      simpanHadiah(); mesej("✅ Hadiah disimpan"); tabHadiah();
    });
    $("#a-h-asal").addEventListener("click", function () {
      if (!confirm("Set semula senarai hadiah dan stok kepada nilai asal?")) return;
      hadiah = HADIAH_ASAL.map(function (h) { return Object.assign({}, h); });
      simpanHadiah(); tabHadiah(); mesej("Senarai hadiah diset semula");
    });
  }

  // ----- Tab Tetapan -----
  function tabTetapan() {
    var el = $("#t-tetapan");
    function medan(k, label, jenis, nota) {
      return '<label class="medan"><span>' + label + '</span><input data-k="' + k + '" type="' + jenis + '" value="' + esc(tetapan[k]) + '">' + (nota ? "<small>" + nota + "</small>" : "") + "</label>";
    }
    el.innerHTML =
      "<h3>Permainan</h3>" +
      medan("bilanganSoalan", "Bilangan soalan kuiz", "number", "Bank soalan mempunyai " + BANK_SOALAN.length + " soalan") +
      medan("masaSoalan", "Masa setiap soalan (saat)", "number", "0 = tiada had masa") +
      medan("masaHazard", "Masa Hazard Hunt (saat)", "number") +
      "<h3>Kanak-kanak</h3>" +
      medan("bilanganSoalanKanak", "Bilangan soalan Kuiz Cilik", "number", "Bank soalan mempunyai " + BANK_SOALAN_KANAK.length + " soalan") +
      medan("masaSoalanKanak", "Masa setiap soalan Kuiz Cilik (saat)", "number", "0 = tiada had masa") +
      medan("masaApi", "Masa permainan Bomba Cilik (saat)", "number") +
      medan("emasMinApi", "Bomba Cilik: Emas jika api dipadam (%)", "number", "Peratus api dipadam daripada semua api yang muncul") +
      medan("perakMinApi", "Bomba Cilik: Perak jika api dipadam (%)", "number") +
      "<h3>Kategori hadiah (ikut peratus markah)</h3>" +
      medan("emasMin", "Emas: markah minimum (%)", "number", "Contoh: 100 = semua betul / semua bahaya dijumpai") +
      medan("perakMin", "Perak: markah minimum (%)", "number", "Contoh: 60 = 3/5 soalan. Di bawah nilai ini = Gangsa") +
      "<h3>Kiosk</h3>" +
      medan("idle", "Kembali ke skrin utama selepas tiada sentuhan (saat)", "number") +
      '<label class="medan"><span>Paparan roda</span><select data-k="rodaSemua"><option value="1"' + (tetapan.rodaSemua ? " selected" : "") + '>Papar semua hadiah (pemenang ikut kategori markah)</option><option value="0"' + (!tetapan.rodaSemua ? " selected" : "") + ">Papar hadiah kategori peserta sahaja</option></select></label>" +
      '<label class="medan"><span>Bunyi</span><select data-k="bunyi"><option value="1"' + (tetapan.bunyi ? " selected" : "") + '>Hidup</option><option value="0"' + (!tetapan.bunyi ? " selected" : "") + ">Senyap</option></select></label>" +
      medan("namaPeranti", "Nama peranti (untuk rekod)", "text") +
      medan("pin", "PIN Admin", "text", "Tukar daripada 1234 sebelum acara") +
      "<h3>Google Sheets</h3>" +
      medan("sheetsUrl", "Pautan Web App (Apps Script)", "url", "Bermula dengan https://script.google.com/macros/s/... Tekan lama untuk Paste, atau guna butang 📋 Tampal.") +
      '<div class="admin-btn-baris"><button id="a-t-tampal" class="btn btn-ungu">📋 Tampal pautan</button><button id="a-t-kosong" class="btn btn-merah">✖ Kosongkan</button></div>' +
      '<div class="admin-btn-baris"><button id="a-t-simpan" class="btn btn-hijau">💾 Simpan tetapan</button><button id="a-t-uji" class="btn btn-kuning">🔌 Uji sambungan</button><button id="a-t-muat" class="btn btn-ungu">⟳ Muat semula app</button></div>';
    $("#a-t-simpan").addEventListener("click", function () {
      $$("[data-k]", el).forEach(function (inp) {
        var k = inp.getAttribute("data-k"), v = inp.value;
        if (k === "bunyi") tetapan.bunyi = v === "1";
        else if (k === "rodaSemua") tetapan.rodaSemua = v === "1";
        else if (typeof TETAPAN_ASAL[k] === "number") tetapan[k] = Math.max(0, Number(v) || 0);
        else tetapan[k] = v.trim();
      });
      if (!tetapan.pin) tetapan.pin = "1234";
      tetapan.bilanganSoalan = Math.min(Math.max(1, tetapan.bilanganSoalan), BANK_SOALAN.length);
      tetapan.bilanganSoalanKanak = Math.min(Math.max(1, tetapan.bilanganSoalanKanak), BANK_SOALAN_KANAK.length);
      tetapan.masaApi = Math.max(15, tetapan.masaApi);
      simpanTetapan(); mesej("✅ Tetapan disimpan"); tabTetapan();
    });
    $("#a-t-tampal").addEventListener("click", function () {
      var inp = $('[data-k="sheetsUrl"]', el);
      if (!navigator.clipboard || !navigator.clipboard.readText) { inp.focus(); mesej("Tekan lama pada medan pautan dan pilih Paste"); return; }
      navigator.clipboard.readText().then(function (t) {
        t = (t || "").trim();
        if (!t) { mesej("Papan klip kosong. Salin pautan dahulu."); return; }
        inp.value = t;
        mesej(/^https:\/\/script\.google\.com\//.test(t) ? "✅ Pautan ditampal. Tekan Simpan tetapan." : "⚠️ Ditampal, tetapi pautan tidak bermula dengan https://script.google.com/");
      }).catch(function () { inp.focus(); mesej("Tidak dapat membaca papan klip. Tekan lama pada medan dan pilih Paste."); });
    });
    $("#a-t-kosong").addEventListener("click", function () { var inp = $('[data-k="sheetsUrl"]', el); inp.value = ""; inp.focus(); });
    $("#a-t-uji").addEventListener("click", function () {
      var url = ($('[data-k="sheetsUrl"]', el).value || "").trim();
      if (!url) { mesej("Masukkan pautan dahulu"); return; }
      fetch(url).then(function (r) { return r.json(); }).then(function (j) { mesej(j && j.ok ? "✅ Sambungan berjaya: " + (j.nama || "Google Sheets") : "❌ Respons tidak sah"); })
        .catch(function (e) { mesej("❌ Gagal: " + e.message); });
    });
    $("#a-t-muat").addEventListener("click", function () { location.reload(); });
  }

  // ----- Tab Koordinat -----
  function tabKoordinat() {
    var el = $("#t-koordinat");
    el.innerHTML = '<p class="kotak-info">Alat ini membantu menanda kedudukan bahaya pada gambar baharu. Ketik pada gambar untuk mendapat nilai <b>x</b> dan <b>y</b> (dalam %). Bulatan hijau menunjukkan kawasan bahaya yang sudah ditetapkan.</p>' +
      '<label class="medan"><span>Babak</span><select id="k-babak">' + BABAK_HAZARD.map(function (b, i) { return '<option value="' + i + '">' + esc(b.nama) + "</option>"; }).join("") + "</select></label>" +
      '<div id="k-hasil" class="kod">Ketik pada gambar…</div>' +
      '<div id="k-gambar" class="koordinat-gambar"><img alt=""><div class="lapisan"></div></div>';
    function papar() {
      var b = BABAK_HAZARD[Number($("#k-babak").value)];
      var img = $("#k-gambar img"), lap = $("#k-gambar .lapisan");
      img.onload = function () {
        var nis = img.naturalWidth / img.naturalHeight;
        lap.innerHTML = b.bahaya.map(function (h, i) {
          return '<div class="penanda" style="left:' + h.x + "%;top:" + h.y + "%;width:" + h.r * 2 + "%;height:" + h.r * 2 * nis + '%"><span>' + (i + 1) + "</span></div>";
        }).join("");
      };
      img.src = b.gambar;
    }
    $("#k-babak").addEventListener("change", papar);
    $("#k-gambar").addEventListener("click", function (e) {
      var k = this.getBoundingClientRect();
      var x = ((e.clientX - k.left) / k.width * 100).toFixed(1), y = ((e.clientY - k.top) / k.height * 100).toFixed(1);
      $("#k-hasil").textContent = "{ x: " + x + ", y: " + y + ", r: 10, nama: \"...\", terangan: \"...\" }";
      var t = $(".titik", this); if (!t) { t = document.createElement("div"); t.className = "titik"; this.appendChild(t); }
      t.style.left = x + "%"; t.style.top = y + "%";
    });
    papar();
  }

  // ---------------------------------------------------------
  // Pramuat imej & Service Worker (offline)
  // ---------------------------------------------------------
  hadiah.forEach(function (h) { imej(h.gambar); });
  BABAK_HAZARD.forEach(function (b) { imej(b.gambar); });

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  // Ubah saiz → lukis semula roda
  window.addEventListener("resize", function () { if (skrinKini === "s-roda" && !rodaBerputar) lukisRoda(); });

  // Untuk ujian
  window.__kkp = { ke: ke, sesi: function () { return sesi; }, tamatCabaran: tamatCabaran };
})();
