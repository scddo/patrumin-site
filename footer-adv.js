// Run before script.js. Retain the server-rendered brochure link when a
// language selection replaces the disclosure block, including at first load.
(() => {
  const footer = document.querySelector('.site-footer .footer-disclosures');
  const original = footer?.querySelector('.footer-meta a[href*="BRCHR_VRSN_ID="]');
  if (!original) return;
  const brochure = original.cloneNode(true);
  const restore = () => {
    const row = footer.querySelector('.footer-meta');
    if (!row) return;
    const old = row.querySelector('a[href*="adviserinfo.sec.gov"], a[href*="form-adv" i]');
    if (!old) {
      row.append(' | ', brochure.cloneNode(true));
    } else if (!old.isEqualNode(brochure)) {
      old.replaceWith(brochure.cloneNode(true));
    }
  };
  new MutationObserver(restore).observe(footer, {childList: true, subtree: true});
})();
