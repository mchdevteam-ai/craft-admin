// Documentation-only script: the Copy button on each code panel.
// Not part of the kit. The build adds it to any page that shows code.
(function () {
  'use strict';

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return copyBySelection(text); });
    }
    return copyBySelection(text);
  }

  // Pages opened straight from disk may have no clipboard API, or be refused it.
  function copyBySelection(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      if (ok) resolve(); else reject(new Error('copy was refused'));
    });
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.demo-code-copy');
    if (!button) return;
    var code = button.parentNode.querySelector('pre');
    copy(code.textContent).then(
      function () { flash(button, 'Copied'); },
      function () { flash(button, 'Select and copy'); }
    );
  });

  function flash(button, text) {
    button.textContent = text;
    setTimeout(function () { button.textContent = 'Copy'; }, 1600);
  }
})();
