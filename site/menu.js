/* The clicking of the hero menu on the website. */
'use strict';
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const root = document.documentElement, stage = $('#stage'), cards = $$('.card'), order = cards.map(c => c.dataset.id), sheet = $('.sheet'), film = $('#film');
  const still = matchMedia('(prefers-reduced-motion:reduce)'), sideways = matchMedia('(orientation:landscape) and (max-height:519px)');
  let hero = '', tab = 'moves', phone = null;

  /* the screen is 1280 by 720 and grows with the window, like in the game; small screens get one column */
  function fit() {
    const w = root.clientWidth, h = innerHeight, small = w < 900 || h < 480;
    if (small !== phone) { phone = small; root.classList.toggle('phone', small); tappable(); }
    root.classList.toggle('side', small && sideways.matches);
    if (small) { stage.style.transform = ''; stage.style.left = stage.style.top = ''; return; }
    const k = Math.min(w / 1280, h / 720);
    stage.style.transform = 'scale(' + k + ')'; stage.style.left = (w - 1280 * k) / 2 + 'px'; stage.style.top = Math.max(0, (h - 720 * k) / 2) + 'px';
  }

  /* phones: the abilities are icons, a tap shows what the move does */
  function tappable() { $$('.abs .ab', sheet).forEach(a => { if (phone) { a.tabIndex = 0; a.setAttribute('role', 'button'); a.setAttribute('aria-pressed', a.classList.contains('sel')); } else { a.removeAttribute('tabindex'); a.removeAttribute('role'); a.removeAttribute('aria-pressed'); } }); }
  function detail(a) {
    const d = $('.det', sheet); d.replaceChildren(...['.abn', 'p', '.tg'].map(q => $(q, a)).filter(Boolean).map(e => e.cloneNode(true)));
    $$('.abs .ab', sheet).forEach(x => x.classList.toggle('sel', x === a)); tappable();
  }

  /* the moving figure: each drawing melts into the next at the full speed of the screen */
  const files = {};
  const load = id => { const u = 'site/idle/' + (phone ? 'small/' : '') + id + '.webp'; return files[u] || (files[u] = fetch(u).then(r => { if (!r.ok) throw Error(u); return r.arrayBuffer(); }).catch(() => { delete files[u]; return null; })); };
  let player = null;
  function stop() { if (!player) return; player.dead = true; player.q.forEach(f => f.im.close()); if (player.dec) player.dec.close(); if (player.url) URL.revokeObjectURL(player.url); player = null; }
  async function play(id) {
    stop(); if (still.matches) return;
    const p = player = {q: [], i: 0, t: 0, dead: false}, box = $('.live', sheet), data = await load(id);
    if (p.dead || !data) return;
    if (typeof ImageDecoder === 'undefined') {
      const im = new Image(); im.alt = ''; im.onload = () => { if (!p.dead) { box.append(im); box.classList.add('on'); } };
      im.src = p.url = URL.createObjectURL(new Blob([data], {type: 'image/webp'})); return;
    }
    try {
      p.dec = new ImageDecoder({data: data.slice(0), type: 'image/webp'}); await p.dec.tracks.ready; await p.dec.completed;
      if (p.dead) return;
      const n = p.dec.tracks.selectedTrack.frameCount, c = document.createElement('canvas'), g = c.getContext('2d');
      const fill = async () => {
        if (p.busy) return; p.busy = true;
        while (!p.dead && p.q.length < 4) { const im = (await p.dec.decode({frameIndex: p.i})).image; if (p.dead) { im.close(); break; } p.i = (p.i + 1) % n; p.q.push({im, d: (im.duration || 100000) / 1e6}); }
        p.busy = false;
      };
      await fill(); if (p.dead) return;
      let last = 0;
      const step = now => {
        if (p.dead) return; requestAnimationFrame(step);
        const q = p.q; p.t += Math.min(.1, last ? (now - last) / 1000 : 0); last = now;
        while (q.length > 2 && p.t >= q[0].d) { p.t -= q[0].d; q.shift().im.close(); }
        fill().catch(() => {}); if (q.length < 2) return;
        if (p.t > q[0].d) p.t = q[0].d;
        const [a, b] = q, k = p.t / a.d, w = a.im.displayWidth, h = a.im.displayHeight;
        if (c.width !== w) { c.width = w; c.height = h; }
        g.globalCompositeOperation = 'copy'; g.globalAlpha = 1 - k; g.drawImage(a.im, 0, 0);
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = k; g.drawImage(b.im, 0, 0);
        if (!c.parentNode) { box.append(c); box.classList.add('on'); }
      };
      requestAnimationFrame(step);
    } catch (e) { /* the still picture stays */ }
  }

  function showTab(b, focus) {
    tab = b.dataset.t;
    $$('.tabs button', sheet).forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    $$('.tp', sheet).forEach(x => { x.hidden = x.id !== 'hp-' + tab; });
    if (focus) b.focus();
  }
  function show(id, focus) {
    if (id === 'ariel') id = 'arrielle'; // links from before her name was spelled right
    if (!order.includes(id)) id = order[0];
    if (id === hero) return;
    hero = id;
    cards.forEach(c => {
      const me = c.dataset.id === id, u = $('u', c); c.classList.toggle('me', me); c.setAttribute('aria-pressed', me);
      if (me && !u) c.insertAdjacentHTML('beforeend', '<u>YOU</u>'); if (!me && u) u.remove();
      if (me && focus) c.focus({preventScroll: true});
    });
    sheet.setAttribute('style', HEROES[id].style); sheet.innerHTML = HEROES[id].html;
    const det = document.createElement('div'); det.className = 'det'; det.setAttribute('aria-live', 'polite'); $('#hp-moves', sheet).append(det); detail($('.abs .ab', sheet));
    const also = document.createElement('div'); also.className = 'also'; also.innerHTML = '<h4></h4><p></p>'; // phones: what the meter does, jump and dash stand under How to play
    also.firstChild.textContent = $('.mt b', sheet).textContent; also.lastChild.textContent = $('.mt p', sheet).textContent; also.append(...$$('.wt .mv', sheet).map(e => e.cloneNode(true))); $('#hp-how', sheet).append(also);
    showTab($('.tabs button[data-t="' + tab + '"]', sheet));
    document.title = $('h3', sheet).textContent + ' · Cindervow';
    history.replaceState(null, '', '#' + id);
    if (phone) scrollTo(0, 0);
    play(id).then(() => { if (!phone) { const n = order.indexOf(id); load(order[(n + 1) % 10]); } });
  }

  /* clips: walk, special moves, ultimate */
  let from = null;
  function clip(n) {
    const c = CLIPS[hero][n]; $$('.ftabs button').forEach((b, k) => b.setAttribute('aria-selected', k === n));
    const im = $('.fpic img'); im.className = c.kind; im.src = c.src; im.alt = c.name; $('.fsay').textContent = c.text || '';
  }
  function openFilm() {
    from = document.activeElement; $('#filmName').textContent = $('h3', sheet).textContent;
    film.style.cssText = HEROES[hero].style;
    $('.ftabs').replaceChildren(...CLIPS[hero].map((c, n) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c.name; b.onclick = () => clip(n); return b; }));
    film.hidden = false; clip(CLIPS[hero].length - 1); $('#filmX').focus();
  }
  function closeFilm() { film.hidden = true; $('.fpic img').removeAttribute('src'); if (from) from.focus(); }

  cards.forEach(c => { c.type = 'button'; c.addEventListener('click', () => show(c.dataset.id)); c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') load(c.dataset.id); }); });
  sheet.addEventListener('click', e => { const b = e.target.closest('.tabs button'); if (b && !b.disabled) showTab(b); const a = phone && e.target.closest('.abs .ab'); if (a) detail(a); });
  sheet.addEventListener('keydown', e => { const a = phone && (e.key === 'Enter' || e.key === ' ') && e.target.closest('.abs .ab'); if (a) { e.preventDefault(); detail(a); } });
  $('#watch').addEventListener('click', openFilm); $('#filmX').addEventListener('click', closeFilm);
  film.addEventListener('click', e => { if (e.target === film) closeFilm(); });
  $('#about').addEventListener('click', () => { location.href = 'https://github.com/michaelmnorth/cindervow-showcase'; });
  addEventListener('keydown', e => {
    if (!film.hidden) {
      if (e.key === 'Escape') closeFilm();
      if (e.key === 'Tab') { const l = $$('button', film), n = l.indexOf(document.activeElement); e.preventDefault(); l[(n + (e.shiftKey ? l.length - 1 : 1)) % l.length].focus(); }
      return;
    }
    const step = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: phone ? 0 : -2, ArrowDown: phone ? 0 : 2}[e.key];
    if (!step || e.ctrlKey || e.altKey || e.metaKey) return;
    const b = e.target.closest && e.target.closest('.tabs button');
    e.preventDefault();
    if (b) { const l = $$('.tabs button:not(:disabled)', sheet); if (Math.abs(step) === 1) showTab(l[(l.indexOf(b) + step + l.length) % l.length], true); return; }
    show(order[(order.indexOf(hero) + step + 10) % 10], true);
  });
  addEventListener('hashchange', () => show(location.hash.slice(1)));
  addEventListener('resize', fit); addEventListener('load', fit); sideways.addEventListener('change', fit);
  fit(); show(location.hash.slice(1));
})();
