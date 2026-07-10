/* «Читать полностью» для длинных текстов на мобильных.
   На экранах ≤767px сворачивает длинные текстовые блоки до нескольких строк
   и добавляет кнопку разворачивания/сворачивания. На десктопе не трогает. */
(function () {
  'use strict';
  var MQ = window.matchMedia('(max-width: 767px)');
  // Общий стиль: длинные хлебные крошки на мобильных — в одну строку с горизонтальной прокруткой
  (function injectHdrBp() {
    if (document.getElementById('rm-hdr-bp')) return;
    var st = document.createElement('style'); st.id = 'rm-hdr-bp';
    st.textContent = '@media (max-width:1100px){.header__desktop{display:none!important;}.header__mobile{display:block!important;}}';
    (document.head || document.documentElement).appendChild(st);
  })();
  (function injectCrumbCss() {
    if (document.getElementById('rm-crumb-css')) return;
    var st = document.createElement('style'); st.id = 'rm-crumb-css';
    st.textContent = '@media (max-width:767px){' +
      '[class*="-crumbs"]{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin-left:-1.6rem!important;margin-right:-1.6rem!important;padding-left:1.6rem!important;padding-right:1.6rem!important;scroll-padding:1.6rem;}' +
      '[class*="-crumbs"].rm-scrollx{-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent);}' +
      '[class*="-crumbs"]::-webkit-scrollbar{display:none;}' +
      '[class*="-crumbs"]>*{flex-shrink:0;white-space:nowrap;}' +
      // фильтры: одна строка с горизонтальной прокруткой, текст уходит в края экрана
      '.filter-row,.in-filter__in,.ak-filter__in,.u2-frow,.rv-fbar{flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden!important;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin-left:-1.4rem;margin-right:-1.4rem;padding-left:1.4rem;padding-right:1.4rem;scroll-padding:1.4rem;}' +
      '.filter-row::-webkit-scrollbar,.in-filter__in::-webkit-scrollbar,.ak-filter__in::-webkit-scrollbar,.u2-frow::-webkit-scrollbar,.rv-fbar::-webkit-scrollbar{display:none;}' +
      '.filter-row>*,.u2-frow>*,.rv-fbar>*{flex-shrink:0;}' +
      '.filter-row::after,.in-filter__in::after,.ak-filter__in::after,.u2-frow::after,.rv-fbar::after{content:"";flex:0 0 3.2rem;}' +
      // градиент справа как подсказка о прокрутке
      '.filter-bar .container,.ak-filter .container,.u2-filter .container,.rv-filter .container{position:relative;}' +
      '.filter-bar .container::after,.ak-filter .container::after,.u2-filter .container::after,.rv-filter .container::after{content:"";position:absolute;top:0;bottom:0;right:0;width:3.6rem;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,0),#fff 78%);z-index:3;}' +
      // УТП/статистика в героях — по 2 в ряд на мобильных
      '.page-hero__stats,.u2-trust,.in-hstats,.in-stats,.rv-hstats,.p-hstats,.co-hstats{display:grid!important;grid-template-columns:1fr 1fr!important;gap:1.6rem 1.2rem!important;}' +
      '.page-hero__stats>*,.u2-trust>*,.in-hstats>*,.in-stats>*,.rv-hstats>*,.p-hstats>*,.co-hstats>*{min-width:0;}' +
      // таблицы с горизонтальной прокруткой — до краёв экрана
      '.compare-wrap,.u2-tablewrap{margin-left:-1.6rem!important;margin-right:-1.6rem!important;padding-left:1.6rem!important;padding-right:1.6rem!important;scroll-padding:1.6rem;}' +
      // кастомные выпадающие списки — во всю ширину блока
      '.calc__field,.ds-field,.rf-in-wrap{flex:1 1 100%!important;width:100%!important;}' +
      '.calc__field .cs-wrap,.ds-field .cs-wrap,.p-fg .cs-wrap,.rf .cs-wrap,.lead-form .cs-wrap,.p-modal .cs-wrap{display:block!important;width:100%!important;min-width:0!important;}' +
      '.calc__field .cs-trigger,.ds-field .cs-trigger,.p-fg .cs-trigger,.rf .cs-trigger,.lead-form .cs-trigger,.p-modal .cs-trigger{width:100%!important;}' +
      '.rv-fbar .cs-wrap,.filter-row .cs-wrap,.in-filter__in .cs-wrap,.ak-filter__in .cs-wrap,.u2-frow .cs-wrap{width:auto!important;max-width:18rem;}' +
      // контакт-пилюли в quick-start — во всю ширину, центрирование
      '.quick-start__contacts,.contact-pills{flex-direction:column!important;align-items:stretch!important;}' +
      '.quick-start__contacts .contact-pill,.contact-pills .contact-pill{width:100%!important;justify-content:center!important;text-align:center;}' +
      // очевидная горизонтальная прокрутка вкладок форматов — до краёв экрана, без скроллбара
      '.c-tabs{scrollbar-width:none!important;-webkit-overflow-scrolling:touch;margin-left:-1.6rem!important;margin-right:-1.6rem!important;padding-left:1.6rem!important;padding-right:1.6rem!important;scroll-padding:1.6rem;scroll-snap-type:x proximity;}' +
      '.c-tabs>*{scroll-snap-align:start;}' +
      '.c-tabs::-webkit-scrollbar{display:none!important;}' +
      '.c-hero .container{position:relative;}' +
      '.c-hero .container::after{content:"";position:absolute;right:0;bottom:0;width:4rem;height:5.4rem;pointer-events:none;background:linear-gradient(90deg,rgba(10,28,32,0),rgba(10,28,32,.55));z-index:2;}' +
      // карточки расписания: иконка на уровне заголовка
      '.c-sched{display:grid!important;grid-template-columns:auto 1fr;grid-template-areas:"ic title" "ic sub" "ic freq";column-gap:1rem;align-items:center;}' +
      '.c-sched__ic{grid-area:ic;margin:0!important;align-self:center;}.c-sched__n{grid-area:title;}.c-sched__t{grid-area:sub;}.c-sched__f{grid-area:freq;}' +
      // ссылки-CTA со стрелкой не переносятся на 2 строку
      'a:has(> svg[style*="1em"]){white-space:nowrap;flex-shrink:0;}' +
      // лента инструкторов: до краёв экрана (кастомный скроллбар строится в JS)
      '.c-instr-strip,.p-strip{margin-left:-1.6rem!important;margin-right:-1.6rem!important;padding-left:1.6rem!important;padding-right:1.6rem!important;scrollbar-width:none!important;scroll-padding:1.6rem;overflow-y:hidden!important;}' +
      '.p-strip{display:flex!important;grid-template-columns:none!important;overflow-x:auto;margin-bottom:0!important;}.p-strip>*{flex:0 0 14rem;}' +
      '.p-strip .p-coll__av{aspect-ratio:auto!important;width:8rem!important;height:8rem!important;border-radius:50%!important;margin:0 auto .8rem!important;}' +
      '.c-instr-strip::-webkit-scrollbar,.p-strip::-webkit-scrollbar{display:none!important;}' +
      '.rm-sb{height:.5rem;margin:1.2rem 1.6rem 2.4rem;border-radius:3px;background:#eef1f3;position:relative;overflow:hidden;}' +
      '.p-card:has(.p-strip){padding-bottom:.6rem!important;}' +
      '.rm-sb__thumb{position:absolute;top:0;bottom:0;left:0;border-radius:3px;background:#c4d2d5;}' +
      // отзывы в колонку
      '.reviews{grid-template-columns:1fr!important;}}';
    (document.head || document.documentElement).appendChild(st);
  })();
  var COLLAPSED = 7.6; // em ≈ 5 строк
  // блоки с длинным текстом на всех страницах
  var SELECTORS = [
    '.p-about', '.c-desc', '.pr-about',
    '.rv-card__text', '.review-card__text', '.faq__answer p',
    '.p-cinfo__v + *'
  ];

  function makeBtn() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rm-btn';
    b.style.cssText = 'display:inline-flex;align-items:center;gap:.4rem;margin-top:.5rem;background:none;border:none;padding:0;font-family:inherit;font-size:1.3rem;font-weight:600;color:#1a4d58;cursor:pointer;white-space:nowrap;';
    return b;
  }

  function setup(el) {
    if (el.dataset.rmDone) return;
    el.dataset.rmDone = '1';

    // внутренняя обёртка для текста: кнопка остаётся ВНУТРИ блока, под текстом
    var clip = document.createElement('div');
    clip.className = 'rm-clip';
    while (el.firstChild) clip.appendChild(el.firstChild);
    el.appendChild(clip);

    function collapse() {
      clip.style.display = '-webkit-box';
      clip.style.webkitBoxOrient = 'vertical';
      clip.style.webkitLineClamp = '5';
      clip.style.overflow = 'hidden';
    }
    function expand() {
      clip.style.display = '';
      clip.style.webkitLineClamp = '';
      clip.style.overflow = '';
    }

    var btn = makeBtn();
    var expanded = false;
    function label() {
      btn.innerHTML = (expanded ? '\u0421\u0432\u0435\u0440\u043d\u0443\u0442\u044c' : '\u0427\u0438\u0442\u0430\u0442\u044c \u043f\u043e\u043b\u043d\u043e\u0441\u0442\u044c\u044e') +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:1.2rem;height:1.2rem;transition:transform .2s;transform:rotate(' + (expanded ? '180' : '0') + 'deg);"><path d="M6 9l6 6 6-6"/></svg>';
    }
    btn.addEventListener('click', function () {
      expanded = !expanded;
      if (expanded) expand(); else { collapse(); el.scrollIntoView({ block: 'nearest' }); }
      label();
    });
    el.appendChild(btn);
    el._rmBtn = btn;

    function apply() {
      if (MQ.matches) {
        expand();
        var full = clip.scrollHeight;
        var lh = parseFloat(getComputedStyle(clip).lineHeight) || (parseFloat(getComputedStyle(clip).fontSize) * 1.4);
        if (full > lh * 5 + 8) {
          if (!expanded) collapse();
          btn.style.display = 'inline-flex';
          label();
        } else {
          btn.style.display = 'none';
        }
      } else {
        expand(); btn.style.display = 'none';
      }
    }
    el._rmApply = apply;
    apply();
  }

  function scan() {
    SELECTORS.forEach(function (sel) {
      var nodes;
      try { nodes = document.querySelectorAll(sel); } catch (e) { return; }
      [].forEach.call(nodes, function (el) {
        if (el.closest && el.closest('[class*="hero"],[class*="-hero"],header')) return;
        if (el.textContent.trim().length > 140) setup(el);
      });
    });
  }

  function reapplyAll() {
    document.querySelectorAll('[data-rm-done]').forEach(function (el) { if (el._rmApply) el._rmApply(); });
  }

  function init() {
    scan();
    if (MQ.addEventListener) MQ.addEventListener('change', reapplyAll);
    else if (MQ.addListener) MQ.addListener(reapplyAll);
    window.addEventListener('resize', function () { clearTimeout(window.__rmT); window.__rmT = setTimeout(reapplyAll, 200); });
    // rescan for late-rendered content
    var mo = new MutationObserver(function () { clearTimeout(window.__rmS); window.__rmS = setTimeout(scan, 300); });
    mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* ===== Кастомный скроллбар для лент (моб) ===== */
  (function customStripScrollbars() {
    var MQ = window.matchMedia('(max-width: 767px)');
    function build() {
      if (!MQ.matches) return;
      [].forEach.call(document.querySelectorAll('.c-instr-strip, .p-strip'), function (strip) {
        if (strip.dataset.rmSb) return;
        strip.dataset.rmSb = '1';
        var sb = document.createElement('div'); sb.className = 'rm-sb';
        var thumb = document.createElement('div'); thumb.className = 'rm-sb__thumb';
        sb.appendChild(thumb);
        strip.parentNode.insertBefore(sb, strip.nextSibling);
        function upd() {
          var sw = strip.scrollWidth, cw = strip.clientWidth;
          if (sw <= cw + 2) { sb.style.display = 'none'; return; }
          sb.style.display = 'block';
          var ratio = cw / sw;
          var tw = Math.max(ratio * sb.clientWidth, 24);
          thumb.style.width = tw + 'px';
          var maxScroll = sw - cw, maxThumb = sb.clientWidth - tw;
          thumb.style.transform = 'translateX(' + (strip.scrollLeft / maxScroll * maxThumb) + 'px)';
        }
        strip.addEventListener('scroll', upd, { passive: true });
        window.addEventListener('resize', upd);
        // drag
        var dragging = false, startX = 0, startScroll = 0;
        thumb.addEventListener('pointerdown', function (e) { dragging = true; startX = e.clientX; startScroll = strip.scrollLeft; thumb.setPointerCapture(e.pointerId); e.preventDefault(); });
        thumb.addEventListener('pointermove', function (e) { if (!dragging) return; var sw = strip.scrollWidth, cw = strip.clientWidth, tw = thumb.offsetWidth; var maxThumb = sb.clientWidth - tw, maxScroll = sw - cw; strip.scrollLeft = startScroll + (e.clientX - startX) * (maxScroll / maxThumb); });
        thumb.addEventListener('pointerup', function () { dragging = false; });
        strip._rmSbUpd = upd;
        [0, 300, 1000].forEach(function (t) { setTimeout(upd, t); });
      });
    }
    function start() { build(); var mo = new MutationObserver(function () { build(); document.querySelectorAll('.c-instr-strip,.p-strip').forEach(function (s) { if (s._rmSbUpd) s._rmSbUpd(); }); }); mo.observe(document.body || document.documentElement, { childList: true, subtree: true }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  })();

  /* ===== Градиент у крошек только при переполнении ===== */
  (function crumbFade() {
    function upd() {
      [].forEach.call(document.querySelectorAll('[class*="-crumbs"]'), function (c) {
        c.classList.toggle('rm-scrollx', c.scrollWidth > c.clientWidth + 2);
      });
    }
    function start() { upd(); window.addEventListener('resize', upd); [200, 700, 1500].forEach(function (t) { setTimeout(upd, t); }); var mo = new MutationObserver(function () { upd(); }); mo.observe(document.body || document.documentElement, { childList: true, subtree: true }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  })();

  /* ===== Выпадающие меню пунктов шапки (на всех страницах) ===== */
  (function headerDropdowns() {
    var SUB = {
      'Категории и цены': [
        ['Категория A — мотоцикл', 'Услуги и цены.dc.html'],
        ['Категория B — легковые', 'Категория B Стандарт.dc.html'],
        ['Категория C — грузовые', 'Услуги и цены.dc.html'],
        ['Категория D — автобусы', 'Услуги и цены.dc.html'],
        ['Категория E — прицепы', 'Услуги и цены.dc.html'],
        ['Переподготовка C → B', 'Услуги и цены.dc.html'],
        ['Все категории и цены', 'Услуги и цены.dc.html']
      ],
      'Инструкторы': [
        ['Все инструкторы', 'Инструкторы.dc.html'],
        ['Моисеева Наталья Владимировна', 'Инструктор.dc.html'],
        ['Журавлёва Ольга Николаевна', 'Инструктор.dc.html'],
        ['Курылёв Сергей Владимирович', 'Инструктор.dc.html'],
        ['Нема Андрей Евгеньевич', 'Инструктор.dc.html']
      ],
      'Акции': [
        ['Все акции', 'Акции.dc.html'],
        ['Успей за лето', 'Акция.dc.html']
      ]
    };

    function injectCss() {
      if (document.getElementById('hdr-dd-css')) return;
      var st = document.createElement('style'); st.id = 'hdr-dd-css';
      st.textContent = [
        '.header__main{position:relative;}',
        '.hdr-dd{position:static;display:inline-flex;align-items:center;}',
        '.hdr-dd>a{display:inline-flex;align-items:center;gap:.5rem;}',
        '.hdr-dd__caret{width:1rem;height:1rem;flex-shrink:0;transition:transform .2s;}',
        '.hdr-dd:hover .hdr-dd__caret,.hdr-dd:focus-within .hdr-dd__caret{transform:rotate(180deg);}',
        '.hdr-dd__menu{position:fixed;top:var(--hdr-b,12rem);left:0;right:0;width:100vw;background:rgba(255,255,255,0.9);box-shadow:0 1.6rem 3.2rem rgba(10,28,32,.1);padding:2rem 0 2.4rem;opacity:0;visibility:hidden;transform:translateY(.6rem);transition:opacity .2s ease,transform .2s ease,visibility .2s;z-index:9;}',
        '.header__logo{position:relative;z-index:12;}',
        '.hdr-dd:hover .hdr-dd__menu,.hdr-dd:focus-within .hdr-dd__menu{opacity:1;visibility:visible;transform:none;}',
        '.hdr-dd__inner{margin:0;padding:0 4rem;display:flex;flex-direction:column;gap:.2rem;align-items:flex-start;}',
        '.hdr-dd__menu a{display:flex;align-items:center;gap:.8rem;padding:1.1rem 1.4rem;border-radius:1rem;font-size:1.4rem;line-height:1.3;color:#4a5568;white-space:nowrap;transition:background .12s,color .12s;}',
        '.hdr-dd__menu a::before{content:"";width:.6rem;height:.6rem;border-radius:50%;background:#1a4d58;flex-shrink:0;opacity:.5;}',
        '.hdr-dd__menu a:hover{background:#f0f6f7;color:#1a4d58;}',
        '.hdr-dd__menu a:hover::before{opacity:1;}',
        '@media (max-width:1024px){.hdr-dd__menu{display:none;}}',
        '.header__more{display:none!important;}'
      ].join('');
      (document.head || document.documentElement).appendChild(st);
    }

    var CARET = '<svg class="hdr-dd__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

    function tidyMore() {
      // возвращаем перенесённые в «Ещё» пункты обратно в навигацию и гасим её активность
      [].forEach.call(document.querySelectorAll('[data-header-more-list]'), function (list) {
        var name = list.getAttribute('data-header-more-list');
        var nav = document.querySelector('[data-header-overflow-nav="' + name + '"]');
        if (nav) { while (list.firstElementChild) nav.appendChild(list.firstElementChild); }
      });
      [].forEach.call(document.querySelectorAll('[data-header-more]'), function (m) { m.classList.remove('is-active'); });
    }

    function build() {
      var nav = document.querySelector('.header__main-nav');
      if (!nav) return;
      [].slice.call(nav.querySelectorAll(':scope > a')).forEach(function (a) {
        if (a.dataset.hdrDd) return;
        var key = a.textContent.trim();
        var items = SUB[key];
        if (!items) return;
        a.dataset.hdrDd = '1';
        var wrap = document.createElement('span');
        wrap.className = 'hdr-dd';
        a.parentNode.insertBefore(wrap, a);
        wrap.appendChild(a);
        if (!a.querySelector('.hdr-dd__caret')) a.insertAdjacentHTML('beforeend', CARET);
        var menu = document.createElement('div');
        menu.className = 'hdr-dd__menu';
        menu.innerHTML = '<div class="hdr-dd__inner">' + items.map(function (it) { return '<a href="' + it[1] + '">' + it[0] + '</a>'; }).join('') + '</div>';
        wrap.appendChild(menu);
      });
    }

    function align() {
      [].forEach.call(document.querySelectorAll('.hdr-dd'), function (wrap) {
        var a = wrap.querySelector(':scope > a'); var inner = wrap.querySelector('.hdr-dd__inner');
        if (a && inner) inner.style.paddingLeft = Math.round(a.getBoundingClientRect().left) + 'px';
      });
    }

    function setHdrBottom() {
      var bars = document.querySelectorAll('.header__desktop .header__main, .header__desktop .header__top');
      var b = 0;
      [].forEach.call(bars, function (el) { var r = el.getBoundingClientRect(); if (r.bottom > b) b = r.bottom; });
      if (!b) { var h = document.querySelector('.header__desktop') || document.querySelector('.header'); if (h) b = h.getBoundingClientRect().bottom; }
      if (b) document.documentElement.style.setProperty('--hdr-b', Math.round(b) + 'px');
      align();
    }

    function start() { injectCss(); build(); tidyMore(); setHdrBottom(); window.addEventListener('resize', setHdrBottom); window.addEventListener('scroll', setHdrBottom, { passive: true }); document.querySelectorAll('.header img').forEach(function (im) { if (!im.complete) im.addEventListener('load', setHdrBottom, { once: true }); }); [200, 700, 1500].forEach(function (t) { setTimeout(setHdrBottom, t); }); var mo = new MutationObserver(function () { build(); tidyMore(); setHdrBottom(); }); var host = document.querySelector('.header') || document.body; if (host) mo.observe(host, { childList: true, subtree: true }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  })();
})();
