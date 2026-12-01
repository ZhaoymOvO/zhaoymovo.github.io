(function () {
  'use strict';

  var FEEDBACK_DURATION = 1200;

  // .highlight renders as figure > table > td.code > pre, so the code cell is
  // the only place without line numbers. Plain <pre><code> blocks have no cell.
  function getCodeCell(block) {
    return block.querySelector('td.code pre') || block.querySelector('pre');
  }

  function getCodeText(block) {
    var cell = getCodeCell(block);
    if (!cell) return '';
    // innerText keeps the line breaks that <span class="line"> + <br> produce,
    // while textContent would join every line into one long string.
    return cell.innerText.replace(/\s+$/, '');
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-9999px';
      document.body.appendChild(area);
      area.select();
      try {
        if (document.execCommand('copy')) resolve();
        else reject(new Error('execCommand("copy") was rejected'));
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return legacyCopy(text);
  }

  function showFeedback(button) {
    var icon = button.querySelector('i');
    if (!icon || button.classList.contains('copied')) return;
    button.classList.add('copied');
    icon.classList.remove('fa-clone');
    icon.classList.add('fa-check');
    setTimeout(function () {
      icon.classList.remove('fa-check');
      icon.classList.add('fa-clone');
      button.classList.remove('copied');
    }, FEEDBACK_DURATION);
  }

  function createButton(block) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy-btn';
    button.setAttribute('aria-label', 'Copy code');
    button.innerHTML = '<i class="fa-solid fa-clone" aria-hidden="true"></i>';
    button.addEventListener('click', function () {
      var text = getCodeText(block);
      if (!text) return;
      copyText(text).then(function () {
        showFeedback(button);
      }).catch(function (err) {
        console.error('Copy failed:', err);
      });
    });
    return button;
  }

  // The button must stay pinned to the corner while the code scrolls, and
  // .highlight has overflow: auto, so it lives in a wrapper next to the block
  // instead of inside it.
  function decorate(block) {
    if (block.dataset.copyReady === 'true') return;
    var wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    block.parentNode.insertBefore(wrapper, block);
    wrapper.appendChild(block);
    wrapper.appendChild(createButton(block));
    block.dataset.copyReady = 'true';
  }

  function init() {
    var selector = '.article-entry figure.highlight, .article-entry pre';
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (block) {
      if (block.tagName === 'PRE' && block.closest('figure.highlight, .gist')) return;
      decorate(block);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
