(() => {
/* ترجمة الأجزاء الجديدة */
const items = [...document.querySelectorAll('[data-en]')].map(el => ({ el, ar: el.textContent }));
function translateExtra() {
  const en = document.documentElement.lang === 'en';
  items.forEach(i => { i.el.textContent = en ? i.el.dataset.en : i.ar; });
}
new MutationObserver(translateExtra).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
translateExtra();
/* سلة الطلب: بتفتح لما العميل يدوس اطلب على أي قالب */
const dlg = document.createElement('dialog');
dlg.className = 'cart';
document.body.append(dlg);

const toNumber = text => Number(String(text)
  .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/[^\d]/g, ''));

/* معلومات كل ديزاين: بتتقري من وصفه في script.js (أو من freePhotos / passwordIncluded لو كتبتهم) */
function designInfo(text) {
  const list = (typeof templates !== 'undefined' ? templates : [])
    .filter(t => [t.ar.title, t.en.title].some(n => n && text.includes(n)))
    .sort((a, b) => b.en.title.length - a.en.title.length);
  const d = list[0] ? list[0].ar.description : '';
  const m = d.match(/(\d+)\s*صور/);
  const item = list[0] || {};
  return {
    free: item.freePhotos ?? (m ? Number(m[1]) : null),
    pass: item.passwordIncluded ?? d.includes('باسوورد')
  };
}

function openCart(title, base) {
  const en = document.documentElement.lang === 'en';
  const t = (ar, eng) => (en ? eng : ar);
  const cur = t(' ج.م', ' EGP');
  const { free, pass } = designInfo(title);
  const row = (id, label, price, on) =>
    `<label class="c-row"><span>${label}</span>${price ? `<em>${price}</em>` : ''}<input type="checkbox" id="${id}" ${on ? 'checked' : ''}></label>`;

  dlg.innerHTML = `
    <header class="c-head">
      <div><h3></h3><small>${t('السعر يبدأ من', 'Starts from')} ${base}${cur}</small></div>
      <button type="button" class="cart-close" aria-label="${t('إغلاق', 'Close')}">✕</button>
    </header>
    <div class="c-body">
      ${free === null ? '' : `<div class="c-row">
        <div><span>${t('عدد الصور', 'Photos')}</span><small>${t(`فيه ${free} مجانًا، والزيادة بـ 15 للصورة`, `${free} included, then 15 each`)}</small></div>
        <div class="stepper"><button type="button" data-step="-1">−</button><output id="cPhotos">${free}</output><button type="button" data-step="1">+</button></div>
      </div>`}
      ${row('cSong', t('أغنية', 'Song'), '', true)}
      ${row('cPass', t('باسوورد', 'Password'), pass ? t('مجاني', 'Free') : '+50')}
      ${row('cVideo', t('فيديو', 'Video'), '+40')}
      ${row('cQr', t('كود QR', 'QR code'), '+40')}
      <textarea id="cNotes" rows="2" placeholder="${t('أي ملاحظة تانية؟', 'Any notes?')}"></textarea>
    </div>
    <footer class="c-foot">
      <div class="c-total"><span>${t('الإجمالي', 'Total')}</span><strong id="cTotal"></strong></div>
      <button type="button" class="btn btn-primary" id="cSend">${t('أكّد الأوردر', 'Send order on WhatsApp')}</button>
    </footer>`;
  dlg.querySelector('h3').textContent = title;

  const $ = id => dlg.querySelector('#' + id);
  const photos = () => (free === null ? 0 : Number($('cPhotos').textContent));
  const extra = () => Math.max(0, photos() - (free || 0));
  const paid = [['cPass', pass ? 0 : 50, t('باسوورد', 'Password')], ['cVideo', 40, t('فيديو', 'Video')], ['cQr', 40, t('كود QR', 'QR code')]];
  const total = () => paid.reduce((sum, [id, p]) => sum + ($(id).checked ? p : 0), base + extra() * 15);
  const money = () => total() + cur;
  const update = () => { $('cTotal').textContent = money(); };

  dlg.oninput = update;
  dlg.onclick = e => {
    if (e.target === dlg || e.target.closest('.cart-close')) return dlg.close();
    const step = e.target.dataset.step;
    if (step) {
      $('cPhotos').textContent = Math.min(40, Math.max(0, photos() + Number(step)));
      update();
    }
    if (e.target.id === 'cSend') {
      const yes = v => (v ? t('أيوه', 'Yes') : t('لأ', 'No'));
      const lines = [title,
        free === null ? '' : `${t('الصور', 'Photos')}: ${photos()}${extra() ? ` (${t('زيادة', 'extra')}: ${extra()})` : ''}`,
        `${t('أغنية', 'Song')}: ${yes($('cSong').checked)}`,
        ...paid.filter(([id]) => $(id).checked).map(([, p, name]) => (p ? `${name} (+${p})` : name)),
        $('cNotes').value.trim() ? `${t('ملاحظات', 'Notes')}: ${$('cNotes').value.trim()}` : '',
        `${t('الإجمالي', 'Total')}: ${money()}`];
      openWhatsApp(lines.filter(Boolean).join('\n'));
    }
  };
  update();
  dlg.showModal();
}

document.addEventListener('click', e => {
  const link = e.target.closest('.card-btn-order, .pm-order');
  if (!link) return;
  const box = link.classList.contains('pm-order') ? link.closest('.pm-sheet') : link.closest('.template-card');
  const price = box && box.querySelector(link.classList.contains('pm-order') ? '.pm-price strong' : '.card-price strong');
  const base = price ? toNumber(price.textContent) : 0;
  if (!base) return; // لو القالب من غير سعر يفتح واتساب عادي
  e.preventDefault();
  e.stopPropagation();
  openCart(new URL(link.href).searchParams.get('text'), base);
}, true);
})();
