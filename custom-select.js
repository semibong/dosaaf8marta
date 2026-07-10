/* Кастомные выпадающие списки ДОСААФ.
   Автоматически заменяет каждый нативный <select> на стилизованный дропдаун,
   копируя вычисленные стили поля (чтобы вписаться в любой контекст),
   и пробрасывает событие change обратно в нативный select — вся существующая
   логика продолжает работать. Динамически добавленные <select> тоже подхватываются. */
(function () {
  'use strict';
  var TEAL = '#1a4d58';
  var openMenu = null;

  function closeAll() {
    if (openMenu) { openMenu.wrap.classList.remove('cs-open'); openMenu.menu.style.display = 'none'; openMenu.chev.style.transform = 'rotate(0deg)'; openMenu = null; }
  }
  document.addEventListener('click', function (e) { if (openMenu && !openMenu.wrap.contains(e.target) && !openMenu.menu.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  function buildMenu(sel, menu, labelEl) {
    menu.innerHTML = '';
    [].forEach.call(sel.options, function (opt) {
      var li = document.createElement('div');
      li.textContent = opt.textContent;
      var selected = opt.value === sel.value;
      li.style.cssText = 'padding:1rem 1.4rem;font-size:1.35rem;line-height:1.35;cursor:pointer;color:' + (selected ? TEAL : '#4a5568') + ';font-weight:' + (selected ? '600' : '400') + ';background:' + (selected ? '#f0f6f7' : 'transparent') + ';transition:background .12s;white-space:nowrap;';
      li.addEventListener('mouseenter', function () { if (opt.value !== sel.value) li.style.background = '#f7f8fa'; });
      li.addEventListener('mouseleave', function () { if (opt.value !== sel.value) li.style.background = 'transparent'; });
      li.addEventListener('click', function (e) {
        e.stopPropagation();
        sel.value = opt.value;
        labelEl.textContent = opt.textContent;
        labelEl.style.color = opt.value === '' ? '#a0aab2' : (getComputedStyle(sel).color || '#4a5568');
        sel.dispatchEvent(new Event('input', { bubbles: true }));
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        closeAll();
      });
      menu.appendChild(li);
    });
  }

  function enhance(sel) {
    if (sel.dataset.csDone || sel.multiple) return;
    // Пропускаем select'ы, у которых уже есть собственная стилизация обёртки
    // (например .lead-form__select на сайте) — чтобы не дублировать дропдаун.
    if (sel.closest('.lead-form__select') || sel.dataset.csSkip) return;
    sel.dataset.csDone = '1';
    var cs = getComputedStyle(sel);
    var rectW = sel.getBoundingClientRect().width;

    var wrap = document.createElement('div');
    wrap.className = 'cs-wrap';
    wrap.style.cssText = 'position:relative;display:inline-block;vertical-align:middle;box-sizing:border-box;width:auto;' + (rectW > 0 ? 'min-width:' + rectW + 'px;' : '') + 'max-width:100%;';

    var trigger = document.createElement('div');
    trigger.className = 'cs-trigger';
    trigger.tabIndex = 0;
    trigger.style.cssText = [
      'box-sizing:border-box', 'width:100%', 'display:flex', 'align-items:center', 'justify-content:space-between', 'gap:.8rem', 'cursor:pointer',
      'font-family:' + cs.fontFamily, 'font-size:' + cs.fontSize, 'font-weight:' + cs.fontWeight,
      'color:' + cs.color, 'background:' + cs.backgroundColor, 'background-image:none',
      'border-top:' + cs.borderTopWidth + ' solid ' + cs.borderTopColor,
      'border-right:' + cs.borderRightWidth + ' solid ' + cs.borderRightColor,
      'border-bottom:' + cs.borderBottomWidth + ' solid ' + cs.borderBottomColor,
      'border-left:' + cs.borderLeftWidth + ' solid ' + cs.borderLeftColor,
      'border-radius:' + cs.borderRadius,
      'padding:' + cs.paddingTop + ' ' + cs.paddingRight + ' ' + cs.paddingBottom + ' ' + cs.paddingLeft,
      'min-height:' + cs.height, 'transition:border-color .15s', 'outline:none'
    ].join(';');
    trigger.style.paddingRight = '1.3rem';

    var label = document.createElement('span');
    label.style.cssText = 'white-space:nowrap;';
    var selOpt = sel.options[sel.selectedIndex];
    label.textContent = selOpt ? selOpt.textContent : '';
    if (selOpt && selOpt.value === '') label.style.color = '#a0aab2';

    var chev = document.createElement('span');
    chev.innerHTML = '<svg viewBox="0 0 12 8" fill="none" style="width:1.1rem;height:1.1rem;display:block;"><path d="M1 1l5 5 5-5" stroke="#718096" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    chev.style.cssText = 'flex-shrink:0;display:flex;align-items:center;transition:transform .2s;';

    var menu = document.createElement('div');
    menu.className = 'cs-menu';
    menu.style.cssText = 'display:none;position:absolute;top:calc(100% + .5rem);left:0;min-width:100%;width:max-content;max-width:32rem;max-height:28rem;overflow-y:auto;background:#fff;border:1px solid #e7e9ee;border-radius:1rem;box-shadow:0 8px 28px rgba(10,28,32,.16);z-index:500;padding:.5rem 0;';

    trigger.appendChild(label);
    trigger.appendChild(chev);
    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    trigger.addEventListener('focus', function () { trigger.style.borderColor = TEAL; });
    trigger.addEventListener('blur', function () { trigger.style.borderColor = cs.borderTopColor; });
    function toggle(e) {
      e.stopPropagation();
      var isOpen = openMenu && openMenu.wrap === wrap;
      closeAll();
      if (!isOpen) {
        buildMenu(sel, menu, label);
        // выносим меню в body и позиционируем fixed — чтобы не обрезалось overflow
        // и не смещалось из-за backdrop-filter/transform у родителей фильтра
        document.body.appendChild(menu);
        var r = trigger.getBoundingClientRect();
        menu.style.position = 'fixed';
        menu.style.top = (r.bottom + 2) + 'px';
        menu.style.left = r.left + 'px';
        menu.style.minWidth = r.width + 'px';
        menu.style.zIndex = '2000';
        menu.style.display = 'block';
        wrap.classList.add('cs-open');
        chev.style.transform = 'rotate(180deg)';
        openMenu = { wrap: wrap, menu: menu, chev: chev };
      }
    }
    trigger.addEventListener('click', toggle);
    trigger.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); } });

    // keep custom label in sync if code changes select.value programmatically
    sel._csSync = function () { var o = sel.options[sel.selectedIndex]; if (o) { label.textContent = o.textContent; label.style.color = o.value === '' ? '#a0aab2' : cs.color; } };

    sel.style.position = 'absolute';
    sel.style.width = '1px'; sel.style.height = '1px'; sel.style.opacity = '0'; sel.style.pointerEvents = 'none'; sel.style.margin = '0'; sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
  }

  function scan(root) {
    var sels = (root || document).querySelectorAll ? (root || document).querySelectorAll('select') : [];
    [].forEach.call(sels, enhance);
  }

  function init() {
    scan(document);
    var mo = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === 'SELECT') enhance(n);
          else if (n.querySelectorAll) scan(n);
        });
      });
    });
    mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
