(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    var items = menu.querySelectorAll('.m-link, .btn');
    var step = Math.min(60, 400 / Math.max(items.length, 1));
    var setOpen = function (open) {
      doc.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.setAttribute('aria-hidden', String(!open));
      items.forEach(function (el, i) {
        el.style.transitionDelay = open ? (i * step) + 'ms' : '0ms';
      });
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', function () { setOpen(!doc.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  /* ---------- Scroll reveals (once) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Current nav item ---------- */
  var navLinks = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window && navLinks.length) {
    var map = {};
    navLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var link = map[en.target.id];
        if (!link) return;
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) navIO.observe(s); });
  }

  /* ---------- Tagline word reveal (B11) ---------- */
  var tag = document.getElementById('tagline-text');
  if (tag) {
    var accents = (tag.dataset.accent || '').split(',');
    tag.innerHTML = tag.innerHTML.split(/<br\s*\/?>/i).map(function (line) {
      var tmp = document.createElement('div');
      tmp.innerHTML = line;
      return tmp.textContent.trim().split(/[ \t\r\n]+/).map(function (w) {
        var clean = w.replace(/[^\w]/g, '').toLowerCase();
        var cls = 'w' + (accents.indexOf(clean) > -1 ? ' accent' : '');
        return '<span class="' + cls + '">' + w + '</span>';
      }).join(' ');
    }).join('<br>');
    var spans = tag.querySelectorAll('.w');
    if (reduce) {
      spans.forEach(function (s) { s.classList.add('on'); });
    } else {
      var ticking = false;
      var update = function () {
        ticking = false;
        var r = tag.getBoundingClientRect();
        var vh = window.innerHeight;
        // progress: 0 when the block top reaches 85% of viewport, 1 when its bottom reaches 45%
        var start = vh * 0.85, end = vh * 0.45;
        var p = (start - r.top) / ((start - end) + r.height);
        p = Math.max(0, Math.min(1, p));
        var count = Math.round(p * spans.length);
        for (var i = 0; i < spans.length; i++) spans[i].classList.toggle('on', i < count);
      };
      var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      update();
    }
  }

  /* ---------- Mobile quick contact bar ---------- */
  var bar = document.querySelector('.mobile-bar');
  var hero = document.querySelector('.hero');
  var contact = document.getElementById('contact');
  if (bar && hero && 'IntersectionObserver' in window) {
    var heroVisible = true, contactVisible = false;
    var sync = function () { bar.classList.toggle('show', !heroVisible && !contactVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(hero);
    if (contact) new IntersectionObserver(function (e) { contactVisible = e[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(contact);
  }

  /* ---------- Lead form ---------- */
  var form = document.getElementById('lead-form');
  if (form) {
    var rules = {
      name: function (v) { return v.trim().length >= 2; },
      phone: function (v) { var d = v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); return /^[6-9]\d{9}$/.test(d); },
      email: function (v) { return v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      service: function (v) { return v !== ''; },
      area: function (v) { return v.trim().length >= 2; }
    };
    var check = function (input) {
      var fn = rules[input.name];
      if (!fn) return true;
      var ok = fn(input.value);
      var field = input.closest('.field');
      field.classList.toggle('invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      var err = field.querySelector('.err');
      if (err) { if (!err.id) err.id = input.id + '-err'; input.setAttribute('aria-describedby', err.id); }
      return ok;
    };
    form.querySelectorAll('.input').forEach(function (input) {
      input.addEventListener('blur', function () { if (input.value) check(input); });
      input.addEventListener('input', function () { if (input.closest('.field').classList.contains('invalid')) check(input); });
      input.addEventListener('change', function () { if (input.tagName === 'SELECT') check(input); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var inputs = form.querySelectorAll('.input');
      var firstBad = null;
      inputs.forEach(function (input) { if (!check(input) && !firstBad) firstBad = input; });
      if (firstBad) { firstBad.focus(); return; }
      var f = form.elements;
      var body = [
        'Name: ' + f.name.value.trim(),
        'Mobile: ' + f.phone.value.trim(),
        f.email.value.trim() ? 'Email: ' + f.email.value.trim() : '',
        'Service: ' + f.service.value,
        'Plot location: ' + f.area.value.trim(),
        f.message.value.trim() ? '\n' + f.message.value.trim() : ''
      ].filter(Boolean).join('\n');
      var subject = 'Consultation request: ' + f.service.value + ' (' + f.area.value.trim() + ')';
      window.location.href = 'mailto:jdr.gorantala@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var status = form.querySelector('.form-status');
      status.querySelector('span').textContent = 'Your request is ready in your email app. Send it and we will call ' + f.name.value.trim().split(' ')[0] + ' back on ' + f.phone.value.trim() + '.';
      status.classList.add('show');
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
