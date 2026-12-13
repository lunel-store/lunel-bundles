(function () {
  'use strict';

  if (window.__lunelRemoveAvailabilityBadgeLoaded) return;
  window.__lunelRemoveAvailabilityBadgeLoaded = true;

  // The Saji theme prints an availability chip ("متوفر" / "غير متوفر" with a
  // pulsing check icon) in the corner of every product card. Lunel does not
  // use it, so the chip is removed from the page entirely. Only the chip's own
  // wrapper (.available-card) is removed: the card, its badges, prices and the
  // add button are untouched.
  var SELECTOR = '.available-card';

  function removeBadges(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    var nodes = root.querySelectorAll(SELECTOR);
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].remove();
    }
  }

  removeBadges(document);

  // Product cards are rendered by Salla web components and lazy sliders, often
  // after this script runs, so newly added cards are cleaned up as they appear.
  var observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var added = mutations[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        var node = added[j];
        if (node.nodeType !== 1) continue;
        if (node.matches && node.matches(SELECTOR)) {
          node.remove();
        } else {
          removeBadges(node);
        }
      }
    }
  });

  function start() {
    removeBadges(document);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.body) {
    start();
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();
