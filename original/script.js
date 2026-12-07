/* Add custom JS styles below */
window.LUNEL_REPO_VERSION = 'v8.4.8.0';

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

// The 10% discount bar + popup now live in the bundle: assets/js/discount-popup.js
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    const isRTL = html.getAttribute('dir') === 'rtl';
  
    // ===== Subscribe button (button text) =====
    (function updateSubscribeBtn() {
      const form = document.getElementById('mc-embedded-subscribe-form');
      const btnText = form?.querySelector('.btn__text');
      if (btnText) btnText.textContent = isRTL ? 'يلا' : "Let's Go";
    })();
  
    // ===== Change number in the footer =====
    (function updateFooterNumber() {
      const el = document.querySelector('.store-footer .grid.grid-cols-1.md\\:grid-cols-2.gap-3.saji-anime-item a.flex.flex-col.justify-center.items-center.gap-2 strong');
      if (el) el.textContent = '0000183410';
    })();
  
    // ===== WhatsApp icon for RTL =====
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
  
    // ===== Add a title before the blog posts =====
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
  
    // ===== Arrow after the slider =====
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
  
    // ===== Dynamic purchase count =====
    const getDynamicPurchaseCount = (baseCount, incrementPerDay, startDate) => {
      const today = new Date();
      const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
      return baseCount + diffDays * incrementPerDay;
    };
  
    // ===== Discount badge + purchase-count badge (full, tuned version) =====
    // - Products inside .featured_product_larg: put the discount and the purchase counter in one container (inside .product-entry__price)
    // - All other products: only the discount badge, inside .product-entry__image
    const applyBadges = () => {
      // Take every .product-entry, to be safe against layout differences (a page may use another structure)
      document.querySelectorAll('.product-entry').forEach(entry => {
        // Get the price and image elements
        const priceEl = entry.querySelector('.product-entry__price');
        const imageEl = entry.querySelector('.product-entry__image');
  
        if (!priceEl || !imageEl) return;
  
        // Look for sale & regular inside the price
        const salePriceEl = priceEl.querySelector('.sale-price');
        const regularPriceEl = priceEl.querySelector('.regular-price');
  
        // If the price values are missing, try data attributes or fallback texts
        if (!salePriceEl || !regularPriceEl) {
          // Fallback attempt: elements may be in another format
          const sp = priceEl.querySelector('[data-sale-price]') || priceEl.querySelector('.price--sale');
          const rp = priceEl.querySelector('[data-regular-price]') || priceEl.querySelector('.price--regular');
          if (sp && rp) {
            // Temporary assignment so the variables can be handled in code
            // but the text is used later, as below
          } else {
            return; // Not enough price information → skip
          }
        }
  
        // Parse the numbers safely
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
          // No discount
          // but make sure an old discount badge is removed, to avoid duplicates
          if (imageEl.querySelector('.discount-badge') && !entry.closest('.featured_product_larg')) {
            // Leave it — normally does not happen
          }
          return;
        }
  
        const discountPercent = Math.round(((regularPrice - salePrice) / regularPrice) * 100);
  
        // ===== Build the discount badge as a reusable element =====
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
          // ===== Inside featured_product_larg: group both badges in .price-extra inside priceEl =====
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
  
          // Discount badge — add it if missing
          if (!extra.querySelector('.discount-badge')) {
            extra.insertAdjacentElement('afterbegin', createDiscountBadge());
          } else {
            // Update the text if the percentage changed
            const existing = extra.querySelector('.discount-badge');
            if (existing && existing.textContent && existing.textContent.indexOf('%') === -1) {
              existing.textContent = `وفّر ${discountPercent}%`;
            } else if (existing) {
              existing.textContent = `وفّر ${discountPercent}%`;
            }
          }
  
          // Purchase counter — add it if missing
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
            // If it exists, update the count (useful when the script runs again)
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
          // ===== All other products: discount badge only, inside the image (.product-entry__image) =====
          // Put it in the image corner, guarded against duplicates
          if (!imageEl.querySelector('.discount-badge')) {
            const badge = createDiscountBadge();
            // Position it absolutely inside the image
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
            // If it exists, only update the text
            const existing = imageEl.querySelector('.discount-badge');
            if (existing) existing.textContent = `وفّر ${discountPercent}%`;
          }
        }
      });
    };
  
    // ===== Add the footer image (as before) with a fade-in =====
    const addFooterImage = () => {
      const footerContainer = document.querySelector('.footer-bottom');
      if (!footerContainer) return;
  
      // If the image was already added, do not add it again
      if (footerContainer.nextElementSibling?.classList.contains('footer-img')) return;
  
      const img = document.createElement('img');
      img.src = 'https://cdn.imgchest.com/files/dc2e7d3a0b32.webp';
      img.alt = 'store footer image';
      img.className = 'footer-img';
      img.style.cssText = `display: block;margin: 20px auto 0;opacity: 0;transition: opacity 0.7s ease;max-width:100%;height:auto;`;
  
      // Insert the image right after the footer
      footerContainer.insertAdjacentElement('afterend', img);
  
      // Fade-in effect after loading
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
    };
  
    // ===== Best-seller badge and "selling out in days" =====
    // product-badges.js (window.__lunelApplyProductBadges) is the single
    // source of truth for all product ribbons/badges. This function only
    // delegates to it and never renders its own generic badges, so the two
    // systems can never race or stack on top of each other on the same card.
    const addBadgeToProducts = () => {
      if (typeof window.__lunelApplyProductBadges === 'function') {
        window.__lunelApplyProductBadges();
      }
    };
  
    // ===== Verified buyer =====
    (function addVerifiedBuyer() {
      document.querySelectorAll('.testimonials-content').forEach((el) => {
        const text = isRTL ? 'مشتري موثق' : 'Verified Buyer';
        if (!el.querySelector('.verified-buyer')) {
          el.insertAdjacentHTML('beforeend', `<div class="verified-buyer flex items-center gap-1 mt-2 text-sm text-green-600"><i class="relative text-primary text-sm stock-icone sicon-check-circle2 after:bg-primary"></i><span>${text}</span></div>`);
        }
      });
    })();
  
    // ===== Replace the image with a user icon =====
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
  
    // ===== Dynamic "Buy now" button =====
    const updateBuyButtons = () => {
      const text = isRTL ? 'اشتري الآن' : 'Buy Now';
      document.querySelectorAll('.s-block--influencer-videos .btn--add-to-cart button').forEach((btn) => {
        if (btn.textContent.trim() !== text) btn.textContent = text;
      });
    };

    // ===== Copy subtitles to the special-offer cards =====
    const enhanceSpecialOfferCards = () => {
      const section = document.querySelector('.Special-offer-product');
      if (!section) return;

      // Collect the subtitles from the cards that have one
      const subtitleMap = {};
      section.querySelectorAll('custom-salla-product-card').forEach(card => {
        const pid = card.getAttribute('data-product-id') || card.id;
        const sub = card.querySelector('.product-entry__subtitle');
        if (sub && pid) subtitleMap[pid] = sub.textContent.trim();
      });

      // Add the subtitle to the cards that lack one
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

      // Turn the icon button into a text button (to match the featured card)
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

    // ===== Change watcher (MutationObserver) =====
    const observer = new MutationObserver((mutations) => {
      // Simple debounce inside the observer, to avoid re-running on bursts of changes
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
  
    // ===== Initial calls =====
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
     // ✅ Add the button inside the section, after the data (at the end of the content)
      section.insertAdjacentElement("beforeend", button);
    });
  });
  
  
  function addDiscountBadgeToProductPage() {
    // Make sure we are on a product page
    const productPage = document.querySelector('.product_page');
    if (!productPage) return;
  
    const beforePriceEl = productPage.querySelector('.before-price-single');
    const totalPriceEl = productPage.querySelector('.total-price-single');
  
    if (!beforePriceEl || !totalPriceEl) return;
  
    // Parse the numbers safely from the text
    const parsePrice = (el) => {
      if (!el) return NaN;
      const text = el.textContent || '';
      return parseFloat(text.replace(/[^\d.,]/g, '').replace(',', '.'));
    };
  
    const beforePrice = parsePrice(beforePriceEl);
    const totalPrice = parsePrice(totalPriceEl);
  
    if (!beforePrice || !totalPrice || beforePrice <= totalPrice) return;
  
    // Compute the discount percentage
    const discountPercent = Math.round(((beforePrice - totalPrice) / beforePrice) * 100);
  
    // Create the discount badge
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
  
    // Add it after before-price-single if not already there
    if (!beforePriceEl.parentElement.querySelector('.discount-badge-single')) {
      beforePriceEl.insertAdjacentElement('afterend', badge);
    }
  }
  
  // Run it on page load
  document.addEventListener('DOMContentLoaded', addDiscountBadgeToProductPage);
  
  
  
  
  
  
  
  function addPurchaseCounterToProductPage() {
    const productPage = document.querySelector('.product_page');
    if (!productPage) return;
  
    const titleEl = productPage.querySelector('.product-title');
    const subtitleEl = productPage.querySelector('.product-entry__sub-title');
    if (!titleEl || !subtitleEl) return;
  
    // 🔸 Add a distinct class to the parent
    const parent = titleEl.parentElement;
    parent.classList.add('product-title-container-enhanced');
  
    // 🔸 Function that computes the dynamic count
    const getDynamicPurchaseCount = (baseCount, incrementPerDay, startDate) => {
      const today = new Date();
      const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
      return baseCount + diffDays * incrementPerDay;
    };
  
    // Compute the current count
    const baseCount = 30800; // Starting value
    const incrementPerDay = 48; // Increase per day
    const startDate = new Date('2026-01-01'); // Start date
    const currentCount = getDynamicPurchaseCount(baseCount, incrementPerDay, startDate);
  
    // 🔸 Create the new div holding the subtitle + counter
    const infoWrapper = document.createElement('div');
   infoWrapper.classList.add('product-subinfo', 'flex-row', 'flex', 'gap-3', 'items-center', 'justify-between','mb-2');
    
    // Move the subtitle inside (not copy it)
    infoWrapper.appendChild(subtitleEl);
  
    // Create the purchase counter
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
  
    // 🔸 Insert the new div after .product-title
    titleEl.insertAdjacentElement('afterend', infoWrapper);
  }
  
  // Run the function on page load
  document.addEventListener('DOMContentLoaded', addPurchaseCounterToProductPage);
  
  
  
  
  
  
  
  
  
  
  
  
  
  function addProductDetailsHeading() {
    // Check that #salla-metadata exists
    const metadata = document.querySelector('#salla-metadata');
    if (!metadata) return;
  
    // Check the page direction (rtl or ltr)
    const isLTR = document.documentElement.getAttribute('dir') === 'ltr';
  
    // Create the title
    const heading = document.createElement('h2');
    heading.className = 'product-details-heading';
    heading.textContent = isLTR ? 'Product Details' : 'تفاصيل المنتج';
  
    // Some simple styling
    heading.style.cssText = `
      margin: 1.5rem 0;
      font-size: 1.3rem !important;
      line-height: 2.25rem !important;
      font-weight: 900 !important;
      letter-spacing: normal !important;
    `;
  
    // Insert the title before the #salla-metadata content
    metadata.insertAdjacentElement('beforebegin', heading);
  }
  
  // Run it after the page loads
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
  
        // Remove any previous scrollbar
        const prev = detailsWrapper.querySelector(".custom-slider-scrollbar");
        if (prev) prev.remove();
  
        // Create the bar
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
  
        // Place it after the pagination or after the slider
        const pagination = detailsWrapper.querySelector(".swiper-pagination");
        if (pagination) {
          pagination.insertAdjacentElement("afterend", scrollbar);
        } else {
          swiperContainer.insertAdjacentElement("beforeend", scrollbar); // ✅ FIXED
        }
  
        // Update the indicator to follow the active slide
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
  
            const thumbWidth = 100 / total; // Width of each step
            const leftPercent = idx * thumbWidth;
            thumb.style.width = `${thumbWidth}%`;
            thumb.style.left = `${leftPercent}%`;
          } catch (e) {
            console.warn("updateThumb error", e);
          }
        }
  
        // Watch class changes inside the slider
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
  
        // Cleanup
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
  
    // Make sure the elements exist
    if (accItems.length > 0 && accContentItems.length > 0) {
      const lastAcc = accItems[accItems.length - 1];
      const lastAccContent = accContentItems[accContentItems.length - 1];
  
      lastAcc.classList.add("active");
      lastAccContent.classList.add("active");
  
      observer.disconnect(); // Stop observing after it runs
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
