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

function openCart(title, base) {
  const en = document.documentElement.lang === 'en';
  const t = (ar, eng) => (en ? eng : ar);
  const check = (id, label, price, on) =>
    `<label class="addon"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span>${label}</span>${price ? `<b><bdi>+${price}</bdi></b>` : ''}</label>`;

  dlg.innerHTML = `
    <button type="button" class="cart-close" aria-label="${t('إغلاق', 'Close')}">✕</button>
    <h3></h3>
    ${check('cPhotos', t('عايز صور زياده', 'Include photos'), 0, true)}
    <div class="addon" id="cExtraRow"><span>${t('الصورة بـ 15', 'Extra photos (15 each)')}</span>
      <div class="stepper"><button type="button" data-step="-1">−</button><output id="cExtra">0</output><button type="button" data-step="1">+</button></div></div>
    ${check('cSong', t('عايز أغنية', 'Include a song'), 0, true)}
    ${check('cPass', t('باسوورد للموقع', 'Password'), 50)}
    ${check('cVideo', t('فيديو', 'Video'), 40)}
    ${check('cQr', t('كود QR', 'QR code'), 40)}
    <textarea id="cNotes" rows="2" placeholder="${t('أي كومنت تاني؟', 'Any other changes?')}"></textarea>
    <div class="price-total"><span>${t('الإجمالي', 'Total')}</span><strong><bdi id="cTotal"></bdi></strong></div>
    <button type="button" class="btn btn-primary" id="cSend">${t('اكد الاوردر', 'Send order on WhatsApp')}</button>`;
  dlg.querySelector('h3').textContent = title;

  const $ = id => dlg.querySelector('#' + id);
  const extra = () => ($('cPhotos').checked ? Number($('cExtra').value) : 0);
  const paid = [['cPass', 50, t('باسوورد', 'Password')], ['cVideo', 40, t('فيديو', 'Video')], ['cQr', 40, t('كود QR', 'QR code')]];
  const total = () => paid.reduce((sum, [id, p]) => sum + ($(id).checked ? p : 0), base + extra() * 15);
  const money = () => total() + t(' ج.م', ' EGP');
  const update = () => {
    $('cExtraRow').hidden = !$('cPhotos').checked;
    $('cTotal').textContent = money();
  };

  dlg.oninput = update;
  dlg.onclick = e => {
    if (e.target === dlg || e.target.closest('.cart-close')) return dlg.close();
    const step = e.target.dataset.step;
    if (step) {
      $('cExtra').value = Math.min(50, Math.max(0, Number($('cExtra').value) + Number(step)));
      update();
    }
    if (e.target.id === 'cSend') {
      const yes = v => (v ? t('أيوه', 'Yes') : t('لأ', 'No'));
      const lines = [title,
        `${t('صور', 'Photos')}: ${yes($('cPhotos').checked)}`,
        extra() ? `${t('صور زيادة', 'Extra photos')}: ${extra()}` : '',
        `${t('أغنية', 'Song')}: ${yes($('cSong').checked)}`,
        ...paid.filter(([id]) => $(id).checked).map(([, p, name]) => `${name} (+${p})`),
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
