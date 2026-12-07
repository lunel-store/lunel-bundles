/* Add custom JS styles below */
window.LUNEL_REPO_VERSION = 'v8.4.7.9';

console.log('[Lunel] script.js loaded, version', window.LUNEL_REPO_VERSION);

(function () {
  var GUARDED_SELECTORS = ['.total-price-single', '.before-price-single'];
  var nativeQuerySelectorAll = Document.prototype.querySelectorAll;
  
  Document.prototype.querySelectorAll = function (selector) {
    if (GUARDED_SELECTORS.indexOf(selector) !== -1) {
      return [];
    }
    return nativeQuerySelectorAll.call(this, selector);
  };
})();

function createCloseButton(className, callback) {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = className;
    closeBtn.innerHTML = '<i class="sicon-cancel"></i>';
    closeBtn.setAttribute('aria-label', 'إغلاق');
    closeBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      callback(e);
    };
    return closeBtn;
  }
  
  function createButton(className, text, onclick) {
    const button = document.createElement('button');
    button.className = className;
    button.textContent = text;
    button.onclick = onclick;
    return button;
  }
  
  // Start: Discount popup (خصم 10% على أول طلب) ------------------------
  // The popup never opens by itself. The small bottom bar is the only way
  // in: tapping it opens the popup. "عطني الكود" copies the code, closes the
  // popup straight away and shows a short confirmation with the code.
  // Styles are injected below so the popup does not wait on any CSS file.
  const DISCOUNT_CODE = 'WF10';
  // The artwork (with the buttons drawn on it) is assets/images/discount-popup.webp
  // in this repo, served by jsDelivr at the same version tag as everything else.
  const POPUP_IMAGE_URL =
    'https://cdn.jsdelivr.net/gh/lunel-store/lunel-bundles@' +
    (window.LUNEL_REPO_VERSION || 'main') +
    '/assets/images/discount-popup.webp';

  let popupImagePreloaded = false;
  function preloadPopupImage() {
    if (popupImagePreloaded) return;
    popupImagePreloaded = true;
    const img = new Image();
    img.decoding = 'async';
    img.src = POPUP_IMAGE_URL;
  }

  function injectDiscountPopupStyles() {
    if (document.getElementById('lunel-dpop-css')) return;
    const style = document.createElement('style');
    style.id = 'lunel-dpop-css';
    // Hit areas are placed in % of the artwork (1122 x 1152) so they always sit
    // exactly on the buttons drawn in the image, at any screen size.
    style.textContent = [
      '.lunel-dpop-overlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);opacity:0;transition:opacity .25s ease;-webkit-tap-highlight-color:transparent}',
      '.lunel-dpop-overlay.is-open{opacity:1}',
      '.lunel-dpop-box{position:relative;width:min(92vw,400px,calc(85vh * 1122 / 1152));aspect-ratio:1122/1152;border-radius:14px;overflow:hidden;background:#050608;box-shadow:0 20px 60px rgba(0,0,0,.5);transform:scale(.95);transition:transform .25s ease;direction:ltr}',
      '.lunel-dpop-overlay.is-open .lunel-dpop-box{transform:scale(1)}',
      '.lunel-dpop-img{display:block;width:100%;height:100%;object-fit:cover;user-select:none;-webkit-user-drag:none;pointer-events:none}',
      '.lunel-dpop-hit{position:absolute;margin:0;padding:0;border:0;background:transparent;color:transparent;font-size:0;cursor:pointer;border-radius:6px;transition:background-color .15s ease,transform .1s ease;-webkit-tap-highlight-color:transparent}',
      '.lunel-dpop-hit:active{transform:scale(.97);background:rgba(0,0,0,.08)}',
      '.lunel-dpop-hit:focus-visible{outline:2px solid #fff;outline-offset:2px}',
      '.lunel-dpop-get{left:40.1%;top:78.1%;width:51.6%;height:12.5%}',
      '.lunel-dpop-no{left:8.3%;top:78.1%;width:28.6%;height:12.5%}',
      '.lunel-dpop-x{left:86.2%;top:4%;width:9.8%;height:9.6%;border-radius:50%}',
      '.lunel-dpop-x:active{background:rgba(255,255,255,.12)}',
      '.lunel-dpop-toast{position:fixed;left:50%;bottom:90px;z-index:10001;transform:translate(-50%,12px);opacity:0;transition:opacity .25s ease,transform .25s ease;background:#111;color:#fff;padding:12px 18px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.3);font-size:14px;line-height:1.5;text-align:center;direction:rtl;max-width:90vw;pointer-events:none}',
      '.lunel-dpop-toast.is-shown{opacity:1;transform:translate(-50%,0)}',
      '.lunel-dpop-toast b{font-weight:700;letter-spacing:1px}',
    ].join('\n');
    document.head.appendChild(style);
  }

  // Clipboard API first; falls back to a hidden textarea where it is missing
  // or blocked (older iOS Safari, in-app browsers).
  function copyText(text) {
    function fallback() {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (e) {
        return false;
      }
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallback()
      );
    }
    return Promise.resolve(fallback());
  }

  let toastTimer = null;
  function showCodeToast(copied) {
    let toast = document.querySelector('.lunel-dpop-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'lunel-dpop-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.innerHTML = copied
      ? 'تم نسخ كود الخصم <b>' + DISCOUNT_CODE + '</b> ✓<br>استخدمه عند إتمام الطلب'
      : 'كود الخصم: <b>' + DISCOUNT_CODE + '</b><br>استخدمه عند إتمام الطلب';
    requestAnimationFrame(() => toast.classList.add('is-shown'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function showMiniPopup() {
    // A bar that is still fading out must not block a new one, otherwise a
    // quick open-then-close would leave the page without the bar.
    document.querySelectorAll('.mini-popup[data-leaving]').forEach((el) => el.remove());
    if (document.querySelector('.mini-popup')) return;

    const mini = document.createElement('div');
    mini.className =
      'mini-popup fixed left-4 bottom-[27px] opacity-0 transition-all duration-400 ease-in-out   bg-[#000000d9] text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 cursor-pointer w-fit max-w-[90%] !z-20';
    mini.style.transition = 'all 0.4s ease';
    mini.style.position = 'fixed';
    mini.style.left = '16px';
    mini.style.bottom = '27px';
    mini.style.display = 'inline-flex';
    mini.style.alignItems = 'center';
    mini.style.gap = '8px';
    mini.style.paddingRight = '40px';
    mini.style.zIndex = 22;
    mini.setAttribute('role', 'button');
    mini.setAttribute('tabindex', '0');

    const label = document.createElement('span');
    label.textContent = 'احصل على خصم 10% على أول طلب';

    const closeMini = createCloseButton('mini-close', () => hideMiniPopup(mini));
    closeMini.style.position = 'absolute';
    closeMini.style.right = '10px';
    closeMini.style.top = '50%';
    closeMini.style.transform = 'translateY(-45%)';
    closeMini.style.color = '#75757a';
    closeMini.style.opacity = '0.95';
    closeMini.style.background = 'transparent';
    closeMini.style.border = 'none';
    closeMini.style.padding = '5px';
    closeMini.style.fontSize = '20px';
    closeMini.style.lineHeight = '1';
    closeMini.style.cursor = 'pointer';
    closeMini.style.pointerEvents = 'auto';

    // عند الضغط على الشريط يفتح البوب-أب
    const openFromMini = (e) => {
      if (e.target.closest('.mini-close')) return; // زر الإغلاق لا يفتح البوب-أب
      hideMiniPopup(mini);
      createPopup();
    };
    mini.addEventListener('click', openFromMini);
    mini.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFromMini(e);
      }
    });
    // Warm the artwork up as soon as the customer reaches for the bar.
    mini.addEventListener('pointerenter', preloadPopupImage, { once: true });
    mini.addEventListener('touchstart', preloadPopupImage, { once: true, passive: true });

    mini.appendChild(label);
    mini.appendChild(closeMini);
    document.body.appendChild(mini);

    requestAnimationFrame(() => {
      mini.style.opacity = '1';
      updateMiniPopupPosition();
    });
  }

  function hideMiniPopup(mini) {
    mini.setAttribute('data-leaving', '');
    mini.style.opacity = '0';
    mini.style.pointerEvents = 'none';
    setTimeout(() => {
      if (mini && mini.parentNode) mini.parentNode.removeChild(mini);
    }, 400);
  }

  function createPopup() {
    if (document.querySelector('.lunel-dpop-overlay')) return;
    injectDiscountPopupStyles();
    preloadPopupImage();

    const overlay = document.createElement('div');
    overlay.className = 'lunel-dpop-overlay';

    const box = document.createElement('div');
    box.className = 'lunel-dpop-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'احصل على خصم 10% على أول طلب');

    const img = document.createElement('img');
    img.className = 'lunel-dpop-img';
    img.src = POPUP_IMAGE_URL;
    img.alt =
      'ضمان لونيل 3x3: نرجع لك 3 أضعاف المبلغ إذا ما لاحظتِ أي نتيجة خلال 3 أسابيع. احصل على خصم 10%';
    img.width = 1122;
    img.height = 1152;
    img.decoding = 'async';

    function hitButton(className, label, onClick) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lunel-dpop-hit ' + className;
      btn.setAttribute('aria-label', label);
      btn.textContent = label;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      });
      return btn;
    }

    let closing = false;
    function close() {
      if (closing) return;
      closing = true;
      document.removeEventListener('keydown', onKeydown);
      hidePopup(overlay);
      showMiniPopup();
    }

    function onKeydown(e) {
      if (e.key === 'Escape') close();
    }

    const getCodeBtn = hitButton('lunel-dpop-get', 'عطني الكود', () => {
      // Copy inside the tap itself (required by iOS), then close right away
      // without waiting for the clipboard promise.
      const copying = copyText(DISCOUNT_CODE);
      close();
      copying.then(showCodeToast, () => showCodeToast(false));
    });
    const cancelBtn = hitButton('lunel-dpop-no', 'لا، شكرًا', close);
    const closeBtn = hitButton('lunel-dpop-x', 'إغلاق', close);

    // Ignore backdrop taps in the first moments, so a quick double tap on the
    // bar does not open and instantly close the popup.
    const openedAt = Date.now();
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay && Date.now() - openedAt > 400) close();
    });
    document.addEventListener('keydown', onKeydown);

    box.appendChild(img);
    box.appendChild(closeBtn);
    box.appendChild(cancelBtn);
    box.appendChild(getCodeBtn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      try {
        getCodeBtn.focus({ preventScroll: true });
      } catch (e) {}
    });
  }

  function hidePopup(overlay) {
    overlay.classList.remove('is-open');
    overlay.style.pointerEvents = 'none';
    setTimeout(() => {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 250);
  }

  function updateMiniPopupPosition() {
    const mini = document.querySelector('.mini-popup');
    if (!mini) return;

    const isProductPage = document.body.classList.contains('product-single');
    const stickyBar = document.querySelector('#sticky-bar');

    if (isProductPage && stickyBar) {
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 50) {
        const rect = stickyBar.getBoundingClientRect();
        const bottom = window.innerHeight - rect.top + 10;
        mini.style.bottom = `${bottom}px`;
        return;
      }
    }

    mini.style.bottom = '27px';
  }

  // The popup no longer opens on its own: only the bottom bar is shown.
  function initDiscountBar() {
    showMiniPopup();
    // Fetch the artwork in idle time so the popup opens instantly on tap.
    if ('requestIdleCallback' in window) {
      requestIdleCallback(preloadPopupImage, { timeout: 4000 });
    } else {
      setTimeout(preloadPopupImage, 2000);
    }
  }

  if (document.readyState === 'complete') {
    initDiscountBar();
  } else {
    window.addEventListener('load', initDiscountBar);
  }

  window.addEventListener('scroll', updateMiniPopupPosition, { passive: true });
  window.addEventListener('resize', updateMiniPopupPosition);
  // End: Discount popup ------------------------
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    const isRTL = html.getAttribute('dir') === 'rtl';
  
    // ===== زر الاشتراك (نص الزر) =====
    (function updateSubscribeBtn() {
      const form = document.getElementById('mc-embedded-subscribe-form');
      const btnText = form?.querySelector('.btn__text');
      if (btnText) btnText.textContent = isRTL ? 'يلا' : "Let's Go";
    })();
  
    // ===== تعديل رقم في الفوتر =====
    (function updateFooterNumber() {
      const el = document.querySelector('.store-footer .grid.grid-cols-1.md\\:grid-cols-2.gap-3.saji-anime-item a.flex.flex-col.justify-center.items-center.gap-2 strong');
      if (el) el.textContent = '0000183410';
    })();
  
    // ===== أيقونة واتساب للـ RTL =====
    (function replaceWhatsappIcon() {
      if (!isRTL) return;
      const icon = document.querySelector('.store-footer .links-icon.sicon-whatsapp2');
      if (!icon) return;
  
      icon.classList.add('hidden');
      const text = icon.parentElement?.querySelector('.links-text');
      if (text) text.textContent = 'واتساب';
      icon.insertAdjacentHTML('afterend', `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
  <path d="M13 7C13 10.3137 10.3137 13 7 13C5.7361 13 4.56345 12.6092 3.59633 11.9418L1.54545 12.4545L2.08288 10.4392C1.40046 9.46535 1 8.27945 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" fill="url(#paint0_linear_24_1144)"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 8.25545 0.3305 9.4337 0.909235 10.4525L0 14L3.65743 13.1519C4.6507 13.6927 5.78945 14 7 14ZM7 12.9231C10.2712 12.9231 12.9231 10.2712 12.9231 7C12.9231 3.72878 10.2712 1.07693 7 1.07693C3.72878 1.07693 1.07693 3.72878 1.07693 7C1.07693 8.26305 1.47225 9.43375 2.14592 10.3951L1.61539 12.3846L3.63997 11.8785C4.5947 12.5373 5.7523 12.9231 7 12.9231Z" fill="white"/>
  <path d="M5.2522 3.75019C5.0858 3.4159 4.83045 3.44549 4.57255 3.44549C4.1116 3.44549 3.39282 3.99763 3.39282 5.02523C3.39282 5.86738 3.76392 6.78928 5.0144 8.16828C6.2212 9.49918 7.8069 10.1876 9.1233 10.1642C10.4397 10.1408 10.7105 9.00798 10.7105 8.62538C10.7105 8.45583 10.6053 8.37123 10.5328 8.34823C10.0842 8.13298 9.25685 7.73183 9.0686 7.65643C8.88035 7.58108 8.78205 7.68303 8.72095 7.73848C8.55025 7.90118 8.21185 8.38063 8.09595 8.48848C7.9801 8.59633 7.80735 8.54173 7.73545 8.50098C7.4709 8.39483 6.75365 8.07578 6.18195 7.52153C5.47485 6.83613 5.43335 6.60033 5.30015 6.39038C5.1936 6.22248 5.2718 6.11943 5.3108 6.07438C5.46315 5.89863 5.6735 5.62723 5.76785 5.49238C5.86215 5.35753 5.7873 5.15273 5.74235 5.02523C5.5491 4.47673 5.38535 4.01763 5.2522 3.75019Z" fill="white"/>
  <defs>
  <linearGradient id="paint0_linear_24_1144" x1="12.25" y1="2.5" x2="1" y2="13" gradientUnits="userSpaceOnUse">
  <stop stop-color="#5BD066"/>
  <stop offset="1" stop-color="#27B43E"/>
  </linearGradient>
  </defs>
  </svg>
      `);
    })();
  
    // ===== إضافة عنوان قبل مقالات المدونة =====
    (function insertBlogPrefix() {
      const selector = '.blog_post_title, #blog_post_title';
      document.querySelectorAll(selector).forEach((target) => {
        const before = target.previousElementSibling;
        if (before && before.classList && before.classList.contains('learn-with-lonel')) return;
        const strong = document.createElement('strong');
        strong.className = 'learn-with-lonel';
        strong.textContent = isRTL ? 'تعلمي مع لونيل' : 'Learn with Lonel';
        target.parentElement.insertBefore(strong, target);
      });
    })();
  
    // ===== دالة السهم بعد السلايدر =====
    const addArrowAfterSlider = () => {
      const section = document.querySelector('section#home-slider-0');
      if (section && !document.querySelector('.arrow-container')) {
        const wrapper = document.createElement('div');
        wrapper.className = 'arrow-container';
        wrapper.innerHTML = `
          <div class="down-arrow" style="display:flex;justify-content:center;margin-top:10px;cursor:pointer;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="9" viewBox="0 0 16 9" fill="none">
              <path d="M15 1L8 8L1 1" stroke="#25252C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        `;
        section.insertAdjacentElement('afterend', wrapper);
  
        const arrow = wrapper.querySelector('.down-arrow');
        arrow.addEventListener('click', () => {
          wrapper.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };
  
    // ===== دالة لحساب عدد المشتريات الديناميكي =====
    const getDynamicPurchaseCount = (baseCount, incrementPerDay, startDate) => {
      const today = new Date();
      const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
      return baseCount + diffDays * incrementPerDay;
    };
  
    // ===== اضافة شارة الخصم + شارة عدد المشتريات (النسخة الكاملة والمضبوطة) =====
    // - للمنتجات داخل .featured_product_larg: اجمع الخصم + عداد المشتريات في نفس الحاوية (داخل .product-entry__price)
    // - لباقي المنتجات: فقط شارة الخصم داخل .product-entry__image
    const applyBadges = () => {
      // نأخذ كل .product-entry للحماية من الاختلافات (لو صفحة تستخدم بنية مختلفة)
      document.querySelectorAll('.product-entry').forEach(entry => {
        // اجلب عناصر السعر والصورة
        const priceEl = entry.querySelector('.product-entry__price');
        const imageEl = entry.querySelector('.product-entry__image');
  
        if (!priceEl || !imageEl) return;
  
        // نبحث عن sale & regular داخل الـ price
        const salePriceEl = priceEl.querySelector('.sale-price');
        const regularPriceEl = priceEl.querySelector('.regular-price');
  
        // إذا لم توجد قيم الأسعار، نحاول جلبها من data attributes أو نصوص بديلة
        if (!salePriceEl || !regularPriceEl) {
          // محاولة fallback: عناصر قد تكون بصيغة أخرى
          const sp = priceEl.querySelector('[data-sale-price]') || priceEl.querySelector('.price--sale');
          const rp = priceEl.querySelector('[data-regular-price]') || priceEl.querySelector('.price--regular');
          if (sp && rp) {
            // تعيين مؤقت للمتغيرات لكي يُعامل برمجياً
            // لكن نستعمل النص لاحقًا كما في الأسفل
          } else {
            return; // لا توجد معلومات كافية للأسعار → تجاهل
          }
        }
  
        // استخراج الأرقام بشكل آمن
        const parsePrice = (el) => {
          if (!el) return NaN;
          const txt = el.dataset?.price || el.textContent || '';
          const num = parseFloat(txt.replace(/[^\d.,\-]/g, '').replace(',', '.'));
          return Number.isFinite(num) ? num : NaN;
        };
  
        const salePrice = parsePrice(salePriceEl);
        const regularPrice = parsePrice(regularPriceEl);
  
        if (!Number.isFinite(salePrice) || !Number.isFinite(regularPrice)) return;
        if (regularPrice <= salePrice) {
          // لا يوجد خصم
          // لكن نتأكد من إزالة شارة خصم قديمة إن وُجدت لتجنب التكرار
          if (imageEl.querySelector('.discount-badge') && !entry.closest('.featured_product_larg')) {
            // نتركها — عادة لن يحدث
          }
          return;
        }
  
        const discountPercent = Math.round(((regularPrice - salePrice) / regularPrice) * 100);
  
        // ===== إنشاء شارة الخصم كعنصر قابل لإعادة الاستخدام =====
        const createDiscountBadge = () => {
          const badge = document.createElement('span');
          badge.className = 'discount-badge';
          badge.textContent = `وفّر ${discountPercent}%`;
          badge.style.cssText = `
            background: #ffff3b;
            color: #f24822;
            padding: 4px 8px;
            font-size: 13px;
            font-weight: 600;
            display:inline-block;
          `;
          return badge;
        };
  
        const isFeatured = !!entry.closest('.featured_product_larg') || !!entry.closest('.Special-offer-product');
  
        if (isFeatured) {
          // ===== داخل featured_product_larg: نجمع الشارتين داخل .price-extra في priceEl =====
          let extra = priceEl.querySelector('.price-extra');
          if (!extra) {
            extra = document.createElement('div');
            extra.className = 'price-extra';
            extra.style.cssText = `
              display:flex;
              flex-direction:row;
              gap:8px;
              text-align:center;
              justify-content:center;
              margin: 0px 0 7px;
              align-items:center;
              flex-wrap:wrap;
            `;
            priceEl.appendChild(extra);
          }
  
          // شارة الخصم — أضف إذا لم توجد
          if (!extra.querySelector('.discount-badge')) {
            extra.insertAdjacentElement('afterbegin', createDiscountBadge());
          } else {
            // حدّث النص لو تغيرت النسبة
            const existing = extra.querySelector('.discount-badge');
            if (existing && existing.textContent && existing.textContent.indexOf('%') === -1) {
              existing.textContent = `وفّر ${discountPercent}%`;
            } else if (existing) {
              existing.textContent = `وفّر ${discountPercent}%`;
            }
          }
  
          // عداد المشتريات — أضف إذا لم يوجد
          if (!extra.querySelector('.purchase-count')) {
            const baseCount = 30800;
            const incrementPerDay = 48;
            const startDate = new Date('2026-01-01');
            const currentCount = getDynamicPurchaseCount(baseCount, incrementPerDay, startDate);
  
            const purchaseCount = document.createElement('span');
            purchaseCount.className = 'purchase-count';
            purchaseCount.textContent = `تم شراءه ${currentCount.toLocaleString()} مرة`;
            purchaseCount.style.cssText = `
              display: none;
              background: #f9f9f9;
              border: 1px solid #e1ded9;
              padding: 3px 10px;
              border-radius: 8px;
              color: #2fb43e;
              font-size: 14px;
              white-space:nowrap;
            `;
            extra.appendChild(purchaseCount);
          } else {
            // لو موجود حدّث العدد (مفيد لو السكريبت يعاد تشغيله)
            const pc = extra.querySelector('.purchase-count');
            if (pc) {
              pc.style.display = 'none';
              const baseCount = 30800;
              const incrementPerDay = 48;
              const startDate = new Date('2026-01-01');
              const currentCount = getDynamicPurchaseCount(baseCount, incrementPerDay, startDate);
              pc.textContent = `تم شراءه ${currentCount.toLocaleString()} مرة`;
            }
          }
        } else {
          // ===== لباقي المنتجات: شارة الخصم فقط داخل الصورة (.product-entry__image) =====
          // نضعها في ركن الصورة، مع حماية من التكرار
          if (!imageEl.querySelector('.discount-badge')) {
            const badge = createDiscountBadge();
            // نعطيها موقع كـ absolute داخل الصورة
            imageEl.style.position = imageEl.style.position || 'relative';
            badge.style.cssText += `
              position:absolute;
              bottom: 5px;
              padding: 4px 8px;
      font-size: 10px;
      line-height: initial;
              ${isRTL ? 'right:8px;' : 'left:8px;'}
              border-radius:6px;
              z-index:20;
            `;
            imageEl.appendChild(badge);
          } else {
            // لو موجود حدّث النص فقط
            const existing = imageEl.querySelector('.discount-badge');
            if (existing) existing.textContent = `وفّر ${discountPercent}%`;
          }
        }
      });
    };
  
    // ===== إضافة صورة الفوتر (مثل الأول) مع fade-in =====
    const addFooterImage = () => {
      const footerContainer = document.querySelector('.footer-bottom');
      if (!footerContainer) return;
  
      // لو الصورة مضافة مسبقاً، لا نكررها
      if (footerContainer.nextElementSibling?.classList.contains('footer-img')) return;
  
      const img = document.createElement('img');
      img.src = 'https://cdn.imgchest.com/files/dc2e7d3a0b32.webp';
      img.alt = 'store footer image';
      img.className = 'footer-img';
      img.style.cssText = `display: block;margin: 20px auto 0;opacity: 0;transition: opacity 0.7s ease;max-width:100%;height:auto;`;
  
      // إدراج الصورة بعد الفوتر مباشرة
      footerContainer.insertAdjacentElement('afterend', img);
  
      // تأثير الظهور بعد التحميل
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
    };
  
    // ===== شارة الأكثر مبيعًا و"ينفد خلال أيام" =====
    // product-badges.js (window.__lunelApplyProductBadges) is the single
    // source of truth for all product ribbons/badges. This function only
    // delegates to it and never renders its own generic badges, so the two
    // systems can never race or stack on top of each other on the same card.
    const addBadgeToProducts = () => {
      if (typeof window.__lunelApplyProductBadges === 'function') {
        window.__lunelApplyProductBadges();
      }
    };
  
    // ===== مشتري موثق =====
    (function addVerifiedBuyer() {
      document.querySelectorAll('.testimonials-content').forEach((el) => {
        const text = isRTL ? 'مشتري موثق' : 'Verified Buyer';
        if (!el.querySelector('.verified-buyer')) {
          el.insertAdjacentHTML('beforeend', `<div class="verified-buyer flex items-center gap-1 mt-2 text-sm text-green-600"><i class="relative text-primary text-sm stock-icone sicon-check-circle2 after:bg-primary"></i><span>${text}</span></div>`);
        }
      });
    })();
  
    // ===== استبدال الصورة بأيقونة المستخدم =====
    const replaceAvatarWithIcon = (el) => {
      const img = el.querySelector('img');
      if (img && !el.querySelector('.sicon-user')) {
        img.remove();
        const icon = document.createElement('i');
        icon.className = 'sicon-user text-xl';
        el.appendChild(icon);
      }
    };
    document.querySelectorAll('.s-user-menu-avatar-wrap').forEach(replaceAvatarWithIcon);
  
    // ===== زر "اشتري الآن" ديناميكي =====
    const updateBuyButtons = () => {
      const text = isRTL ? 'اشتري الآن' : 'Buy Now';
      document.querySelectorAll('.s-block--influencer-videos .btn--add-to-cart button').forEach((btn) => {
        if (btn.textContent.trim() !== text) btn.textContent = text;
      });
    };

    // ===== نسخ العناوين الفرعية لبطاقات العرض الخاص =====
    const enhanceSpecialOfferCards = () => {
      const section = document.querySelector('.Special-offer-product');
      if (!section) return;

      // جمع العناوين الفرعية من البطاقات التي تحتوي عليها
      const subtitleMap = {};
      section.querySelectorAll('custom-salla-product-card').forEach(card => {
        const pid = card.getAttribute('data-product-id') || card.id;
        const sub = card.querySelector('.product-entry__subtitle');
        if (sub && pid) subtitleMap[pid] = sub.textContent.trim();
      });

      // إضافة العنوان الفرعي للبطاقات التي لا تحتوي عليه
      section.querySelectorAll('custom-salla-product-card').forEach(card => {
        const pid = card.getAttribute('data-product-id') || card.id;
        const textInfo = card.querySelector('.text-info');
        if (!textInfo || card.querySelector('.product-entry__subtitle')) return;
        if (!subtitleMap[pid]) return;

        const p = document.createElement('p');
        p.className = 'product-entry__subtitle text-xs';
        p.style.color = 'var(--product-subtitle-color)';
        p.textContent = subtitleMap[pid];
        const title = textInfo.querySelector('.product-entry__title');
        if (title) title.insertAdjacentElement('afterend', p);
      });

      // تحويل زر الأيقونة إلى زر نصي (مطابقة للبطاقة المميزة)
      const addText = isRTL ? 'إضافة' : 'Add';
      section.querySelectorAll('.product-entry--horizontal .product_addCart_mini').forEach(mini => {
        if (mini.dataset.textified) return;

        const btn = mini.querySelector('button');
        if (!btn) return;

        const textEl = btn.querySelector('.s-button-text');
        if (textEl) {
          textEl.innerHTML = addText;
        }

        mini.dataset.textified = 'true';
      });
    };

    // ===== مراقب التغييرات (MutationObserver) =====
    const observer = new MutationObserver((mutations) => {
      // استخدم debounce بسيط داخل المراقب لتقليل تكرار التنفيذ عند تغيرات كثيرة
      if (observer._pending) clearTimeout(observer._pending);
      observer._pending = setTimeout(() => {
        addArrowAfterSlider();
        applyBadges();
        addBadgeToProducts();
        addFooterImage();
        document.querySelectorAll('.s-user-menu-avatar-wrap').forEach(replaceAvatarWithIcon);
        updateBuyButtons();
        enhanceSpecialOfferCards();
        observer._pending = null;
      }, 80);
    });
  
    observer.observe(document.body, { childList: true, subtree: true });
  
    // ===== استدعاءات أولية =====
    addArrowAfterSlider();
    applyBadges();
    addBadgeToProducts();
    addFooterImage();
    updateBuyButtons();
    enhanceSpecialOfferCards();
  });
  
  
  document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll(".s-block--common_questions .tab-accordion");
    if (!sections.length) return;
  
    sections.forEach(section => {
      const button = document.createElement("a");
      button.href = "https://lunel.sa/LUNEL-faq-questions-skincare-shipping-refund/page-698550837";
      button.target = "_blank";
      button.className =
        "inline-flex items-center justify-between gap-2 border-b outline-none p-3 text-base  font-medium text-gray-900 hover:text-[var(--store-primary)] transition-all duration-300 w-full ";
      button.innerHTML = `
       <span>للمزيد من الأسئلة الشائعة</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
  <path d="M8.5 0.5H12.5M12.5 0.5V4.5M12.5 0.5L5.16667 7.83333M10.5 7.16667V11.1667C10.5 11.5203 10.3595 11.8594 10.1095 12.1095C9.85943 12.3595 9.52029 12.5 9.16667 12.5H1.83333C1.47971 12.5 1.14057 12.3595 0.890524 12.1095C0.640476 11.8594 0.5 11.5203 0.5 11.1667V3.83333C0.5 3.47971 0.640476 3.14057 0.890524 2.89052C1.14057 2.64048 1.47971 2.5 1.83333 2.5H5.83333" stroke="#5F5B64" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
       
      `;
     // ✅ إضافة الزر داخل القسم بعد الداتا (في نهاية المحتوى)
      section.insertAdjacentElement("beforeend", button);
    });
  });
  
  
  function addDiscountBadgeToProductPage() {
    // نتحقق من أننا داخل صفحة المنتج
    const productPage = document.querySelector('.product_page');
    if (!productPage) return;
  
    const beforePriceEl = productPage.querySelector('.before-price-single');
    const totalPriceEl = productPage.querySelector('.total-price-single');
  
    if (!beforePriceEl || !totalPriceEl) return;
  
    // استخراج الأرقام بشكل آمن من النص
    const parsePrice = (el) => {
      if (!el) return NaN;
      const text = el.textContent || '';
      return parseFloat(text.replace(/[^\d.,]/g, '').replace(',', '.'));
    };
  
    const beforePrice = parsePrice(beforePriceEl);
    const totalPrice = parsePrice(totalPriceEl);
  
    if (!beforePrice || !totalPrice || beforePrice <= totalPrice) return;
  
    // حساب نسبة الخصم
    const discountPercent = Math.round(((beforePrice - totalPrice) / beforePrice) * 100);
  
    // إنشاء شارة الخصم
    const badge = document.createElement('span');
    badge.className = 'discount-badge-single';
    badge.textContent = `وفّر ${discountPercent}%`;
    badge.style.cssText = `
      background: #ffff3b;
      color: #f24822;
      padding: 5px 10px;
      font-size: 14px;
      font-weight: 600;
      border-radius: 6px;
      display: inline-block;
      margin-inline-start: 8px;
      line-height: initial;
    `;
  
    // إضافتها بعد before-price-single إن لم تكن موجودة
    if (!beforePriceEl.parentElement.querySelector('.discount-badge-single')) {
      beforePriceEl.insertAdjacentElement('afterend', badge);
    }
  }
  
  // تشغيلها عند تحميل الصفحة
  document.addEventListener('DOMContentLoaded', addDiscountBadgeToProductPage);
  
  
  
  
  
  
  
  function addPurchaseCounterToProductPage() {
    const productPage = document.querySelector('.product_page');
    if (!productPage) return;
  
    const titleEl = productPage.querySelector('.product-title');
    const subtitleEl = productPage.querySelector('.product-entry__sub-title');
    if (!titleEl || !subtitleEl) return;
  
    // 🔸 أضف كلاس مميز للأب
    const parent = titleEl.parentElement;
    parent.classList.add('product-title-container-enhanced');
  
    // 🔸 الدالة التي تحسب العدد الديناميكي
    const getDynamicPurchaseCount = (baseCount, incrementPerDay, startDate) => {
      const today = new Date();
      const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
      return baseCount + diffDays * incrementPerDay;
    };
  
    // حساب العدد الحالي
    const baseCount = 30800; // البداية
    const incrementPerDay = 48; // كم يزيد يومياً
    const startDate = new Date('2026-01-01'); // تاريخ البداية
    const currentCount = getDynamicPurchaseCount(baseCount, incrementPerDay, startDate);
  
    // 🔸 إنشاء الدف الجديد الذي يحتوي على العنوان الفرعي + العداد
    const infoWrapper = document.createElement('div');
   infoWrapper.classList.add('product-subinfo', 'flex-row', 'flex', 'gap-3', 'items-center', 'justify-between','mb-2');
    
    // نقل العنوان الفرعي إلى الداخل (وليس نسخه)
    infoWrapper.appendChild(subtitleEl);
  
    // إنشاء عداد المشتريات
    const purchaseCounter = document.createElement('span');
    purchaseCounter.className = 'purchase-count';
    purchaseCounter.textContent = `تم شراءه ${currentCount.toLocaleString()} مرة`;
    purchaseCounter.style.cssText = `
      display: inline-block;
      background: #f9f9f9;
      border: 1px solid #e1ded9;
      padding: 4px 10px;
      border-radius: 8px;
      color: #2fb43e;
      font-size: 14px;
      width: fit-content;
    `;
  
    infoWrapper.appendChild(purchaseCounter);
  
    // 🔸 إدراج الدف الجديد بعد .product-title
    titleEl.insertAdjacentElement('afterend', infoWrapper);
  }
  
  // تشغيل الدالة عند تحميل الصفحة
  document.addEventListener('DOMContentLoaded', addPurchaseCounterToProductPage);
  
  
  
  
  
  
  
  
  
  
  
  
  
  function addProductDetailsHeading() {
    // نتحقق من وجود العنصر #salla-metadata
    const metadata = document.querySelector('#salla-metadata');
    if (!metadata) return;
  
    // نتحقق من اتجاه الصفحة (rtl أو ltr)
    const isLTR = document.documentElement.getAttribute('dir') === 'ltr';
  
    // إنشاء العنوان
    const heading = document.createElement('h2');
    heading.className = 'product-details-heading';
    heading.textContent = isLTR ? 'Product Details' : 'تفاصيل المنتج';
  
    // بعض التنسيقات البسيطة
    heading.style.cssText = `
      margin: 1.5rem 0;
      font-size: 1.3rem !important;
      line-height: 2.25rem !important;
      font-weight: 900 !important;
      letter-spacing: normal !important;
    `;
  
    // إدراج العنوان قبل محتوى #salla-metadata
    metadata.insertAdjacentElement('beforebegin', heading);
  }
  
  // تشغيلها بعد تحميل الصفحة
  document.addEventListener('DOMContentLoaded', addProductDetailsHeading);
  
  
  
  
  
  
  document.addEventListener("DOMContentLoaded", () => {
    try {
      const detailsWrapper = document.querySelector(".details-slider-wrapper");
      if (!detailsWrapper) return;
  
      const sallaSlider = detailsWrapper.querySelector("salla-slider");
      if (!sallaSlider) return;
  
      let attempts = 0;
      const maxAttempts = 15;
      const attemptDelay = 300;
  
      function findAndInit() {
        attempts++;
        const swiperContainer = sallaSlider.querySelector(".swiper");
        const slides = swiperContainer?.querySelectorAll?.(".swiper-slide") || [];
  
        if (!swiperContainer || !slides.length) {
          if (attempts < maxAttempts) {
            setTimeout(findAndInit, attemptDelay);
          }
          return;
        }
  
        if (swiperContainer._customScrollbarInitialized) return;
        swiperContainer._customScrollbarInitialized = true;
  
        // إزالة أي scrollbar سابق
        const prev = detailsWrapper.querySelector(".custom-slider-scrollbar");
        if (prev) prev.remove();
  
        // إنشاء الشريط
        const scrollbar = document.createElement("div");
        scrollbar.className = "custom-slider-scrollbar";
        scrollbar.style.cssText = `
          margin-top: 8px;
          height: 4px;
          background: rgba(0,0,0,0.08);
          border-radius: 4px;
          position: absolute;
          overflow: hidden;
          bottom: 0;
          z-index: 20;
          width: 100%;
        `;
  
        const thumb = document.createElement("div");
        thumb.className = "custom-slider-thumb";
        thumb.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: ${100 / slides.length}%;
          background: var(--color-primary, #d07779);
          border-radius: 4px;
          transition: left 0.3s ease, transform 0.3s ease;
        `;
  
        scrollbar.appendChild(thumb);
  
        // وضعه بعد pagination أو بعد السلايدر
        const pagination = detailsWrapper.querySelector(".swiper-pagination");
        if (pagination) {
          pagination.insertAdjacentElement("afterend", scrollbar);
        } else {
          swiperContainer.insertAdjacentElement("beforeend", scrollbar); // ✅ FIXED
        }
  
        // تحديث المؤشر ليتحرك حسب السلايد النشط
        let rafId = null;
        function scheduleUpdate() {
          if (rafId) return;
          rafId = requestAnimationFrame(() => {
            rafId = null;
            updateThumb();
          });
        }
  
        function updateThumb() {
          try {
            const slidesArr = Array.from(swiperContainer.querySelectorAll(".swiper-slide"));
            const total = slidesArr.length;
            if (!total) return;
  
            const activeIndex = slidesArr.findIndex(s => s.classList.contains("swiper-slide-active"));
            const idx = activeIndex >= 0 ? activeIndex : 0;
  
            const thumbWidth = 100 / total; // عرض كل خطوة
            const leftPercent = idx * thumbWidth;
            thumb.style.width = `${thumbWidth}%`;
            thumb.style.left = `${leftPercent}%`;
          } catch (e) {
            console.warn("updateThumb error", e);
          }
        }
  
        // مراقبة تغيّر الكلاسات داخل السلايدر
        const activeObserver = new MutationObserver(muts => {
          for (const m of muts) {
            if (m.type === "attributes" && m.attributeName === "class") {
              scheduleUpdate();
              break;
            }
          }
        });
  
        activeObserver.observe(swiperContainer, {
          subtree: true,
          attributes: true,
          attributeFilter: ["class"],
        });
  
        scheduleUpdate();
  
        // تنظيف
        swiperContainer._customScrollbarCleanup = () => {
          try {
            activeObserver.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
            const el = detailsWrapper.querySelector(".custom-slider-scrollbar");
            if (el) el.remove();
          } catch {}
        };
      }
  
      findAndInit();
    } catch (e) {
      console.error("خطأ في init custom slider scrollbar:", e);
    }
  });
  


  const observer = new MutationObserver(() => {
    const accItems = document.querySelectorAll("#metadata-name .accordion");
    const accContentItems = document.querySelectorAll("#metadata-name .accordion-content");
  
    // نتأكد أن العناصر موجودة
    if (accItems.length > 0 && accContentItems.length > 0) {
      const lastAcc = accItems[accItems.length - 1];
      const lastAccContent = accContentItems[accContentItems.length - 1];
  
      lastAcc.classList.add("active");
      lastAccContent.classList.add("active");
  
      observer.disconnect(); // إيقاف المراقبة بعد التنفيذ
    }
  });
  
  observer.observe(document.body, { childList: true, subtree: true });

// Start: LUNEL_BUNDLES -------------------
(function () {
  'use strict';

  window.OUT_OF_STOCK_PRODUCTS = [];
  window.OOS_HIDE_IN_BUNDLES = true; // hide out-of-stock bundles from the bundle cards
  window.OOS_HIDE_IN_FEATURED = false; // hide out-of-stock products from featured-prod-cards-*
  window.OOS_SHOW_ALL_BUNDLES_IF_ALL_OOS = false; // show every bundle when all on the page are out of stock

  const LUNEL_REPO_VERSION = window.LUNEL_REPO_VERSION || 'main';

  const LUNEL_JSDELIVR_LINK = `https://cdn.jsdelivr.net/gh/lunel-store/lunel-bundles@${LUNEL_REPO_VERSION}/init.js`;

  if (window.__lunelInitBootstrapExecuted) return;
  window.__lunelInitBootstrapExecuted = true;

  const script = document.createElement('script');
  script.src = LUNEL_JSDELIVR_LINK;
  script.defer = true;
  script.onload = function () {
    console.log(
      '✅ Lunel Bundles: Successfully loaded ' +
        LUNEL_JSDELIVR_LINK +
        ' from jsDelivr.',
    );
  };
  script.onerror = function () {
    console.error(
      '❌ Lunel Bundles: Failed to load ' +
        LUNEL_JSDELIVR_LINK +
        ' from jsDelivr. Check GitHub / jsDelivr URL.',
    );
  };
  document.head.appendChild(script);
})();
// End: LUNEL_BUNDLES -------------------

// 2026-06-26
// Start: move tabby and tamara under the prices ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const installmentWrap = document.querySelector(".installment-wrap");
  if (!installmentWrap) return;
  
  const target =
    document.querySelector(".saji-custom-div") ||
    document.querySelector("#more-content");

    if (target) {
      target.parentNode.insertBefore(installmentWrap, target);
    }
});






Salla.onReady(() => {
  /* ───────────────────────── Config ───────────────────────── */

  // if you want Only render on these product IDs (custom JS runs store-wide).
  const PRODUCT_IDS = [1474482346];

  // Upload the extracted images, then paste their URLs here.
  const IMG = {
    tube:          'https://cdn.files.salla.network/other/1328842359/a6ab44ec-1a74-40fc-aaf7-5a254f6e74f4-original.webp', // lunel-eye-cream-tube.jpg      313×836
    smear:         'https://cdn.files.salla.network/other/1328842359/a78d9202-488b-455e-aeb2-5cd432de008e-original.webp', // lunel-cream-smear.jpg         244×949
    textureCream:  'https://cdn.files.salla.network/other/1328842359/78ad84e4-be00-48a9-a475-a9a08acd52fe-original.webp', // lunel-texture-cream.jpg       152×152
    textureSkin:   'https://cdn.files.salla.network/other/1328842359/ebd37b73-a154-471e-9140-caad355ebf67-original.webp', // lunel-texture-absorbed.jpg    150×151
    howTo:         'https://cdn.files.salla.network/other/1328842359/d08a1db4-0eed-4d53-b098-589a54f4f765-original.webp', // lunel-how-to-use.jpg          232×338
    iconCaffeine:  'https://cdn.files.salla.network/other/1328842359/78ad84e4-be00-48a9-a475-a9a08acd52fe-original.webp', // lunel-icon-caffeine.png       72×72
    iconRetinal:   'https://cdn.files.salla.network/other/1328842359/34879f42-913c-4b28-81d1-0a015cb79822-original.webp', // lunel-icon-retinal.png        72×72
    iconTxa:       'https://cdn.files.salla.network/other/1328842359/c2764bee-69d1-48fb-a6d4-9a2c89890546-original.webp', // lunel-icon-txa.png            72×72
  };

  const DATA = {
    intro:
      'كريم العين من لونيل، تركيبة علمية لمنطقة تحت العين، مصنوع بأفضل المكونات العالمية وأحدث التقنيات الكورية ليعالج الهالات والانتفاخ لتمنح بشرتك تفتيح ونضارة خلال 3 أسابيع',
    results: {
      title: 'تركيبة فعّالة مدعومة بنتائج واقعية',
      head: ['النتيجة', 'المدة'],
      rows: [
        ['ترطيب فوري لمنطقة تحت العين', 'خلال 3 أيام'],
        ['ملمس ناعم ومتجانس', 'خلال 7 أيام'],
        ['تقليل الخطوط الدقيقة', 'خلال 10 أيام'],
        ['معالجة الانتفاخ ومظهر التعب', 'خلال أسبوعين'],
        ['تفتيح الهالات وتوحيد لون المنطقة', 'خلال 3 أسابيع'],
      ],
      note: '*استنادا إلى دراسات فعالية المكونات',
    },
    skinType: {
      title: 'نوع البشرة',
      text: 'مناسب لجميع أنواع البشرة، خصوصاً الدهنية والمختلطة والعادية',
    },
    texture: {
      title: 'القوام',
      from: { label: 'أساس كريمي خفيف', img: IMG.textureCream },
      to: { label: 'سريع الامتصاص', img: IMG.textureSkin },
      time: '30 ثانية',
    },
    // x / y = connector-dot position on the smear image (fraction of its width / height)
    actives: [
      { name: 'كافيين', desc: 'يقلل الانتفاخ والهالات حول العين', icon: IMG.iconCaffeine, x: 0.725, y: 0.189 },
      { name: 'ريتنال', desc: 'يحفز تجديد الخلايا والكولاجين ويقلل الخطوط والتجاعيد', icon: IMG.iconRetinal, x: 0.357, y: 0.476 },
      { name: 'حمض الترانيكساميك', desc: 'يفتح الهالات ويوحد لون منطقة العين', icon: IMG.iconTxa, x: 0.619, y: 0.762 },
    ],
    care: {
      title: 'لأننا نهتم ببشرتك',
      items: ['خالٍ من الزيوت', 'خالٍ من السيليكون', 'خالٍ من الكحول', 'خالٍ من العطور', 'درجة حموضة متوازنة', 'نباتي'],
    },
    useOn: { title: 'يستخدم على', text: 'تحت العين' },
    howTo: {
      title: 'طريقة الاستخدام',
      img: IMG.howTo,
      steps: [
        'ضع كمية صغيرة بحجم حبة الأرز',
        'دلكه بلطف حول منطقة العين',
        'استخدمه مساءً من 5 - 7 مرات أسبوعيًا',
        'تجنب ملامسة داخل العين مباشرة',
        'ننصح باستخدام مرطب لونيل وواقي شمس',
      ],
    },
    ingredients: {
      title: 'جميع المكونات',
      list: [
        'ماء', 'ثلاثي الغليسريدات (كابريليك/كابريك)', 'جلسرين', 'بيوتيلين جلايكول', 'ميثيل بروبانديول',
        'حمض الترانيكساميك', 'دايميثيكون', 'نياسيناميد (فيتامين B3)', 'بوليسوربات 60', '1,2-هيكسانديول',
        'سيتيريل الكحول', 'بولي ميثيل سيلسيسكيوكسان', 'ماء أوراق الشاي الأخضر', 'ثلاثي إيثيل هكسانوين',
        'سيكلوهيكساسيلوكسان', 'بولي أكريلاميد', 'كافيين', 'بانثينول (فيتامين B5)', 'حمض البالمتيك',
        'C13-14 إيزوألكان', 'دايميثيكون/فينيل دايميثيكون كروس بوليمر', 'حمض الستيريك', 'كاربومر',
        'تروميثامين', 'هيالورونات الصوديوم', 'C11-13 إيزوألكان', 'ديبروبيلين جلايكول', 'ترايديسيث-6',
        'ثنائي إيزوبروبيل سيباكات', 'ثنائي صوديوم EDTA', 'توكوفيرول (فيتامين E)', 'أدينوسين',
        'أولياميد DEA', 'ريتينال (فيتامين A)', 'سوربيث-30 تترا أوليات', 'توكوفيرسولان', 'لوريث-7',
        'ثلاثي ببتيد النحاس-1', 'إكتوين', 'أسيتات توكوفيريل', 'دايميثيل ميثوكسي كرومانول',
        'أسيتيل هيكساببتيد-8', 'بنتيلين جلايكول', '4-تيرت-بيوتيل سيكلوهكسانول', 'بيسابولول',
        'بالميتويل بنتاببتيد-4', 'بالميتويل ترا ببتيد-7', 'بالميتويل ثلاثي ببتيد-1',
      ],
    },
  };

  /* ───────────────────────── Guard ───────────────────────── */

  if (Salla.config.get('page.slug') !== 'product.single') return;
  if (PRODUCT_IDS.length && !PRODUCT_IDS.includes(Number(Salla.config.get('page.id')))) return;
  if (document.querySelector('.lnl')) return;

  /* ───────────────────────── Styles ───────────────────────── */

  const CSS = `
.lnl{--ink:#2e2a39;--muted:#5d5a66;--line:#e1ded9;--soft:#f8f8f8;--bg:#fff;
  --fs:18px;--fs-sm:16px;--fs-xs:14px;--fs-h:23px;--lh:30px;--icon:52px;--pad:28px;
  --stroke:.45px; /* faux-bold: store font ships a single weight. Set 0 if a real bold face is loaded */
  container-type:inline-size;direction:rtl;text-align:right;color:var(--ink);background:var(--bg);
  font-family:inherit;line-height:1.75;width:100%}
.lnl *,.lnl *::before,.lnl *::after{box-sizing:border-box}
.lnl :where(h3,h4,p,ol,ul,figure,table){margin:0;padding:0}
.lnl img{display:block;max-width:100%;height:auto}
.lnl-sec{padding-block:var(--pad);font-size:var(--fs)}
.lnl-sec:first-of-type{padding-top:0}
.lnl-sec:last-of-type{padding-bottom:0}
.lnl-sec+.lnl-sec{border-top:1px solid var(--line)}
.lnl-h{font-size:var(--fs-h);font-weight:700;line-height:1.4;margin-bottom:14px}
.lnl-h,.lnl-act__name{-webkit-text-stroke:var(--stroke) currentColor}
.lnl-tbl th,.lnl-tbl td+td,.lnl-how__steps li::before{-webkit-text-stroke:calc(var(--stroke) * .6) currentColor}

/* hero */
.lnl-hero{display:grid;grid-template-columns:1fr 36%;align-items:start}
.lnl-hero__body{padding-top:4px;min-width:0}
.lnl-hero__intro{margin-bottom:28px}
.lnl-hero__tube{width:100%;margin-top:10px}
.lnl-tbl{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:var(--fs-sm);line-height:1.5}
.lnl-tbl th,.lnl-tbl td{padding:14px 16px;text-align:right;vertical-align:middle;border-bottom:1px solid var(--line)}
.lnl-tbl tr:last-child td{border-bottom:0}
.lnl-tbl :is(th,td)+:is(th,td){border-right:1px solid var(--line);width:34%;white-space:nowrap}
.lnl-tbl th{background:var(--soft);font-weight:500}
.lnl-tbl td+td{font-weight:500}
.lnl-note{margin-top:10px;font-size:var(--fs-xs);color:var(--muted)}

/* texture */
.lnl-tex{display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:auto auto;column-gap:clamp(16px,5%,40px);row-gap:18px;padding-inline:8%;text-align:center}
.lnl-tex__label{font-size:var(--fs)}
.lnl-tex__img{width:clamp(84px,20cqw,150px);aspect-ratio:1;object-fit:cover;border:1px solid var(--line);border-radius:8px;justify-self:center}
.lnl-tex__mid{grid-row:2;grid-column:2;align-self:center;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:var(--fs-xs)}
.lnl-tex__arrow{position:relative;width:100%;height:1.5px;background:currentColor}
.lnl-tex__arrow::before{content:"";position:absolute;left:1px;top:50%;width:9px;height:9px;border-left:1.5px solid;border-bottom:1.5px solid;transform:translateY(-50%) rotate(45deg)}

/* actives */
.lnl-act{--sw:27.7%;position:relative}
.lnl-act__smear{width:var(--sw);margin-right:auto;margin-left:0}
.lnl-act__row{position:absolute;left:0;right:0;top:var(--y);margin-top:calc(var(--lh) / -2);display:flex;gap:14px;align-items:flex-start}
.lnl-act__line{position:absolute;top:calc(var(--lh) / 2);left:calc(var(--sw) * var(--x));right:calc(var(--icon) + 14px);height:1.5px;background:currentColor}
.lnl-act__line::before{content:"";position:absolute;left:-7px;top:-6.25px;width:14px;height:14px;border:1.5px solid;border-radius:50%;background:var(--bg)}
.lnl-act__icon{flex:none;width:var(--icon);height:var(--icon);border:1.5px solid;border-radius:50%;display:grid;place-items:center;background:var(--bg)}
.lnl-act__icon img{width:84%}
.lnl-act__body{flex:1;min-width:0;margin-left:calc(var(--sw) + 12px)}
.lnl-act__name{font-size:var(--fs);font-weight:700;line-height:var(--lh)}
.lnl-act__name span{position:relative;background:var(--bg);padding-left:12px}
.lnl-act__desc{font-size:var(--fs-sm);line-height:1.6}

/* care */
.lnl-care{display:grid;grid-template-columns:repeat(3,1fr);gap:28px 12px;padding:30px 16px;background:var(--soft);border:1px solid var(--line);border-radius:14px;list-style:none}
.lnl-care li{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;line-height:1.5}
.lnl-care svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}

/* how to */
.lnl-how{display:grid;grid-template-columns:31% 1fr;gap:28px;align-items:center}
.lnl-how__img{width:100%;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.lnl-how__steps{list-style:none;counter-reset:s;display:grid;gap:14px}
.lnl-how__steps li{counter-increment:s;display:flex;gap:10px}
.lnl-how__steps li::before{content:counter(s) ".";font-weight:700;flex:none}

/* ingredients */
.lnl-ing{line-height:2}

@container (max-width:480px){
  .lnl-sec{--fs:15px;--fs-sm:14px;--fs-xs:12.5px;--fs-h:19px;--lh:26px;--icon:42px;--pad:22px;--stroke:.35px}
  .lnl-hero{grid-template-columns:1fr 33%}
  .lnl-hero__intro{margin-bottom:20px}
  .lnl-tbl th,.lnl-tbl td{padding:10px 10px}
  .lnl-act__row{gap:10px}
  .lnl-act__line{right:calc(var(--icon) + 10px)}
  .lnl-care{gap:22px 8px;padding:24px 10px}
  .lnl-how{gap:18px}
  .lnl-how__steps{gap:10px}
}`;

  /* ───────────────────────── Markup ───────────────────────── */

  const CHECK = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="12" cy="14" r="10.5"/><path d="M7.5 13.6l3.6 3.6L22 6.2"/></svg>';
  const img = (src, alt, w, h, cls = '') =>
    `<img class="${cls}" src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
  const sec = (cls, inner) => `<section class="lnl-sec ${cls}">${inner}</section>`;
  const { results: r, texture: t, care, howTo, ingredients } = DATA;

  const html = [
    sec('lnl-hero', `
      <div class="lnl-hero__body">
        <p class="lnl-hero__intro">${DATA.intro}</p>
        <h3 class="lnl-h">${r.title}</h3>
        <table class="lnl-tbl">
          <thead><tr>${r.head.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
          <tbody>${r.rows.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <p class="lnl-note">${r.note}</p>
      </div>
      ${img(IMG.tube, 'كريم العين من لونيل', 313, 836, 'lnl-hero__tube')}`),

    sec('', `<h3 class="lnl-h">${DATA.skinType.title}</h3><p>${DATA.skinType.text}</p>`),

    sec('', `
      <h3 class="lnl-h">${t.title}</h3>
      <div class="lnl-tex">
        <span class="lnl-tex__label">${t.from.label}</span>
        <span></span>
        <span class="lnl-tex__label">${t.to.label}</span>
        ${img(t.from.img, t.from.label, 152, 152, 'lnl-tex__img')}
        <div class="lnl-tex__mid"><span>${t.time}</span><i class="lnl-tex__arrow"></i></div>
        ${img(t.to.img, t.to.label, 150, 151, 'lnl-tex__img')}
      </div>`),

    sec('lnl-act', `
      ${img(IMG.smear, 'قوام كريم العين', 244, 949, 'lnl-act__smear')}
      ${DATA.actives.map((a) => `
        <div class="lnl-act__row" style="--x:${a.x};--y:${a.y * 100}%">
          <i class="lnl-act__line"></i>
          <span class="lnl-act__icon">${img(a.icon, '', 72, 72)}</span>
          <div class="lnl-act__body">
            <h4 class="lnl-act__name"><span>${a.name}</span></h4>
            <p class="lnl-act__desc">${a.desc}</p>
          </div>
        </div>`).join('')}`),

    sec('', `
      <h3 class="lnl-h">${care.title}</h3>
      <ul class="lnl-care">${care.items.map((i) => `<li>${CHECK}<span>${i}</span></li>`).join('')}</ul>`),

    sec('', `<h3 class="lnl-h">${DATA.useOn.title}</h3><p>${DATA.useOn.text}</p>`),

    sec('', `
      <h3 class="lnl-h">${howTo.title}</h3>
      <div class="lnl-how">
        ${img(howTo.img, howTo.title, 232, 338, 'lnl-how__img')}
        <ol class="lnl-how__steps">${howTo.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      </div>`),

    sec('', `<h3 class="lnl-h">${ingredients.title}</h3><p class="lnl-ing">${ingredients.list.join('، ')}</p>`),
  ].join('');

  const dom = document.createElement('div');
  dom.className = 'lnl';
  dom.innerHTML = `<style>${CSS}</style>${html}`;

  Salla.hooks.mount('product:single.description', dom);
});


// temp fix
(function () {
  var BAD = '[object Object]';
  var m = location.pathname.match(/\/p(\d+)(?:$|[\/?#])/);
  if (!m) return;
  var productId = m[1];

  if (!document.getElementById('lunel-meta-css')) {
    var st = document.createElement('style');
    st.id = 'lunel-meta-css';
    st.textContent = [
      '#metadata-name .accordion-content-all:not([data-lunel-ok]){visibility:hidden}',
      '#metadata-name .accordion-content > span.ml-1{margin:0;display:flex;flex-wrap:wrap;gap:.5rem;padding:.25rem 1.25rem 1rem;font-size:.875rem;line-height:1.6}',
      '#metadata-name .lunel-chip{display:inline-flex;align-items:center;padding:.25rem .75rem;border-radius:999px;background:var(--store-background,#fff);border:1px solid rgba(0,0,0,.08);white-space:nowrap}',
      '#metadata-name .accordion-content > img.field-image{display:block;box-sizing:border-box;width:100%;height:auto;margin:0;padding:.25rem 1.25rem 1rem}',
      '#metadata-name .accordion-content > img.field-image + img.field-image{padding-top:0}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var fieldsByName = null;
  var attrNames = null;
  var loading = null;
  var failed = false;

  function storeId() {
    try { return (window.salla && salla.config && salla.config.get('store.id')) || ''; }
    catch (e) { return ''; }
  }

  function load() {
    if (loading) return loading;
    loading = fetch('https://api.salla.dev/store/v1/metadata/values?type=product&entities%5B%5D=' + productId, {
      headers: { 'Store-Identifier': String(storeId()) }
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        fieldsByName = {};
        attrNames = new Set();
        (j.data || []).forEach(function (ent) {
          (ent.sections || []).forEach(function (sec) {
            (sec.fields || []).forEach(function (f) {
              var name = String(f.name).trim();
              if (sec.id === 'salla_attributes') attrNames.add(name);
              else fieldsByName[name] = f;
            });
          });
        });
      })
      .catch(function () { failed = true; }); // on failure, hide nothing
    return loading;
  }

  function toList(v) {
    if (Array.isArray(v)) {
      return v.filter(function (x) { return x && x.selected !== false; })
              .map(function (x) { return typeof x === 'object' ? (x.name != null ? x.name : (x.value != null ? x.value : '')) : String(x); })
              .filter(Boolean);
    }
    if (v && typeof v === 'object') return [v.name != null ? v.name : (v.value != null ? v.value : '')].filter(Boolean);
    return v ? [String(v)] : [];
  }

  function renderChips(span, items) {
    span.textContent = '';
    items.forEach(function (t) {
      var c = document.createElement('span');
      c.className = 'lunel-chip';
      c.textContent = t;
      span.appendChild(c);
    });
    span.setAttribute('data-fixed', '1');
  }

  function itemName(item) {
    var head = item.querySelector('.accordion');
    return head ? head.textContent.trim() : '';
  }

  function apply() {
    if (!document.querySelector('#metadata-name .accordion-content-all:not([data-lunel-ok])')) return;

    load().then(function () {
      document.querySelectorAll('#metadata-name .accordion-content-all:not([data-lunel-ok])').forEach(function (item) {
        var name = itemName(item);

        if (!failed && attrNames && attrNames.has(name)) {
          item.remove();
          return;
        }

        item.querySelectorAll('.accordion-content > span.ml-1:not([data-fixed])').forEach(function (span) {
          if (span.textContent.indexOf(BAD) !== -1) {
            var f = fieldsByName && fieldsByName[name];
            if (f) renderChips(span, toList(f.value));
          } else {
            renderChips(span, [span.textContent.trim()].filter(Boolean));
          }
        });

        item.setAttribute('data-lunel-ok', '1');
      });

      var box = document.getElementById('metadata-name');
      if (box && !box.querySelector('.accordion-content-all')) box.hidden = true;
    });
  }

  function start() {
    new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
    apply();
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
