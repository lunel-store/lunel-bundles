/**
 * Lunel — 10% first-order discount bar + popup.
 * Loaded by init.js (after salla-custom.css, which styles the .mini-popup bar).
 * The popup never opens by itself: the small bottom bar is the only way in.
 * The "Get the code" button copies the code, closes the popup at once and shows a short
 * confirmation with the code. Popup styles are injected here.
 */
(function () {
  'use strict';

  if (window.__lunelDiscountPopupLoaded) return;
  window.__lunelDiscountPopupLoaded = true;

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

  const DISCOUNT_CODE = 'N10';
  const MINI_TEXT = 'احصل على خصم خاص';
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
    // Fade only: sliding the bar would let it drift under WhatsApp mid-move.
    mini.style.transition = 'opacity 0.4s ease';
    mini.style.position = 'fixed';
    // Bottom-right corner, with WhatsApp stacked above it (positionFloating).
    mini.style.left = 'auto';
    mini.style.right = '20px';
    mini.style.bottom = '24px';
    mini.style.display = 'inline-flex';
    mini.style.alignItems = 'center';
    mini.style.gap = '8px';
    mini.style.paddingRight = '40px';
    // Above WhatsApp (23), so the bar can never end up hidden behind it.
    mini.style.zIndex = 24;
    mini.setAttribute('role', 'button');
    mini.setAttribute('tabindex', '0');

    const label = document.createElement('span');
    label.textContent = MINI_TEXT;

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

    // Tapping the bar opens the popup
    const openFromMini = (e) => {
      if (e.target.closest('.mini-close')) return; // The close button does not open the popup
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
    // Place the bar and lift WhatsApp before the bar becomes visible, so the
    // two never overlap, not even for a frame.
    positionFloating();
    watchMiniSize(mini);

    requestAnimationFrame(() => {
      mini.style.opacity = '1';
      positionFloating();
    });
  }

  function hideMiniPopup(mini) {
    mini.setAttribute('data-leaving', '');
    mini.style.opacity = '0';
    positionFloating();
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
    box.setAttribute('aria-label', MINI_TEXT);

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

  // Floating elements positioner -------------------------------------
  // Owns the bottom offsets of the discount bar and of the theme's round
  // floating buttons (WhatsApp #whatsapp-up, back-to-top #progress):
  // - all sit on one bottom row, above the product sticky bar when it shows;
  // - any round button that shares horizontal space with the bar is lifted a
  //   full row above it, so the bar is never covered.
  const SAFE_BOTTOM = 24; // px gap from the viewport bottom edge
  const GAP = 12; // px gap between stacked elements / above the sticky bar

  function getVisibleStickyBarRect() {
    if (!document.body || !document.body.classList.contains('product-single')) return null;
    const bar = document.getElementById('sticky-bar');
    if (!bar) return null;
    const style = window.getComputedStyle(bar);
    const rect = bar.getBoundingClientRect();
    const isShown =
      style.opacity !== '0' &&
      style.pointerEvents !== 'none' &&
      style.visibility !== 'hidden' &&
      rect.height > 0 &&
      rect.top < window.innerHeight;
    return isShown ? rect : null;
  }

  function overlapsHorizontally(a, b) {
    return a.left < b.right + GAP && b.left < a.right + GAP;
  }

  // Offsets are applied through CSS variables read by an !important
  // stylesheet rule. The theme writes inline `bottom` / `transition` on its
  // floating buttons while scrolling; inline styles without !important lose to
  // this rule, so the theme can never push WhatsApp back over the bar.
  function injectFloatingStyles() {
    if (document.getElementById('lunel-float-css')) return;
    const style = document.createElement('style');
    style.id = 'lunel-float-css';
    style.textContent = [
      // Fade only: if the bar slid while WhatsApp jumped, they would cross.
      '.mini-popup{bottom:var(--lunel-mini-bottom,' + SAFE_BOTTOM + 'px)!important;transition:opacity .4s ease!important}',
      // The theme slides these in with a 1s transition on every property,
      // which let them drift over the bar. Only fade, never slide.
      '#whatsapp-up{bottom:var(--lunel-wa-bottom,' + SAFE_BOTTOM + 'px)!important;z-index:23!important;transition:opacity .3s ease!important}',
      '#progress{bottom:var(--lunel-up-bottom,' + SAFE_BOTTOM + 'px)!important;transition:opacity .3s ease!important}',
    ].join('\n');
    document.head.appendChild(style);
  }

  const FLOAT_VARS = { 'whatsapp-up': '--lunel-wa-bottom', progress: '--lunel-up-bottom' };

  function setVar(name, px) {
    const root = document.documentElement.style;
    const value = px + 'px';
    if (root.getPropertyValue(name) !== value) root.setProperty(name, value);
  }

  function positionFloating() {
    injectFloatingStyles();
    const barRect = getVisibleStickyBarRect();
    const base = barRect ? Math.round(window.innerHeight - barRect.top + GAP) : SAFE_BOTTOM;
    setVar('--lunel-mini-bottom', base);

    const mini = document.querySelector('.mini-popup:not([data-leaving])');
    // We own the bar, so also pin its offset inline (beats any other script).
    if (mini) mini.style.setProperty('bottom', base + 'px', 'important');
    const miniRect = mini ? mini.getBoundingClientRect() : null;

    Object.keys(FLOAT_VARS).forEach((id) => {
      const el = document.getElementById(id);
      let bottom = base;
      if (el && miniRect && miniRect.width && overlapsHorizontally(el.getBoundingClientRect(), miniRect)) {
        bottom = base + Math.round(miniRect.height || 40) + GAP;
      }
      setVar(FLOAT_VARS[id], bottom);
    });
  }

  // Re-place when the bar's size changes (font load, text wrap, rotation).
  function watchMiniSize(mini) {
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(() => {
      if (!mini.isConnected) return ro.disconnect();
      positionFloating();
    });
    ro.observe(mini);
  }

  let floatTicking = false;
  function scheduleFloating() {
    if (floatTicking) return;
    floatTicking = true;
    requestAnimationFrame(() => {
      floatTicking = false;
      positionFloating();
    });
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

  window.addEventListener('scroll', scheduleFloating, { passive: true });
  window.addEventListener('resize', scheduleFloating);
  // The theme may render or re-style its floating buttons late; re-check
  // periodically (cheap: a few rect reads).
  setInterval(positionFloating, 500);
  positionFloating();
})();
