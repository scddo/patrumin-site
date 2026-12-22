# Patrumin GIPS report requests

The public pages send a same-origin POST to /gips-log.php on cPanel. The PHP handler reads private settings outside the document root. The Google script validates the request, uses server time, and sends a confirmation after writing a row to the private Log tab. A repeated request ID reuses the original row.

## Installation

1. Use a firm-approved Google account to open a new, restricted Google spreadsheet. Bookmark it. Select **Extensions → Apps Script** and replace the new Code.gs starter with the complete code below. Save.
2. Choose **Deploy → New deployment → Web app**. Execute as **Me** and allow **Anyone** for this web app. Keep the spreadsheet restricted. Authorize the script and copy the web app URL ending in /exec.
3. In the script editor run **setupLog**. Return to the spreadsheet tab and paste the web app URL into the prompt. Copy the JSON in the resulting dialog.
4. Store the JSON as **patrumin-gips.json** in the cPanel account home directory directly above public_html. Keep it out of web roots, Git, and shared messages. The hosting account needs PHP 8.2+ with cURL and outgoing HTTPS to Google.
5. Upload **gips-log.php** to public_html. Visit **/gips-log.php?check=1** on the site. Confirm Ready before replacing pages or JavaScript. This checks connectivity and headings.
6. Deploy the website files to the original cPanel web root, preserving the assets and docs directories. Verify writes with two live test submissions, one for View and one for Download, and check for exactly two new rows. For script edits, use **Deploy → Manage deployments → Edit → New version → Deploy** in the same project.

## Limits

This logs website form submissions. It cannot establish PDF transfer completion, verify an email owner, or count direct PDF opens. Failed confirmations leave the form available for retry. No tracking data belongs in this repository. Restrict spreadsheet access to authorized personnel. If a private token is exposed, revoke it in Script Properties and rerun setupLog to replace the private settings.

## Google Apps Script

```javascript
// Patrumin GIPS requests. Bind this script to a private Google Sheet.
// Deploy as a web app first. Run setupLog from the editor once after deployment.
const HEADINGS = ['Received UTC', 'Full name', 'Email', 'Report', 'Action', 'PDF path',
  'Language', 'Consent version', 'Disclosure shown', 'Submitted UTC', 'Request ID'];
const REPORTS = {
  '/docs/dividends-plus-composite.pdf': 'U.S. Dividends Plus+ Equity Composite',
  '/docs/smallcap-composite.pdf': 'U.S. Smallcap Equity Composite',
  '/docs/allcap-composite.pdf': 'U.S. Allcap Equity Composite',
  '/docs/smicro-growth-composite.pdf': 'U.S. SMICROCAP Growth Composite'
};

function setupLog() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  const input = ui.prompt('Patrumin GIPS setup', 'Paste the deployed web app URL ending in /exec.', ui.ButtonSet.OK_CANCEL);
  if (input.getSelectedButton() !== ui.Button.OK) return;
  const url = input.getResponseText().trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(url)) {
    ui.alert('Use the public Web app URL from Manage deployments. It ends in /exec.');
    return;
  }
  const sheet = book.getSheetByName('Log') || book.insertSheet('Log');
  if (!sheet.getLastRow()) {
    sheet.appendRow(HEADINGS);
    sheet.setFrozenRows(1);
    sheet.getRange(1,1,1,HEADINGS.length).setBackground('#16382b').setFontColor('#ffffff').setFontWeight('bold');
    [210,180,240,290,110,260,100,150,360,210,310].forEach((width,i)=>sheet.setColumnWidth(i+1,width));
  }
  checkHeaders_(sheet);
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('TOKEN') || (Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,'');
  props.setProperties({BOOK:book.getId(),TOKEN:token});
  book.setActiveSheet(sheet);
  SpreadsheetApp.flush();
  const config = JSON.stringify({url:url,token:token},null,2);
  // Both values above use a restricted character set. Escape for HTML as well.
  const safe = config.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const box = HtmlService.createHtmlOutput(
    '<p>Copy the entire box into <b>patrumin-gips.json</b> in your cPanel home folder, one level above public_html. Keep it private.</p>'+
    '<textarea readonly onclick="this.select()" style="width:98%;height:145px">'+safe+'</textarea>'+
    '<p>Click inside the box, then press Command+C or Ctrl+C. Close this window when you have saved the file.</p>'
  ).setWidth(560).setHeight(300);
  ui.showModalDialog(box,'Private cPanel settings');
}

function checkHeaders_(sheet) {
  if (!sheet || sheet.getRange(1,1,1,HEADINGS.length).getValues()[0].join('|') !== HEADINGS.join('|')) {
    throw new Error('Use a fresh spreadsheet or restore the original Log headings.');
  }
}

function reply_(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
function plain_(s) {
  return /^[\s\uFEFF]*[=+\-@]/.test(s) ? "'" + s : s;
}
function doPost(e) {
  try {
    const raw = e.postData.contents;
    if (raw.length > 10000) return reply_({ok:false});
    const body = JSON.parse(raw);
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty('TOKEN');
    if (!secret || body.token !== secret) return reply_({ok:false});
    const sheet = SpreadsheetApp.openById(props.getProperty('BOOK')).getSheetByName('Log');
    checkHeaders_(sheet);
    if (body.check === true) return reply_({ok:true,check:true});
    const d = body.record;
    if (!d || !Object.prototype.hasOwnProperty.call(REPORTS,d.pdf) ||
        !['view','download'].includes(d.mode) || !['en','zh','es','fr','ja'].includes(d.lang) ||
        !/^[a-f0-9]{32}$/.test(d.id) || !/^\S+@\S+\.\S+$/.test(d.email) ||
        !d.name.trim() || d.name.length>160 || d.email.length>254 ||
        !d.consent.trim() || d.consent.length>1200 || isNaN(Date.parse(d.date))) return reply_({ok:false});
    const lock = LockService.getScriptLock();
    lock.waitLock(12000);
    try {
      const n = sheet.getLastRow();
      const exists = n>1 && sheet.getRange(2,11,n-1,1).createTextFinder(d.id).matchEntireCell(true).findNext();
      if (!exists) {
        const row = [new Date().toISOString(), d.name, d.email, REPORTS[d.pdf], d.mode, d.pdf,
          d.lang, 'v1', d.consent, d.date, d.id].map(plain_);
        sheet.getRange(n+1,1,1,row.length).setNumberFormat('@').setValues([row]);
        SpreadsheetApp.flush();
      }
    } finally { lock.releaseLock(); }
    return reply_({ok:true,id:d.id});
  } catch (err) {
    return reply_({ok:false});
  }
}
```
