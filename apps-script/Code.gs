/**
 * Google Apps Script – terima rekod daripada kiosk Kuiz KKP.
 * Cara pasang: lihat PANDUAN.md (bahagian "Google Sheets").
 *
 * - Helaian "Rekod": satu baris bagi setiap penyertaan (dikemas kini jika ID sama).
 * - Helaian "Ringkasan": statistik automatik.
 */
var NAMA_REKOD = "Rekod";
var NAMA_RINGKASAN = "Ringkasan";

function doGet() {
  return jsonOut({ ok: true, nama: SpreadsheetApp.getActiveSpreadsheet().getName() });
}

function doPost(e) {
  var kunci = LockService.getScriptLock();
  kunci.waitLock(30000);
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(NAMA_REKOD) || ss.insertSheet(NAMA_REKOD);
    // Baris kepala sentiasa dikemas kini (lajur baharu seperti "Kumpulan" ditambah automatik)
    sh.getRange(1, 1, 1, data.kepala.length).setValues([data.kepala]).setFontWeight("bold").setBackground("#ffcc00");
    sh.setFrozenRows(1);
    // Peta ID → nombor baris
    var peta = {};
    var n = sh.getLastRow();
    if (n > 1) {
      var ids = sh.getRange(2, 1, n - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) peta[ids[i][0]] = i + 2;
    }
    var baru = [];
    data.rekod.forEach(function (r) {
      if (peta[r[0]]) sh.getRange(peta[r[0]], 1, 1, r.length).setValues([r]);
      else baru.push(r);
    });
    if (baru.length) sh.getRange(sh.getLastRow() + 1, 1, baru.length, baru[0].length).setValues(baru);
    sh.getRange("B:B").setNumberFormat("@"); // Tarikh sebagai teks dd/mm/yyyy
    binaRingkasan(ss);
    return jsonOut({ ok: true, diterima: data.rekod.length, baru: baru.length });
  } catch (err) {
    return jsonOut({ ok: false, ralat: String(err) });
  } finally {
    kunci.releaseLock();
  }
}

function binaRingkasan(ss) {
  if (ss.getSheetByName(NAMA_RINGKASAN)) return;
  var sh = ss.insertSheet(NAMA_RINGKASAN);
  var R = NAMA_REKOD;
  sh.getRange("A1:B1").setValues([["Ringkasan Penyertaan", ""]]).setFontWeight("bold").setFontSize(14);
  sh.getRange("A3:B13").setFormulas([
    ['="Jumlah penyertaan"', '=COUNTA(' + R + '!A2:A)'],
    ['="Dewasa"', '=COUNTIF(' + R + '!K2:K,"Dewasa")'],
    ['="Kanak-kanak"', '=COUNTIF(' + R + '!K2:K,"Kanak-kanak")'],
    ['="Kuiz"', '=COUNTIF(' + R + '!E2:E,"Kuiz")'],
    ['="Hazard Hunt"', '=COUNTIF(' + R + '!E2:E,"Hazard Hunt")'],
    ['="Kuiz Cilik"', '=COUNTIF(' + R + '!E2:E,"Kuiz Cilik")'],
    ['="Bomba Cilik"', '=COUNTIF(' + R + '!E2:E,"Bomba Cilik")'],
    ['="Kategori Emas"', '=COUNTIF(' + R + '!H2:H,"Emas")'],
    ['="Kategori Perak"', '=COUNTIF(' + R + '!H2:H,"Perak")'],
    ['="Kategori Gangsa"', '=COUNTIF(' + R + '!H2:H,"Gangsa")'],
    ['="Purata markah (%)"', '=IFERROR(ROUND(AVERAGE(' + R + '!G2:G),1),0)']
  ]);
  sh.getRange("D1").setValue("Hadiah dimenangi").setFontWeight("bold").setFontSize(14);
  sh.getRange("D3").setFormula('=IFERROR(QUERY(' + R + '!I2:I,"select I, count(I) where I is not null group by I order by count(I) desc label I \'Hadiah\', count(I) \'Bilangan\'",0),"Tiada data")');
  sh.getRange("G1").setValue("Penyertaan ikut tarikh").setFontWeight("bold").setFontSize(14);
  sh.getRange("G3").setFormula('=IFERROR(QUERY(' + R + '!B2:B,"select B, count(B) where B is not null group by B label B \'Tarikh\', count(B) \'Bilangan\'",0),"Tiada data")');
  sh.autoResizeColumns(1, 8);
}

function jsonOut(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
