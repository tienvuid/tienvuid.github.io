(function () {
  var root = document.documentElement;

  /* ---------- Năm hiện tại + số năm kinh nghiệm tự cập nhật ---------- */
  var now = new Date();
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = now.getFullYear();
  document.querySelectorAll('[data-years-since]').forEach(function (el) {
    var p = el.getAttribute('data-years-since').split('-');
    var months = (now.getFullYear() - +p[0]) * 12 + (now.getMonth() + 1 - +p[1]);
    el.textContent = Math.max(0, Math.floor(months / 12));
  });

  /* ---------- Chuyển đổi Tiếng Việt / English ----------
     Nội dung gốc trong HTML là tiếng Việt, bản tiếng Anh nằm trong data-en.
     data-en-aria dùng cho aria-label. */
  var items = document.querySelectorAll('[data-en]');
  items.forEach(function (el) { el.setAttribute('data-vi', el.innerHTML); });
  var ariaItems = document.querySelectorAll('[data-en-aria]');
  ariaItems.forEach(function (el) { el.setAttribute('data-vi-aria', el.getAttribute('aria-label') || ''); });
  var langButtons = document.querySelectorAll('.lang button');

  function setLang(lang) {
    var en = lang === 'en';
    items.forEach(function (el) { el.innerHTML = el.getAttribute(en ? 'data-en' : 'data-vi'); });
    ariaItems.forEach(function (el) { el.setAttribute('aria-label', el.getAttribute(en ? 'data-en-aria' : 'data-vi-aria')); });
    root.lang = lang;
    langButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  langButtons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'en') setLang('en');

  /* ---------- Menu điện thoại ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var navLinks = document.querySelectorAll('.nav-links a');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(!root.classList.contains('menu-open'));
    });
    navLinks.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  /* ---------- Hiện dần khi cuộn tới ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---------- Đánh dấu mục đang xem trên thanh điều hướng ---------- */
  var map = {};
  navLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var link = map[en.target.id];
      if (!link) return;
      if (en.isIntersecting) {
        navLinks.forEach(function (a) { a.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(function (id) {
    var s = document.getElementById(id);
    if (s) spy.observe(s);
  });
})();
