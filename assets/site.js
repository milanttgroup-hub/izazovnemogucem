function start(root) {
  const now = new Date();
  let key = (now.getMonth() + 1) + '-' + now.getDate();
  if (key === '2-29') key = '2-28';
  const box = root.querySelector('[data-today]');
  const d = window.DNEVNE && window.DNEVNE[key];
  if (box && d) {
    box.querySelector('h2').textContent = 'Meditacija za ' + d[0];
    box.querySelector('.q').textContent = d[2];
    const a = box.querySelector('a');
    a.href = (window.BASE || '') + d[1];
    a.textContent = 'Pročitaj celu meditaciju';
  }
  const day = root.querySelector('[data-day="' + key + '"]');
  if (day) { day.classList.add('now'); day.setAttribute('aria-current', 'date'); }
  const form = root.querySelector('[data-find]');
  if (form) {
    const plain = s => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/dj/g, 'd');
    const input = form.querySelector('input'), info = root.querySelector('[data-info]'), out = root.querySelector('[data-out]');
    const run = () => {
      const words = plain(input.value).split(/\s+/).filter(Boolean);
      out.textContent = '';
      if (!words.length || !window.PRETRAGA) { info.textContent = 'Upiši pojam, na primer: strah, disanje, karma.'; return; }
      const hits = window.PRETRAGA.map(r => {
        const t = plain(r[0]), x = plain(r[2]);
        return [words.every(w => t.includes(w)) ? 2 : words.every(w => (t + ' ' + x).includes(w)) ? 1 : 0, r];
      }).filter(h => h[0]).sort((a, b) => b[0] - a[0]);
      info.textContent = 'Pronađeno tekstova: ' + hits.length + (hits.length > 60 ? ' (prikazano prvih 60)' : '');
      hits.slice(0, 60).forEach(([, r]) => {
        const li = document.createElement('div'), h = document.createElement('h2'), a = document.createElement('a'), p = document.createElement('p');
        a.href = (window.BASE || '') + r[1]; a.textContent = r[0]; p.textContent = r[2].slice(0, 160) + '…';
        h.append(a); li.append(h, p); out.append(li);
      });
    };
    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    input.addEventListener('input', run);
    const q = new URLSearchParams(location.search).get('q');
    if (q) input.value = q;
    run();
  }
}
if (!window.PREVIEW) start(document);
