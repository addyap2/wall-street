/* ============================================================
   CHRISTMAS THEME — switches itself on from 1 December to
   6 January (Epiphany) and off again afterwards. No yearly edit.
   Preview any time with ?xmas=1, force off with ?xmas=0.
   Loaded synchronously in <head> so the class is set before paint.
   ============================================================ */
(function () {
  var d = document.documentElement;
  var on;
  try {
    var q = /[?&]xmas=([01])/.exec(location.search);
    if (q) on = q[1] === '1';
  } catch (e) {}
  if (on === undefined) {
    var now = new Date();
    var m = now.getMonth(), day = now.getDate();
    on = m === 11 || (m === 0 && day <= 6);
  }
  if (!on) return;
  d.classList.add('xmas');

  // Decorations carry no text, so they can be injected safely after
  // the language toggle has cached the page's French strings.
  function decorate() {
    var brand = document.querySelector('.site-header .brand');
    if (brand && !brand.querySelector('.xmas-hat')) {
      brand.insertAdjacentHTML('beforeend',
        '<svg class="xmas-hat" viewBox="0 0 64 56" aria-hidden="true" focusable="false">' +
          '<path d="M8 44 C14 22 30 6 50 10 C56 11 60 18 58 26 C52 20 44 20 40 26 C36 32 40 40 44 44 Z" fill="#D23A50"/>' +
          '<path d="M40 26 C44 20 52 20 58 26" fill="none" stroke="#B92E43" stroke-width="2"/>' +
          '<rect x="4" y="40" width="46" height="12" rx="6" fill="#FBF6EC"/>' +
          '<circle cx="58" cy="28" r="6" fill="#FBF6EC"/>' +
        '</svg>');
    }
    // Snow falls over the home-page hero only (never over reading text).
    var host = document.querySelector('.hero');
    if (host && !host.querySelector('.xmas-snow')) {
      var s = document.createElement('div');
      s.className = 'xmas-snow';
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<span></span><span></span><span></span>';
      host.insertBefore(s, host.firstChild);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorate);
  } else {
    decorate();
  }
})();
