/**
 * Saaraswath IAS/KAS Academy: website leads -> Google Sheet + instant alert email + 8 PM daily summary.
 * Paste into Extensions > Apps Script of the "Saaraswath Leads" sheet.
 * Run setup() once, then setupDailySummary() once, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Put the /exec URL in client/src/utils/constants.js (LEAD_URL).
 */
var ALERT_EMAIL = 'saaraswath.mysore@gmail.com';
var SHEET_NAME = 'Leads';
var TZ = 'Asia/Kolkata';
var HEADERS = ['Received', 'Type', 'Name', 'Phone', 'Course', 'Details', 'Form', 'Page', 'Source', 'Email', 'Mode', 'Status', 'Notes'];
var STATUSES = ['New', 'Called', 'Visited', 'Joined', 'Not interested'];

// What the website form was for (the site writes these words into the message).
function leadType_(p) {
  var m = String(p.message || '');
  if (/Applied for a seat/.test(m)) return 'Seat application';
  if (/Visit:/.test(m)) return 'Visit booking';
  if (/Wants:/.test(m)) return 'Free download';
  return 'Enquiry';
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return reply_('ok'); // honeypot: real people never fill the hidden field

  var name = clean_(p.name, 80);
  var phone = String(p.phone || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  if (!name || !/^[6-9]\d{9}$/.test(phone)) return reply_('invalid');

  var type = leadType_(p);
  var ts = Utilities.formatDate(new Date(), TZ, 'dd MMM yyyy, hh:mm a');
  var d = {
    type: type, name: name, phone: phone, course: clean_(p.course, 120), details: clean_(p.message, 1500),
    form: clean_(p.form, 40), page: clean_(p.page, 200), source: clean_(p.source, 200), email: clean_(p.email, 120), mode: clean_(p.mode, 40)
  };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  var rowNum;
  try {
    var sheet = getSheet_();
    sheet.appendRow([ts, d.type, d.name, "'" + d.phone, d.course, d.details, d.form, d.page, d.source, d.email, d.mode, 'New', '']);
    rowNum = sheet.getLastRow();
  } finally {
    lock.releaseLock();
  }

  try { notify_(d, ts, rowNum); } catch (err) { console.error(err); } // the row is saved even if mail quota runs out
  return reply_('ok');
}

function doGet() {
  return reply_('Saaraswath lead endpoint is running.');
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#173568').setFontColor('#ffffff');
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(6, 320);
    var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build();
    sheet.getRange(2, HEADERS.indexOf('Status') + 1, 5000, 1).setDataValidation(rule);
  }
  return sheet;
}

function esc_(s) {
  return String(s == null ? '' : s).replace(/^'/, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function frame_(inner) {
  return '<div style="background:#f3f6fb;padding:24px 10px">' +
    '<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e3e9f3">' +
    '<div style="background:#173568;color:#fff;padding:18px 24px;font-family:Georgia,serif;font-size:20px">Saaraswath IAS/KAS Academy' +
    '<div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px;color:#f2b62a;margin-top:4px">WEBSITE LEADS</div></div>' +
    '<div style="padding:22px 24px 26px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#142443">' + inner + '</div></div></div>';
}

function notify_(d, ts, rowNum) {
  var subject = {
    'Seat application': 'New seat application: ',
    'Visit booking': 'Visit booked: ',
    'Free download': 'Free download: ',
    'Enquiry': 'New enquiry: '
  }[d.type] + d.name + (d.course ? ' (' + d.course + ')' : '');
  var rows = [['Type', d.type], ['Name', d.name], ['Phone', d.phone], ['Course', d.course || '-'], ['Details', d.details || '-'],
    ['Email', d.email || '-'], ['Form / page', d.form + ' · ' + d.page], ['Source', d.source || '-']];
  var table = rows.map(function (r) {
    return '<tr><td style="padding:7px 12px 7px 0;color:#55688a;font-size:13px;vertical-align:top;white-space:nowrap">' + r[0] +
      '</td><td style="padding:7px 0;vertical-align:top">' + esc_(r[1]) + '</td></tr>';
  }).join('');
  var btn = function (href, label, bg) {
    return '<a href="' + href + '" style="display:inline-block;background:' + bg + ';color:#fff;text-decoration:none;padding:11px 18px;border-radius:8px;font-weight:bold;margin:0 8px 8px 0">' + label + '</a>';
  };
  var url = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  var html = frame_(
    '<p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9a6a00">' + esc_(d.type) + '</p>' +
    '<p style="margin:0 0 16px;color:#55688a;font-size:13px">' + ts + ' · row ' + rowNum + '</p>' +
    '<table style="border-collapse:collapse;width:100%">' + table + '</table>' +
    '<p style="margin:20px 0 0">' + btn('tel:+91' + d.phone, 'Call ' + d.phone, '#173568') + btn('https://wa.me/91' + d.phone, 'WhatsApp', '#1fa855') + '</p>' +
    '<p style="margin:12px 0 0;font-size:13px"><a href="' + url + '" style="color:#173568">Open the leads sheet</a></p>'
  );
  var text = rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n\nCall: tel:+91' + d.phone + '\nWhatsApp: https://wa.me/91' + d.phone + '\nSheet: ' + url;
  MailApp.sendEmail({ to: ALERT_EMAIL, subject: subject, htmlBody: html, body: text, name: 'Saaraswath website', replyTo: d.email || ALERT_EMAIL });
}

/* ---------- Daily summary email (8-9 PM IST) ---------- */

/** Emails today's leads, grouped by type. Runs from the daily trigger made by setupDailySummary(). */
function dailySummary() {
  var today = Utilities.formatDate(new Date(), TZ, 'dd MMM yyyy');
  var sh = getSheet_(), last = sh.getLastRow(), items = [];
  if (last > 1) {
    sh.getRange(2, 1, last - 1, HEADERS.length).getValues().forEach(function (r) {
      var day = r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'dd MMM yyyy') : String(r[0]).slice(0, 11);
      if (day === today) items.push(r);
    });
  }
  var counts = {};
  items.forEach(function (r) { counts[r[1]] = (counts[r[1]] || 0) + 1; });
  var countLine = Object.keys(counts).map(function (k) { return counts[k] + ' ' + k.toLowerCase(); }).join(', ') || 'no new leads';
  var rows = items.map(function (r) {
    return '<tr>' + [r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'hh:mm a') : String(r[0]).slice(13), r[1], r[2], r[3], r[4], r[11]].map(function (c) {
      return '<td style="padding:6px 8px;border-top:1px solid #e3e9f3;vertical-align:top;font-size:13px">' + esc_(c) + '</td>';
    }).join('') + '</tr>';
  }).join('');
  var head = ['Time', 'Type', 'Name', 'Phone', 'Course', 'Status'].map(function (h) { return '<td style="padding:6px 8px;font-size:12px;color:#55688a">' + h + '</td>'; }).join('');
  var html = frame_(
    '<p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9a6a00">Daily leads summary</p>' +
    '<p style="margin:0 0 14px;color:#55688a;font-size:13px">' + today + ' · ' + items.length + ' total: ' + countLine + '</p>' +
    (items.length ? '<table style="border-collapse:collapse;width:100%"><tr>' + head + '</tr>' + rows + '</table>' : '<p style="margin:0;color:#55688a">No new leads today.</p>') +
    '<p style="margin:18px 0 0;font-size:13px"><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '" style="color:#173568">Open the leads sheet</a></p>'
  );
  MailApp.sendEmail({ to: ALERT_EMAIL, subject: 'Leads today: ' + items.length + ' (' + countLine + ') · ' + today, htmlBody: html, name: 'Saaraswath website' });
}

/** Run once from the editor: schedules dailySummary every day at 8-9 PM IST. */
function setupDailySummary() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'dailySummary') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('dailySummary').timeBased().everyDays(1).atHour(20).inTimezone(TZ).create();
}

/** Run once from the editor: creates the Leads tab and asks for permissions. */
function setup() {
  getSheet_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var def = ss.getSheetByName('Sheet1');
  if (def && def.getLastRow() === 0) ss.deleteSheet(def);
  MailApp.getRemainingDailyQuota();
}

function clean_(v, max) {
  v = String(v == null ? '' : v).trim();
  if (/^[=+\-@]/.test(v)) v = "'" + v; // stop formula injection
  return v.slice(0, max);
}

function reply_(msg) {
  return ContentService.createTextOutput(msg).setMimeType(ContentService.MimeType.TEXT);
}
