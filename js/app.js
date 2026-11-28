// Streben nach Gleichgewicht – navigation between the parts (hash routes
// #start, #stufe-1 … #stufe-3), the task lists, the dev button and the
// animation loop of the visible part.
(() => {
  'use strict';
  const { $$, stages } = Streben;
  const PARTS = ['start', 'stufe-1', 'stufe-2', 'stufe-3'];
  let active = null, current = '';

  const route = () => {
    let id = location.hash.replace('#', '') || 'start';
    if (!PARTS.includes(id)) id = 'start';
    if (id === current) return;
    current = id;
    $$('.part').forEach(s => { s.hidden = s.dataset.stage !== id; });
    $$('.nav a').forEach(a => { if (a.dataset.route === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('dialog[open]').forEach(d => d.close());
    active = stages[id] || null;
    if (active && active.enter) active.enter();
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resize'));   // header height, stage size
  };
  window.addEventListener('hashchange', route);
  route();

  // ---- tasks: a full-width "Aufgaben" button with the progress on its right end.
  // Desktop: the list unfolds right under the button; phone: a pop-up.
  // A freshly solved task makes the button blink, so it is noticed without a
  // message over the picture. (Same shape as the other SCAPE° exhibits.)
  $$('.tasks-open').forEach(btn => {
    const dlg = document.getElementById(btn.getAttribute('aria-controls'));
    const body = dlg.querySelector('.tasks');
    const drop = document.createElement('div');
    drop.className = 'tasks-drop'; drop.hidden = true;
    btn.after(drop);
    const items = $$('li[data-task]', dlg);
    const progress = btn.querySelector('.quiz-progress');
    let shown = 0;
    const blink = () => { btn.classList.toggle('solved', false); void btn.offsetWidth; btn.classList.toggle('solved', true); };
    const update = () => {
      const n = items.filter(li => li.classList.contains('done')).length;
      progress.textContent = n + '/' + items.length;
      btn.classList.toggle('active', n === items.length);
      if (n > shown) blink();
      shown = n;
    };
    update();
    new MutationObserver(update).observe(body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    const desktop = () => document.documentElement.dataset.view === 'desktop';
    btn.addEventListener('click', () => {
      btn.classList.toggle('solved', false);
      if (desktop()) {
        if (body.parentNode !== drop) drop.appendChild(body);
        drop.hidden = !drop.hidden;
        btn.setAttribute('aria-expanded', String(!drop.hidden));
      } else {
        if (body.parentNode !== dlg) { dlg.appendChild(body); drop.hidden = true; }
        dlg.showModal();
      }
    });
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  });

  // ---- dev button in the footer shows its state ----------------------------
  const devState = () => $$('[data-dev-link]').forEach(b => b.setAttribute('aria-pressed', SCAPE.dev ? 'true' : 'false'));
  window.addEventListener('scape:dev', devState);
  devState();

  let last = performance.now();
  const loop = now => {
    const dt = Math.min(1 / 30, (now - last) / 1000);
    last = now;
    if (active && dt > 0) active.frame(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
