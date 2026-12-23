/**
 * Lunel Bundles — single entry for external sites (e.g. jsDelivr).
 * banner-images.js loads first, independently of the chain below.
 * remove-availability-badge.js also loads on its own, right after it.
 * sbc-seal.js (places the SBC "متجر موثّق" seal) also loads on its own.
 * discount-popup.js loads right after salla-custom.css, in parallel with the rest.
 * Loads assets strictly in order: salla-custom.css → style.css →
 * lunel-constants.js → badge-icons.js → products.js → bundles.js →
 * product-badges.js → custom-script.js → out-of-stock.js
 */
(function () {
  'use strict';

  if (window.__lunelBundlesInitStarted) return;
  window.__lunelBundlesInitStarted = true;

  const LUNEL_REPO_VERSION = window.LUNEL_REPO_VERSION || 'main';

  window.LUNEL_JSDELIVR_LINK = `https://cdn.jsdelivr.net/gh/lunel-store/lunel-bundles@${LUNEL_REPO_VERSION}/`;

  function urlFor(file) {
    const name = typeof file === 'string' ? file.replace(/^\/+/, '') : '';

    if (!name) {
      console.error('urlFor: Invalid file name:', file);
      return null;
    }

    const baseLink = window?.LUNEL_JSDELIVR_LINK;

    if (typeof baseLink !== 'string' || !baseLink) {
      console.error('urlFor: Invalid baseLink:', baseLink);
      return null;
    }

    try {
      return new URL(name, baseLink.replace(/\/?$/, '/')).href;
    } catch (error) {
      console.error('urlFor: Failed to construct URL', {
        file: name,
        baseLink,
        error,
      });
      return null;
    }
  }

  window.LunelUrlBuilder = urlFor;

  function loadCss(href) {
    if (!href) {
      return Promise.reject(
        new Error('Lunel Bundles: loadCss called with invalid href: ' + href),
      );
    }

    return new Promise(function (resolve) {
      var settled = false;
      function done() {
        if (settled) return;
        settled = true;
        resolve();
      }
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.onload = done;
      link.onerror = done;
      document.head.appendChild(link);
      setTimeout(function () {
        try {
          if (link.sheet) done();
        } catch (_) {
          /* cross-origin: may throw */
        }
      }, 0);
    });
  }

  function loadScript(src) {
    if (!src) {
      return Promise.reject(
        new Error('Lunel Bundles: loadScript called with invalid src: ' + src),
      );
    }

    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error('Lunel Bundles: failed to load ' + src));
      };
      document.head.appendChild(s);
    });
  }

  loadScript(urlFor('assets/js/banner-images.js')).catch(function (err) {
    if (window.console && console.error) {
      console.error(err && err.message ? err.message : err);
    }
  });

  // Removes the theme's "متوفر" availability chip from product cards. It has
  // no dependencies, so it does not wait for the chain below.
  loadScript(urlFor('assets/js/remove-availability-badge.js')).catch(function (err) {
    if (window.console && console.error) {
      console.error(err && err.message ? err.message : err);
    }
  });

  // Moves Salla's SBC "متجر موثّق" seal into the footer so it no longer sits
  // on top of the cart / product bottom bars. No dependencies.
  loadScript(urlFor('assets/js/sbc-seal.js')).catch(function (err) {
    if (window.console && console.error) {
      console.error(err && err.message ? err.message : err);
    }
  });

  var sallaCustomCss = loadCss(urlFor('assets/css/salla-custom.css'));

  // Discount bar + popup: needs only salla-custom.css (bar styles), so it does
  // not wait for the rest of the chain below.
  sallaCustomCss
    .then(function () {
      return loadScript(urlFor('assets/js/discount-popup.js'));
    })
    .catch(function (err) {
      if (window.console && console.error) {
        console.error(err && err.message ? err.message : err);
      }
    });

  sallaCustomCss
    .then(function () {
      return loadCss(urlFor('assets/css/style.css'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/lunel-constants.js'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/badge-icons.js'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/products.js'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/bundles.js'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/product-badges.js'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/custom-script.js'));
    })
    .then(function () {
      return loadScript(urlFor('assets/js/out-of-stock.js'));
    })
    .catch(function (err) {
      if (window.console && console.error) {
        console.error(err && err.message ? err.message : err);
      }
    });
})();
