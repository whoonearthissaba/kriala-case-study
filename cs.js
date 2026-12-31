/* Kriala Group case study · language (ka/en/ru, ?lang=, remembered), light/dark (remembered), chapter nav, progress, reveal, before/after sliders, phone embed */
(function () {
  'use strict';
  var d = document, root = d.documentElement, LS = window.localStorage;
  var LANGS = ['ka', 'en', 'ru'];
  function get(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { LS.setItem(k, v); } catch (e) {} }

  var q = new URLSearchParams(location.search);
  var lang = (q.get('lang') || '').toLowerCase();
  if (LANGS.indexOf(lang) < 0) lang = get('kcs-lang');
  if (LANGS.indexOf(lang) < 0) lang = 'ka';
  var theme = get('kcs-theme');
  if (theme !== 'dark' && theme !== 'light') theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  if (q.get('theme') === 'dark' || q.get('theme') === 'light') theme = q.get('theme');
  root.setAttribute('data-theme', theme);
  root.lang = lang;

  function load(l, cb) {
    if (window.KCS && window.KCS[l]) return cb();
    var s = d.createElement('script'); s.src = 'i18n/' + l + '.js?v=' + (window.KCS_V || '1'); s.onload = cb; s.onerror = cb; d.head.appendChild(s);
  }

  function img(src, w, h, alt, eager) {
    return '<img src="' + src + '" width="' + w + '" height="' + h + '" alt="' + (alt || '').replace(/"/g, '&quot;') + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  // site shots follow the reader's language and theme
  function siteSrc(name) { return 'img/site/' + lang + '/' + theme + '/' + name + '.webp'; }
  function dims(name) { return /^phone/.test(name) ? [780, 1688] : [1800, 1126]; }

  function expand(html) {
    // {{site:name|alt}}  -> theme+language aware screenshot
    html = html.replace(/\{\{site:([a-z-]+)\|([^}]*)\}\}/g, function (_, n, alt) { var wh = dims(n); return '<img data-site="' + n + '" src="' + siteSrc(n) + '" width="' + wh[0] + '" height="' + wh[1] + '" alt="' + alt + '" loading="lazy" decoding="async">'; });
    // {{img:path|w|h|alt}}
    html = html.replace(/\{\{img:([^|}]+)\|(\d+)\|(\d+)\|([^}]*)\}\}/g, function (_, s, w, h, alt) { return img(s, w, h, alt); });
    // {{ba:before|after|w|h|labelBefore|labelAfter|alt}}
    html = html.replace(/\{\{ba:([^|}]+)\|([^|}]+)\|(\d+)\|(\d+)\|([^|}]*)\|([^|}]*)\|([^}]*)\}\}/g, function (_, a, b, w, h, la, lb, alt) {
      var A = a.indexOf('site:') === 0 ? a.slice(5) : null, B = b.indexOf('site:') === 0 ? b.slice(5) : null;
      var sa = A ? siteSrc(A) : a, sb = B ? siteSrc(B) : b;
      return '<div class="ba' + (+h > +w ? ' ba--tall' : '') + '" style="--x:50%" data-ba>' +
        '<img ' + (A ? 'data-site="' + A + '" ' : '') + 'src="' + sa + '" width="' + w + '" height="' + h + '" alt="' + la + ': ' + alt + '" loading="lazy" decoding="async">' +
        '<div class="ba__a"><img ' + (B ? 'data-site="' + B + '" ' : '') + 'src="' + sb + '" width="' + w + '" height="' + h + '" alt="' + lb + ': ' + alt + '" loading="lazy" decoding="async"></div>' +
        '<span class="ba__t ba__t--l">' + la + '</span><span class="ba__t ba__t--r">' + lb + '</span>' +
        '<input type="range" min="0" max="100" value="50" aria-label="' + (window.KCS[lang].ui.drag || 'Drag') + ': ' + alt + '"><span class="ba__bar" aria-hidden="true"></span></div>';
    });
    // {{sitetheme:name|alt}} -> light vs dark of the same screen in the reader's language
    html = html.replace(/\{\{lightdark:([a-z-]+)\|([^|}]*)\|([^|}]*)\|([^}]*)\}\}/g, function (_, n, la, lb, alt) {
      var wh = dims(n), tall = wh[1] > wh[0], a = 'img/site/' + lang + '/light/' + n + '.webp', b = 'img/site/' + lang + '/dark/' + n + '.webp';
      return '<div class="ba' + (tall ? ' ba--tall' : '') + '" style="--x:50%" data-ba data-ld="' + n + '"><img src="' + a + '" width="' + wh[0] + '" height="' + wh[1] + '" alt="' + la + ': ' + alt + '" loading="lazy" decoding="async"><div class="ba__a"><img src="' + b + '" width="' + wh[0] + '" height="' + wh[1] + '" alt="' + lb + ': ' + alt + '" loading="lazy" decoding="async"></div><span class="ba__t ba__t--l">' + la + '</span><span class="ba__t ba__t--r">' + lb + '</span><input type="range" min="0" max="100" value="50" aria-label="' + (window.KCS[lang].ui.drag || 'Drag') + ': ' + alt + '"><span class="ba__bar" aria-hidden="true"></span></div>';
    });
    return html;
  }

  function render() {
    var L = window.KCS && window.KCS[lang];
    if (!L) { lang = 'en'; L = window.KCS && window.KCS.en; if (!L) return; }
    root.lang = lang;
    d.title = L.meta.title;
    var md = d.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', L.meta.desc);
    var main = d.getElementById('main'), raw = L.body, parts = null, chunked = false;
    var pre = main.querySelector('.pre[data-l="' + lang + '"]');
    var hs = raw.indexOf('<section class="hero'), he = raw.indexOf('</section>', hs);
    if (pre && hs >= 0 && he > hs) {
      // first visit: keep the ready-made opening section (already on screen) and add the rest after it
      main.querySelectorAll('.pre').forEach(function (p) { if (p !== pre) p.remove(); });
      var hero = pre.querySelector('.hero'); if (hero) hero.id = 'top';
      pre.querySelectorAll('img[data-site]').forEach(function (im) { var s = siteSrc(im.getAttribute('data-site')); if (im.getAttribute('src') !== s) im.setAttribute('src', s); });
      pre.classList.add('pre--kept');
      parts = (raw.slice(0, hs) + raw.slice(he + 10)).split(/(?=<section )/); chunked = !location.hash;
      if (!chunked) pre.insertAdjacentHTML('afterend', expand(parts.join('')));
    } else {
      main.innerHTML = expand(raw);
    }
    d.querySelector('.brand small').textContent = L.ui.kicker;
    d.querySelector('.brand b').textContent = L.ui.brand;
    d.querySelector('.skip').textContent = L.ui.skip;
    d.querySelector('.chnav > button .lbl').textContent = L.ui.chapters;
    d.querySelector('.chnav > button').setAttribute('aria-label', L.ui.chapters);
    d.querySelector('.theme').setAttribute('aria-label', theme === 'dark' ? L.ui.toLight : L.ui.toDark);
    d.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    d.querySelector('.seg').setAttribute('aria-label', L.ui.language);
    function finish() { buildNav(); sliders(); reveal(); embed(); counters(); }
    root.classList.add('ready');
    if (parts && chunked) {
      // one chapter per step, so the phone never freezes while the long page is built
      var i = 0;
      (function step() {
        main.insertAdjacentHTML('beforeend', expand(parts[i++]));
        if (i < parts.length) setTimeout(step, 0); else {
          // the finishing touches, also one small step at a time
          var jobs = [buildNav, sliders, reveal, embed, counters];
          (function job() { jobs.shift()(); if (jobs.length) setTimeout(job, 0); })();
        }
      })();
    } else finish();
  }

  // chapter navigation from the h2s
  var navObs;
  function buildNav() {
    var ol = d.querySelector('.chnav ol'); ol.innerHTML = '';
    var secs = d.querySelectorAll('main section[id]');
    secs.forEach(function (s) {
      var h = s.querySelector('h2, h1'); if (!h) return;
      var no = s.getAttribute('data-no') || '';
      var li = d.createElement('li');
      li.innerHTML = '<a href="#' + s.id + '"><span>' + no + '</span>' + h.textContent + '</a>';
      ol.appendChild(li);
    });
    if (navObs) navObs.disconnect();
    if ('IntersectionObserver' in window) {
      navObs = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { ol.querySelectorAll('a').forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)); }); } });
      }, { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach(function (s) { navObs.observe(s); });
    }
  }
  var nav = d.querySelector('.chnav'), navBtn = nav.querySelector('button');
  navBtn.addEventListener('click', function () { var o = !nav.classList.contains('is-open'); nav.classList.toggle('is-open', o); navBtn.setAttribute('aria-expanded', String(o)); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('is-open'); navBtn.setAttribute('aria-expanded', 'false'); } });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); navBtn.setAttribute('aria-expanded', 'false'); navBtn.focus(); } });
  d.addEventListener('click', function (e) { if (!nav.contains(e.target)) { nav.classList.remove('is-open'); navBtn.setAttribute('aria-expanded', 'false'); } });

  // before / after: native range input drives the clip, works with mouse, touch and keyboard
  function sliders() {
    d.querySelectorAll('[data-ba]').forEach(function (b) {
      var r = b.querySelector('input');
      function upd() { b.style.setProperty('--x', r.value + '%'); }
      r.addEventListener('input', upd); upd();
    });
  }

  // reveal on scroll
  var rvObs;
  function reveal() {
    var els = d.querySelectorAll('main .card, main .fix, main figure, main .ba, main .tbl, main .num, main .sw, main .link, main .tl li, main .device');
    if (rvObs) rvObs.disconnect();
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rvObs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight) return; // already on screen: never hide it
      el.setAttribute('data-rv', ''); rvObs.observe(el);
    });
  }

  // count-up for the hero numbers (only once, only if motion is welcome)
  function counters() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    d.querySelectorAll('.num b[data-n]').forEach(function (b) {
      var end = parseFloat(b.dataset.n), suf = b.dataset.s || '', t0 = 0;
      if (!(end > 1)) return;
      function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 900); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }

  // live phone embed, loaded only when asked (keeps the case study fast)
  function embed() {
    var dev = d.querySelector('[data-embed]'); if (!dev) return;
    var scr = dev.querySelector('.device__screen');
    function fit() { var k = scr.clientWidth / 390; scr.style.setProperty('--k', k); var f = scr.querySelector('iframe'); if (f) f.style.transform = 'scale(' + k + ')'; }
    var btn = dev.querySelector('button');
    if (btn) btn.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = 'https://krialagroup.online/' + (lang === 'ka' ? '' : lang + '/') + '?utm_source=case-study';
      f.title = window.KCS[lang].ui.embedTitle; f.loading = 'lazy'; f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox');
      scr.querySelector('.device__load').remove(); scr.appendChild(f); fit();
    });
    addEventListener('resize', fit, { passive: true }); fit();
  }

  // reading progress
  var bar = d.querySelector('.progress'), ticking = false;
  addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { var h = root.scrollHeight - innerHeight; bar.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h) : 0); ticking = false; });
  }, { passive: true });

  // theme switch: swap the screenshots to the matching theme
  d.querySelector('.theme').addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme); set('kcs-theme', theme);
    d.querySelectorAll('img[data-site]').forEach(function (i) { i.src = siteSrc(i.dataset.site); });
    var L = window.KCS[lang]; this.setAttribute('aria-label', theme === 'dark' ? L.ui.toLight : L.ui.toDark);
  });

  // language switch: keep the reader at the same chapter
  d.querySelectorAll('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.dataset.lang; if (l === lang) return;
      var cur = null; d.querySelectorAll('main section[id]').forEach(function (s) { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
      lang = l; set('kcs-lang', l);
      var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u.pathname + u.search + location.hash);
      load(l, function () { render(); if (cur) { var t = d.getElementById(cur); if (t) t.scrollIntoView(); } });
    });
  });

  function fonts() {
    if (d.querySelector('link[href="fonts.css"]:not([media])')) return;
    var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = 'fonts.css'; d.head.appendChild(l);
  }
  function afterPaint(fn) {
    // the opening section is already in the page: let the phone show it first, then build the rest
    if (!d.querySelector('.pre') || location.hash) { fonts(); return fn(); }
    requestAnimationFrame(function () { requestAnimationFrame(function () { fonts(); setTimeout(fn, 150); }); });
  }
  load(lang, function () { afterPaint(start); });
  function start() {
    render();
    if (location.hash) { var t = d.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 60); }
  }
})();
