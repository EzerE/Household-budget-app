// Home app backend: stores everything in this Google Sheet.
// 1) Change KEY below to your own long secret. 2) Deploy as a Web app.
const KEY = 'CHANGE-THIS-TO-A-LONG-SECRET';
const TABS = ['list', 'stock', 'items'];

function sheet_(name) {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(['id', 'name', 'data']); }
  return s;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  if (e.parameter.key !== KEY) return out_({ ok: false, error: 'bad key' });
  const data = {};
  TABS.forEach(n => {
    const rows = sheet_(n).getDataRange().getValues().slice(1);
    data[n] = rows.filter(r => r[0]).map(r => {
      let d = {}; try { d = JSON.parse(r[2]); } catch (x) {}
      d.id = String(r[0]); return d;
    });
  });
  return out_({ ok: true, data: data });
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.key !== KEY) return out_({ ok: false, error: 'bad key' });
    if (TABS.indexOf(b.col) < 0) return out_({ ok: false, error: 'bad collection' });
    const s = sheet_(b.col);
    const ids = s.getRange(1, 1, s.getLastRow(), 1).getValues().map(r => String(r[0]));
    const i = ids.indexOf(String(b.id));
    if (b.op === 'delete') {
      if (i > 0) s.deleteRow(i + 1);
    } else {
      let d = b.data || {};
      if (b.op === 'merge' && i > 0) {
        let old = {}; try { old = JSON.parse(s.getRange(i + 1, 3).getValue()); } catch (x) {}
        d = Object.assign(old, d);
      }
      const row = [b.id, d.name || '', JSON.stringify(d)];
      if (i > 0) s.getRange(i + 1, 1, 1, 3).setValues([row]); else s.appendRow(row);
    }
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
