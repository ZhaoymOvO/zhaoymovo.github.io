(function () {
  'use strict';

  // A table cannot be its own scroll container, so wide markdown tables get a
  // wrapper that scrolls horizontally instead of stretching the page.
  function decorate(table) {
    var parent = table.parentNode;
    if (parent && parent.classList && parent.classList.contains('table-scroll')) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    parent.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.article-entry table'), function (table) {
      // Highlighted code blocks use a table for the line-number gutter; their
      // own scroll container already handles overflow.
      if (table.closest('figure.highlight, .gist')) return;
      decorate(table);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
