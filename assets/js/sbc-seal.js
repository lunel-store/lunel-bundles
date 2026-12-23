/**
 * Lunel — tidy placement for the SBC "متجر موثّق" verification seal.
 *
 * Salla (twilight-components, sbc-seal helper) injects the Saudi Business
 * Center seal: a `.sbc-verify-seal` element that SBC's seal.js fills with an
 * `iframe.sbc-seal-frame` (a 120x44 navy pill that grows to a ~322x625 card on
 * tap). Salla moves the frame into that element, marks it `.sbc-seal-slot`
 * and leaves it at the very end of <body>, below the footer, centred.
 *
 * On Lunel that spot is exactly where the fixed bottom bars sit (the cart
 * summary bar on the cart page, the product sticky bar), and seal.js gives the
 * frame `z-index: 2147483000` inline, so the pill ended up on top of the
 * total and the "إتمام الطلب" button.
 *
 * This script does not hide the seal and does not touch its link or token.
 * It only:
 * - moves the seal into the footer, next to the store's other trust badges
 *   (commercial register / SBC / tax), so it reads as part of the footer;
 * - stacks it below the fixed bottom bars (z-index 0) so it can never paint
 *   over them, and raises it only while its card is open (the user tapped it);
 * - if no footer spot is found, keeps it at the page end but adds bottom
 *   space equal to the fixed bar's height, so it can be scrolled into view
 *   above the bar instead of sitting under it.
 */
(function () {
  'use strict';

  if (window.__lunelSbcSealLoaded) return;
  window.__lunelSbcSealLoaded = true;

  var SLOT_SELECTOR = '.sbc-verify-seal';
  var FRAME_SELECTOR = 'iframe.sbc-seal-frame';
  var MOVED_CLASS = 'lunel-sbc-seal';
  var IN_FOOTER_CLASS = 'lunel-sbc-seal--footer';
  var OPEN_CLASS = 'lunel-sbc-seal--open';
  var CLEAR_VAR = '--lunel-sbc-seal-clear';
  var COLLAPSED_MAX_HEIGHT = 60; // px; the collapsed pill is 44px tall
  var GAP = 12; // px kept between the seal and a fixed bar

  function injectStyles() {
    if (document.getElementById('lunel-sbc-seal-css')) return;
    var style = document.createElement('style');
    style.id = 'lunel-sbc-seal-css';
    style.textContent = [
      // Salla sizes the slot to the collapsed pill and bottom-aligns the frame,
      // so the opened card grows upward. Keep that, but own the stacking:
      // z-index 0 sits under the cart bar (z-index 1) and the product sticky
      // bar. `!important` beats `.store-footer .container div{z-index:1}`.
      '.' + MOVED_CLASS + '{position:relative!important;z-index:0!important;display:flex!important;justify-content:center!important;align-items:flex-end!important;width:100%!important;height:44px!important;margin:12px 0 ' + 'var(' + CLEAR_VAR + ',16px)!important;padding:0!important;background:transparent!important;pointer-events:none}',
      // Only the pill itself is clickable, not the full-width row around it.
      '.' + MOVED_CLASS + ' ' + FRAME_SELECTOR + '{position:static!important;z-index:auto!important;translate:none!important;pointer-events:auto;border-radius:999px;box-shadow:0 4px 14px rgba(37,36,45,.14);flex:none!important;display:block!important}',
      // Opened card: above footer content. SBC draws the card inside the
      // frame on its own background, so no extra radius or shadow here.
      '.' + MOVED_CLASS + '.' + OPEN_CLASS + '{z-index:30!important}',
      '.' + MOVED_CLASS + '.' + OPEN_CLASS + ' ' + FRAME_SELECTOR + '{border-radius:0;box-shadow:none}',
      // Inside the footer the seal is one more item of the trust row.
      '.' + IN_FOOTER_CLASS + '{margin:4px 0 14px!important}',
    ].join('\n');
    document.head.appendChild(style);
  }

  // Where the seal goes in the footer: right after the store's own trust
  // badges. First match wins; null keeps the seal where Salla put it.
  function footerAnchor() {
    var footer = document.querySelector('footer.store-footer') || document.querySelector('footer');
    if (!footer) return null;
    var candidates = [
      '.footer-certificate-data',
      'salla-trust-badges',
      'salla-payments',
    ];
    for (var i = 0; i < candidates.length; i++) {
      var el = footer.querySelector(candidates[i]);
      if (!el) continue;
      // Insert after the whole row the badge sits in, not inside a card.
      return el.closest('.saji-anime-item') || el;
    }
    return null;
  }

  // Height of the fixed / sticky bars along the bottom edge of the viewport
  // (cart summary bar, product sticky bar, mobile bottom nav).
  function pinnedAncestor(el) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      var pos = window.getComputedStyle(el).position;
      if (pos === 'fixed' || pos === 'sticky') return el;
    }
    return null;
  }

  function bottomBarsHeight(slot) {
    if (typeof document.elementsFromPoint !== 'function') return 0;
    var vh = window.innerHeight;
    var top = vh;
    var xs = [window.innerWidth * 0.25, window.innerWidth * 0.5, window.innerWidth * 0.75];
    for (var i = 0; i < xs.length; i++) {
      var els = document.elementsFromPoint(xs[i], vh - 1);
      for (var j = 0; j < els.length; j++) {
        if (slot.contains(els[j])) continue;
        var bar = pinnedAncestor(els[j]);
        if (!bar || bar.contains(slot)) continue;
        var t = bar.getBoundingClientRect().top;
        if (t > vh / 2) top = Math.min(top, t);
      }
    }
    return Math.max(0, Math.round(vh - top));
  }

  function updateClearance(slot) {
    if (slot.classList.contains(IN_FOOTER_CLASS)) {
      slot.style.removeProperty(CLEAR_VAR);
      return;
    }
    var h = bottomBarsHeight(slot);
    var value = (h ? h + GAP : 16) + 'px';
    if (slot.style.getPropertyValue(CLEAR_VAR) !== value) slot.style.setProperty(CLEAR_VAR, value);
  }

  function updateOpenState(slot) {
    var frame = slot.querySelector(FRAME_SELECTOR);
    var open = !!frame && frame.getBoundingClientRect().height > COLLAPSED_MAX_HEIGHT;
    slot.classList.toggle(OPEN_CLASS, open);
  }

  function adopt(slot) {
    if (!slot || slot.classList.contains(MOVED_CLASS)) return;
    // Wait until Salla has put the frame inside the slot (it then marks it
    // `.sbc-seal-slot`); before that the frame is still floating on <body>.
    if (!slot.querySelector(FRAME_SELECTOR)) return;
    injectStyles();
    slot.classList.add(MOVED_CLASS);

    var anchor = footerAnchor();
    if (anchor && anchor.parentNode) {
      // A move reloads the frame once; this runs as soon as the slot is filled,
      // so it happens before the seal has finished loading.
      anchor.parentNode.insertBefore(slot, anchor.nextSibling);
      slot.classList.add(IN_FOOTER_CLASS);
    }

    var frame = slot.querySelector(FRAME_SELECTOR);
    // seal.js resizes the frame (inline width/height) when the card opens.
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        updateOpenState(slot);
      }).observe(frame);
    }
    var queued = false;
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        updateClearance(slot);
        updateOpenState(slot);
      });
    }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    // The cart bar and sticky bar appear and change size after load.
    setInterval(queue, 1000);
    queue();
  }

  var observer = null;
  function scan() {
    var slots = document.querySelectorAll(SLOT_SELECTOR);
    for (var i = 0; i < slots.length; i++) adopt(slots[i]);
    // Salla adds one seal per page: stop watching once it is placed.
    if (observer && document.querySelector('.' + MOVED_CLASS)) observer.disconnect();
  }

  function start() {
    // Salla adds the seal after its components hydrate, and moves the frame
    // into it later still. Both land as direct children of <body>.
    observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true });
    scan();
  }

  if (document.body) {
    start();
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();
