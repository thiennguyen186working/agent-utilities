/* =====================================================================
   Glass Motion kit v1.2 (light) — motion.js   (no dependencies, ~7 KB)
   window.M = { play, settle, draw, leave, transition, seen, forget,
                count, countTo, slider, swap, open, close, toast, auto,
                glow, reduced, rich }
   Light by default: pass { once: 'page-key' } to play/transition so a
   page cascades in on its first visit only and shows at once after that.
   ===================================================================== */
(function (g) {
  'use strict';
  const root = document.documentElement;
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => mq.matches || root.dataset.motion === 'off';
  const rich = () => root.dataset.motion === 'rich' && matchMedia('(hover:hover) and (pointer:fine) and (min-width:1024px)').matches;
  const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
  /* pages already shown once: with { once: key } they show at once on later visits */
  const visited = new Set();
  const seen = key => key != null && visited.has(key);
  const forget = key => (key == null ? visited.clear() : visited.delete(key));
  const cssNum = (name, fb) => { const v = parseFloat(getComputedStyle(root).getPropertyValue(name)); return isNaN(v) ? fb : v; };
  const speed = () => cssNum('--m-speed', 1);
  // timing tokens are written as calc(<n>ms * var(--m-speed)); read <n> so JS and CSS stay in step
  const ms = (name, fb) => { const m = getComputedStyle(root).getPropertyValue(name).match(/(-?[\d.]+)ms/); return (m ? +m[1] : fb) * speed(); };
  const wait = t => new Promise(r => setTimeout(r, t));
  const CAP = 16; // longest cascade, so late cards never wait too long

  /* ---------- numbers ---------- */
  const NUM = /^([^\d-]*?)(-?[\d,]*\.?\d+)(.*)$/s;
  function parse(txt) {
    const m = String(txt).trim().match(NUM); if (!m) return null;
    return { pre: m[1], val: parseFloat(m[2].replace(/,/g, '')), dec: (m[2].split('.')[1] || '').length, suf: m[3], comma: m[2].includes(',') };
  }
  function fmt(v, p) {
    let s = v.toFixed(p.dec);
    if (p.comma) { const [a, b] = s.split('.'); s = a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); }
    return p.pre + s + p.suf;
  }
  const outExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  /** Count an element up to the text it holds (or data-m-count="₹9.25Cr"). */
  function count(el, delay = 0) {
    const final = el.dataset.mCount || el.dataset.mFinal || (el.dataset.mFinal = el.textContent.trim());
    const p = parse(final);
    cancelAnimationFrame(el._mraf); clearTimeout(el._mto);
    if (!p || reduced()) { el.textContent = final; return; }
    const from = el._mfrom != null ? el._mfrom : parseFloat(el.dataset.mFrom || 0);
    const dur = (+el.dataset.mDur || 1200) * speed();
    el.textContent = fmt(from, p);
    el._mto = setTimeout(() => {
      const t0 = performance.now();
      const step = now => {
        const k = Math.max(0, Math.min(1, (now - t0) / dur)); // frame time can sit just before t0
        el.textContent = k < 1 ? fmt(from + (p.val - from) * outExpo(k), p) : final;
        if (k < 1) el._mraf = requestAnimationFrame(step); else el._mfrom = null;
      };
      el._mraf = requestAnimationFrame(step);
    }, delay);
  }
  /** Roll an element from its current number to a new text, e.g. after a filter change. */
  function countTo(el, text) {
    const cur = parse(el.textContent); el._mfrom = cur ? cur.val : 0;
    el.dataset.mFinal = text; delete el.dataset.mCount; count(el, 0);
  }

  /* ---------- the cascade ---------- */
  function delayOf(el, extra) {
    const host = el.closest('[data-m]');
    if (!host) return extra;
    const i = parseFloat(host.style.getPropertyValue('--i')) || 0;
    const isPlate = host.dataset.m === 'plate';
    return i * ms('--m-stagger', 45) + (isPlate ? ms('--m-content-delay', 160) : 0) + extra;
  }
  const charts = '[data-m-bars],[data-m-draw],[data-m-ring],[data-m-wipe],[data-m-dot]';
  // once a card has landed, drop its cascade delay so later hovers and changes react at once
  const done = el => { const f = e => { if (e.target !== el) return; el.classList.add('m-done'); el.removeEventListener('transitionend', f); }; el.addEventListener('transitionend', f); };
  function arm(scope) {
    scope.querySelectorAll('[data-m-bars]').forEach(b => [...b.children].forEach((c, j) => c.style.setProperty('--j', j)));
    scope.querySelectorAll('[data-m-draw]').forEach(p => p.setAttribute('pathLength', '1'));
    scope.querySelectorAll('[data-m-ring]').forEach(c => { c.setAttribute('pathLength', '100'); c.style.setProperty('--p', c.dataset.mRing || 0); });
    scope.querySelectorAll(charts).forEach(c => { c.classList.remove('m-go'); clearTimeout(c._mto); });
    if (scope.matches && scope.matches('[data-m-draw]')) scope.setAttribute('pathLength', '1');
  }
  function fire(scope, base) { // used for cards that enter on scroll
    const go = base + ms('--m-d2', 560) * 0.45;
    scope.querySelectorAll(charts).forEach(c => { const d = delayOf(c, go); if (reduced()) c.classList.add('m-go'); else c._mto = setTimeout(() => c.classList.add('m-go'), d); });
    scope.querySelectorAll('[data-m-count]').forEach(n => count(n, reduced() ? 0 : delayOf(n, base + 60)));
  }
  let io;
  function later(el) {
    io = io || new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      e.target.style.setProperty('--i', 0); e.target.classList.add('m-in'); done(e.target); fire(e.target, 0);
    }), { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
  }
  /** Play every entrance inside scope: cards cascade, then numbers, bars, lines and rings. */
  function play(scope = document.body, { fromViewport = true, once } = {}) {
    if (once != null) { if (visited.has(once)) { scope.classList.remove('m-out'); settle(scope); return false; } visited.add(once); }
    scope.classList.remove('m-out');
    scope.classList.add('m-reset'); // jump to the start state without animating backwards
    const cards = [...scope.querySelectorAll('[data-m]')];
    if (scope.matches && scope.matches('[data-m]')) cards.unshift(scope);
    arm(scope);
    const vh = innerHeight; let k = 0; const below = [];
    cards.forEach(el => {
      el.classList.remove('m-in', 'm-done');
      if (fromViewport && el.getBoundingClientRect().top > vh * 1.02 && !el.parentElement.closest('[data-m]')) { below.push(el); return; }
      el.style.setProperty('--i', el.dataset.mI != null ? el.dataset.mI : Math.min(k++, CAP));
    });
    void scope.getBoundingClientRect(); // commit the start state before flipping (works for SVG too)
    scope.classList.remove('m-reset');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      cards.forEach(el => { if (!below.includes(el)) { el.classList.add('m-in'); done(el); } });
      below.forEach(later);
      const waiting = below;
      scope.querySelectorAll(charts + ',[data-m-count]').forEach(n => {
        const host = n.closest('[data-m]');
        if (host && waiting.some(w => w === host || w.contains(host))) return; // fires when its card scrolls in
        if (n.matches('[data-m-count]')) count(n, reduced() ? 0 : delayOf(n, 60));
        else if (reduced()) n.classList.add('m-go');
        else n._mto = setTimeout(() => n.classList.add('m-go'), delayOf(n, ms('--m-d2', 560) * 0.45));
      });
    }));
  }
  /** Show everything in scope in its end state at once, without animating (e.g. after a search re-render). */
  function settle(scope = document.body) {
    scope.classList.add('m-reset');
    arm(scope);
    const cards = [...scope.querySelectorAll('[data-m]')];
    if (scope.matches && scope.matches('[data-m]')) cards.push(scope);
    cards.forEach(el => el.classList.add('m-in', 'm-done'));
    scope.querySelectorAll(charts).forEach(c => c.classList.add('m-go'));
    scope.querySelectorAll('[data-m-count]').forEach(n => { cancelAnimationFrame(n._mraf); clearTimeout(n._mto); n.textContent = n.dataset.mCount || n.dataset.mFinal || n.textContent; });
    void scope.getBoundingClientRect();
    scope.classList.remove('m-reset');
  }
  /** Play only the charts and numbers inside scope, right away (after a data change, a redraw or a theme switch). */
  function draw(scope) {
    scope.classList.add('m-reset'); arm(scope); void scope.getBoundingClientRect(); scope.classList.remove('m-reset');
    const go = () => {
      scope.querySelectorAll(charts).forEach(c => c.classList.add('m-go'));
      if (scope.matches && scope.matches(charts)) scope.classList.add('m-go');
      scope.querySelectorAll('[data-m-count]').forEach(n => count(n, 0));
    };
    if (reduced()) go(); else requestAnimationFrame(() => requestAnimationFrame(go));
  }
  /** Fade the scope away (resolves when done). */
  async function leave(scope) {
    if (reduced()) return;
    scope.classList.add('m-out');
    await wait(ms('--m-d1', 220));
  }
  /** Page change: old view fades out, new view cascades in. show/hide are yours.
      With { once: key } a page already visited swaps at once with no cascade. */
  async function transition(from, to, { show = v => (v.hidden = false), hide = v => (v.hidden = true), once } = {}) {
    const again = seen(once);
    if (from && from !== to) { if (!again) await leave(from); hide(from); from.classList.remove('m-out'); }
    show(to); play(to, { once });
  }

  /* ---------- sliding pill ---------- */
  /** M.slider(navEl, '.item', '.active') → { move(el) }. Adds a pill under the active item. */
  const mem = {}; // last pill box per key, so a nav that is rebuilt on every render still slides
  function slider(nav, item = 'button,a', active = '.active', { key } = {}) {
    nav.classList.add('m-slider');
    let ind = nav.querySelector(':scope > .m-ind');
    if (!ind) { ind = document.createElement('span'); ind.className = 'm-ind'; nav.prepend(ind); }
    let first = true;
    const move = el => {
      el = el || nav.querySelector(active);
      if (!el) { ind.style.opacity = 0; return; }
      let x, y, w, h;
      if (el.offsetParent === nav) { x = el.offsetLeft; y = el.offsetTop; w = el.offsetWidth; h = el.offsetHeight; } // layout box: ignores transforms on the nav
      else { const a = nav.getBoundingClientRect(), b = el.getBoundingClientRect(); x = b.left - a.left + nav.scrollLeft - nav.clientLeft; y = b.top - a.top - nav.clientTop; w = b.width; h = b.height; }
      if (!w) return; // hidden nav: the ResizeObserver moves it once it has a size
      const put = b => { ind.style.opacity = 1; ind.style.width = b.w + 'px'; ind.style.height = b.h + 'px'; ind.style.transform = `translate(${b.x}px, ${b.y}px)`; };
      if (first && key && mem[key] && !reduced()) { // start where the old pill was, then slide
        ind.style.transition = 'none'; put(mem[key]); void ind.offsetWidth; ind.style.transition = ''; first = false;
      } else if (first || reduced()) { ind.style.transition = 'none'; requestAnimationFrame(() => (ind.style.transition = '')); first = false; }
      put({ x, y, w, h }); if (key) mem[key] = { x, y, w, h };
    };
    const ro = new ResizeObserver(() => move()); ro.observe(nav); // label or window changes: glide to the new box
    move();
    return { move, el: ind };
  }

  /* ---------- swap content in place (carousel slides, filtered grids) ---------- */
  async function swap(el, render) {
    el.classList.add('m-swap');
    if (!reduced()) { el.classList.add('m-swap-out'); await wait(ms('--m-d1', 220)); }
    render(el);
    el.classList.remove('m-swap-out');
    play(el, { fromViewport: false });
  }

  /* ---------- dialogs and toasts ---------- */
  let lastFocus;
  function open(scrim) {
    lastFocus = document.activeElement;
    scrim.classList.add('m-scrim', 'm-open'); scrim.setAttribute('aria-hidden', 'false');
    const f = scrim.querySelector('input,select,textarea,button'); if (f) setTimeout(() => f.focus(), 60);
    play(scrim, { fromViewport: false });
  }
  function close(scrim) {
    scrim.classList.remove('m-open'); scrim.setAttribute('aria-hidden', 'true');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function toast(text, ttl = 2600) {
    let box = document.querySelector('.m-toasts');
    if (!box) { box = document.createElement('div'); box.className = 'm-toasts'; box.setAttribute('role', 'status'); document.body.append(box); }
    const t = document.createElement('div'); t.className = 'm-toast'; t.textContent = text; box.append(t);
    setTimeout(() => { t.classList.add('m-bye'); setTimeout(() => t.remove(), ms('--m-d1', 220) + 40); }, ttl);
  }

  /* ---------- pointer glow ---------- */
  function glow(scope = document) {
    if (!fine()) return; // touch screens: no hover, so no glow and no pointer tracking
    let raf = 0;
    scope.addEventListener('pointermove', e => {
      const el = e.target.closest && e.target.closest('.m-glow'); if (!el || raf) return;
      const x = e.clientX, y = e.clientY;
      raf = requestAnimationFrame(() => { // at most once a frame
        raf = 0; const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', x - r.left + 'px'); el.style.setProperty('--my', y - r.top + 'px');
      });
    }, { passive: true });
  }

  /* ---------- auto: tag an existing template by selectors, then play ---------- */
  /** M.auto({ plate:'.card', rise:'.page-title', count:'.kpi .value', bars:'.bars', draw:'svg .line', wipe:'svg .area', lift:'.card', press:'.btn' }) */
  function auto(map = {}, scope = document.body) {
    const each = (sel, fn) => sel && scope.querySelectorAll(sel).forEach(fn);
    ['rise', 'pop', 'plate', 'fade', 'left'].forEach(k => each(map[k], el => (el.dataset.m = k)));
    each(map.count, el => (el.dataset.mCount = el.dataset.mCount || el.textContent.trim()));
    each(map.bars, el => (el.dataset.mBars = el.dataset.mBars || ''));
    each(map.barsX, el => (el.dataset.mBars = 'x'));
    each(map.draw, el => (el.dataset.mDraw = ''));
    each(map.wipe, el => (el.dataset.mWipe = ''));
    each(map.lift, el => el.classList.add('m-lift'));
    each(map.press, el => el.classList.add('m-press'));
    each(map.glow, el => el.classList.add('m-glow'));
    each(map.shine, el => el.classList.add('m-shine'));
    if (map.glow) glow(scope);
    play(scope);
  }

  g.M = { play, settle, draw, leave, transition, seen, forget, count, countTo, slider, swap, open, close, toast, auto, glow, reduced, rich, version: '1.2.0' };
})(window);
