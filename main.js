const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* Finds name.png, then name.jpg, then name.jpeg */
function findImage(name, done, fail, exts = ['png', 'jpg', 'jpeg']) {
  if (!exts.length) return fail && fail();
  const img = new Image();
  img.onload = () => done(img.src);
  img.onerror = () => findImage(name, done, fail, exts.slice(1));
  img.src = `${name}.${exts[0]}`;
}

/* Opening: a swirl of particles becomes the portrait */
(() => {
  const me = $('.me'), intro = $('#intro');
  if (!me || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  intro.append(canvas);
  function start() {
    const begin = performance.now();
    if (begin > 1500) return; /* slow connection: skip to the page */
    const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
    const r = me.getBoundingClientRect(), step = W < 700 ? 4 : 5;
    const off = document.createElement('canvas');
    off.width = Math.ceil(r.width / step); off.height = Math.ceil(r.height / step);
    const o = off.getContext('2d');
    o.drawImage(me, 0, 0, off.width, off.height);
    let data;
    try { data = o.getImageData(0, 0, off.width, off.height).data; } catch { return; }
    const dots = [], cx = W / 2, cy = H * 0.45;
    for (let y = 0; y < off.height; y++) for (let x = 0; x < off.width; x++) {
      const i = (y * off.width + x) * 4, tx = r.left + x * step, ty = r.top + y * step;
      if (data[i + 3] < 128 || ty > H || tx < 0 || tx > W) continue;
      const light = Math.round(70 + (data[i] + data[i + 1] + data[i + 2]) / 3 * 0.8);
      dots.push({ tx, ty, a: Math.random() * 6.3, far: Math.random() * Math.max(W, H) * 0.6,
        d: Math.random() * 0.25, c: `rgb(${light},${light},${light})` });
    }
    const length = 2800 - begin;
    (function tick(now) {
      const t = Math.min(1, Math.max(0, (now - begin) / length));
      ctx.clearRect(0, 0, W, H);
      dots.forEach(p => {
        const k = Math.min(1, Math.max(0, (t - p.d) / 0.75)), e = k * k * (3 - 2 * k);
        const a = p.a + k * 3.5, sx = cx + Math.cos(a) * p.far, sy = cy + Math.sin(a) * p.far * 0.6;
        const glint = k < 0.95 && Math.random() < 0.03;
        ctx.fillStyle = glint ? '#ffd68f' : p.c;
        const s = glint ? step * 1.8 : 1.5 + e * (step - 1.5);
        ctx.fillRect(sx + (p.tx - sx) * e, sy + (p.ty - sy) * e, s * 0.85, s * 0.85);
      });
      if (now - begin < 3800) requestAnimationFrame(tick); else canvas.remove();
    })(begin);
  }
  me.complete && me.naturalWidth ? start() : me.addEventListener('load', start, { once: true });
})();

/* Menu */
const menu = $('#menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* Highlight the current section in the menu */
const spy = new IntersectionObserver(list => list.forEach(en => {
  if (en.isIntersecting) $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => spy.observe(s));

/* Optional cover and website screenshots */
$$('[data-img]').forEach(el => findImage('https://hashimpattani.github.io/' + el.dataset.img, src => {
  el.style.backgroundImage = `url("${src}")`;
  el.classList.add('img');
}));

/* Paged grids: Next lifts the grid away and the new one comes into focus */
const LIVE_VIDEO = true;
const box = $('#box'), big = $('#big');
let current = 0, list = [];
function view(i) {
  if (!list.length) return;
  current = (i + list.length) % list.length;
  big.src = list[current].src;
  big.alt = list[current].alt;
}
$$('[data-step]').forEach(b => b.onclick = () => view(current + +b.dataset.step));
$('#close').onclick = () => box.close();
box.onclick = e => e.target === box && box.close();
box.onkeydown = e => {
  if (e.key === 'ArrowLeft') view(current - 1);
  if (e.key === 'ArrowRight') view(current + 1);
};

function pager(id, items, desktop, mobile) {
  const section = $('#' + id), grid = section.querySelector('.grid'), bar = section.querySelector('.pager');
  let page = 0, busy = false;
  const size = () => innerWidth < 760 ? mobile : desktop;
  const pages = () => Math.max(1, Math.ceil(items.length / size()));
  bar.innerHTML = '<button>← Prev</button><span></span><button>Next →</button>';
  const [prev, next] = bar.querySelectorAll('button');
  function render() {
    page = Math.min(page, pages() - 1);
    const now = items.slice(page * size(), (page + 1) * size());
    grid.replaceChildren(...now.map((it, i) => { it.el.style.setProperty('--i', i); return it.el; }));
    if (!items.length) grid.textContent = 'Coming soon.';
    now.forEach(it => { if (!it.loaded) { it.loaded = true; it.load(drop); } });
    bar.querySelector('span').textContent = `${page + 1} / ${pages()}`;
    bar.hidden = pages() < 2;
  }
  function drop(el) {
    const i = items.findIndex(it => it.el === el);
    if (i > -1) { items.splice(i, 1); render(); }
  }
  function turn(dir) {
    if (busy) return;
    busy = true;
    $$('video').forEach(v => v.pause());
    grid.className = 'grid ' + (dir > 0 ? 'up' : 'down');
    setTimeout(() => {
      page = (page + dir + pages()) % pages();
      render();
      grid.className = 'grid ' + (dir > 0 ? 'down' : 'up') + ' instant';
      grid.offsetHeight;
      grid.className = 'grid';
      busy = false;
    }, 380);
  }
  prev.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  let was = size();
  addEventListener('resize', () => { if (size() !== was) { was = size(); page = 0; render(); } });
  new IntersectionObserver(([en], o) => {
    if (en.isIntersecting) { section.classList.add('seen'); o.disconnect(); }
  }, { rootMargin: '0px 0px -10% 0px' }).observe(section);
  render();
}

function picture(name, label, section) {
  const el = document.createElement('button'), img = document.createElement('img');
  el.className = 'tile';
  img.alt = label;
  el.append(img);
  el.onclick = () => {
    if (!img.src) return;
    list = [...$('#' + section).querySelectorAll('.tile img[src]')];
    view(list.indexOf(img));
    box.showModal();
  };
  return { el, load: drop => findImage(name, src => img.src = src, () => drop(el)) };
}
function video(n) {
  const el = document.createElement('video');
  el.className = 'tile';
  el.controls = el.playsInline = true;
  el.preload = 'metadata';
  el.setAttribute('aria-label', `Video ${n}`);
  el.onplay = () => $$('video').forEach(o => o !== el && o.pause());
  return { el, load: drop => { el.onerror = () => drop(el); el.src = `https://hashimpattani.github.io/video-${n}.mp4#t=0.1`; } };
}
function brand(file, img, title, text) {
  const el = document.createElement('a');
  el.className = 'tile brand';
  el.href = 'https://hashimpattani.github.io/' + file;
  el.target = '_blank';
  el.rel = 'noopener';
  el.innerHTML = `<i></i><strong>${title}</strong><small>${text} · Open PDF</small>`;
  return { el, load: () => findImage('https://hashimpattani.github.io/' + img, src => el.firstChild.style.backgroundImage = `url("${src}")`) };
}
const count = n => Array.from({ length: n }, (_, i) => i + 1);

/* Branding: rotating 3D carousel */
const stage = $('#brandingGrid');
const brands = [
  brand('hilalia-brand.pdf', 'hilalia-cover', 'HILALIA', 'Luxury fragrance house'),
  brand('onescoope-brand.pdf', 'onescoope-cover', 'ONE SCOOPE', 'Sports nutrition')
];
let angle = 0, target = null, dragX = null, dragged = false, hover = false, last = 0;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
brands.forEach((b, i) => {
  stage.append(b.el);
  b.load();
  b.el.addEventListener('click', e => {
    const front = Math.cos(angle + i * Math.PI) > 0.8;
    if (dragged || !front) {
      e.preventDefault();
      if (!dragged) target = angle + Math.atan2(Math.sin(-i * Math.PI - angle), Math.cos(-i * Math.PI - angle));
    }
  });
});
stage.addEventListener('pointerenter', e => hover = e.pointerType === 'mouse');
stage.addEventListener('pointerleave', () => hover = false);
stage.addEventListener('pointerdown', e => { dragX = e.clientX; dragged = false; target = null; });
addEventListener('pointermove', e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX;
  if (Math.abs(dx) > 5) dragged = true;
  if (dragged) { angle += dx * 0.01; dragX = e.clientX; }
});
addEventListener('pointerup', () => dragX = null);
addEventListener('pointercancel', () => dragX = null);
stage.addEventListener('dragstart', e => e.preventDefault());
requestAnimationFrame(function spin(now) {
  const dt = Math.min(50, now - last);
  last = now;
  if (target !== null) {
    angle += (target - angle) * 0.1;
    if (Math.abs(target - angle) < 0.01) target = null;
  } else if (dragX === null && !hover && !still) angle += dt * 0.0005;
  const radius = stage.clientWidth * 0.24;
  brands.forEach((b, i) => {
    const a = angle + i * Math.PI, depth = (Math.cos(a) + 1) / 2;
    b.el.style.transform = `translate3d(${Math.sin(a) * radius}px,0,${(depth - 1) * 260}px) rotateY(${-Math.sin(a) * 30}deg)`;
    b.el.style.opacity = 0.45 + depth * 0.55;
    b.el.style.zIndex = Math.round(depth * 10);
  });
  requestAnimationFrame(spin);
});

pager('posters', count(20).map(n => picture('https://hashimpattani.github.io/' + 'poster-' + n, `Poster ${n}`, 'posters')), 8, 4);
if (LIVE_VIDEO) pager('videos', count(6).map(video), 3, 2);
else $('#videosGrid').textContent = 'Videos play on the live website, not in this preview.';
pager('photos', count(6).map(n => picture('https://hashimpattani.github.io/' + 'photo-' + n, `Photo ${n}`, 'photos')), 3, 2);

/* Category cards open one grid at a time */
const panels = $$('.panel');
function openPanel(id, scroll) {
  const panel = panels.find(p => p.id === id);
  if (!panel) return;
  $$('video').forEach(v => v.pause());
  panels.forEach(p => { p.hidden = p !== panel; p.classList.remove('seen'); });
  panel.offsetHeight;
  panel.classList.add('seen');
  $$('.hub a').forEach(a => a.classList.toggle('on', a.hash === '#' + id));
  if (scroll) panel.scrollIntoView({ behavior: 'smooth' });
}
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || !panels.some(p => '#' + p.id === link.hash)) return;
  e.preventDefault();
  history.replaceState(null, '', link.hash);
  openPanel(link.hash.slice(1), true);
});
addEventListener('hashchange', () => openPanel(location.hash.slice(1), true));
openPanel(location.hash.slice(1), true);
$$('[data-cover]').forEach(a => findImage('https://hashimpattani.github.io/' + a.dataset.cover, src => a.style.backgroundImage = `linear-gradient(transparent 30%, #000d), url("${src}")`));

/* My work: category cards on a rotating 3D ring */
(() => {
  const hub = $('.hub'), items = $$('.hub a'), slot = Math.PI * 2 / items.length;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0, target = null, x = null, moved = 0, hover = false, chosen = false, last = 0;
  const face = i => { const want = -i * slot; target = angle + Math.atan2(Math.sin(want - angle), Math.cos(want - angle)); };
  items.forEach((a, i) => {
    a.addEventListener('click', e => {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); return; }
      chosen = true;
      face(i);
    });
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) face(i); });
  });
  hub.addEventListener('pointerenter', e => hover = e.pointerType === 'mouse');
  hub.addEventListener('pointerleave', () => hover = false);
  hub.addEventListener('pointerdown', e => { x = e.clientX; moved = 0; target = null; });
  addEventListener('pointermove', e => {
    if (x === null) return;
    const dx = e.clientX - x;
    x = e.clientX;
    moved += Math.abs(dx);
    angle += dx * 0.008;
  });
  const release = () => {
    if (x === null) return;
    x = null;
    if (moved > 6) face((Math.round(-angle / slot) % items.length + items.length) % items.length);
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  hub.addEventListener('dragstart', e => e.preventDefault());
  $$('[data-hub]').forEach(b => b.onclick = () => {
    const from = target === null ? angle : target;
    target = (Math.round(from / slot) - b.dataset.hub) * slot;
  });
  requestAnimationFrame(function spin(now) {
    const dt = Math.min(50, now - last);
    last = now;
    if (target !== null) {
      angle += (target - angle) * (1 - Math.pow(0.9, dt / 16));
      if (Math.abs(target - angle) < 0.002) { angle = target; target = null; }
    } else if (x === null && !still) angle += dt * 0.000125;
    const radius = Math.min(430, hub.clientWidth * 0.38);
    items.forEach((a, i) => {
      const t = angle + i * slot, depth = (Math.cos(t) + 1) / 2;
      a.style.transform = `translate3d(${Math.sin(t) * radius}px,0,${(depth - 1) * 320}px) rotateY(${Math.sin(t) * -28}deg)`;
      a.style.filter = `brightness(${0.4 + depth * 0.6})`;
      a.style.zIndex = Math.round(depth * 100);
    });
    requestAnimationFrame(spin);
  });
})();

/* Side arrows for the video and photo grids */
['videos', 'photos'].forEach(id => {
  const grid = $('#' + id + 'Grid'), bar = $('#' + id + ' .pager'), wrap = document.createElement('div');
  wrap.className = 'deck';
  grid.before(wrap);
  wrap.append(grid, bar);
  bar.querySelectorAll('button').forEach((b, i) => {
    b.textContent = i ? '→' : '←';
    b.setAttribute('aria-label', i ? 'Next' : 'Previous');
  });
});

/* Postcard opens the visitor's email app */
$('#form').onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`${d.get('type')} enquiry from ${d.get('name')}`);
  const body = encodeURIComponent(`Hi Hashim,\n\n${d.get('message')}\n\n${d.get('name')}`);
  location.href = `mailto:hashimpattani@gmail.com?subject=${subject}&body=${body}`;
};

/* Floating warm dust, paused when the hero is off screen */
const canvas = $('#dust'), ctx = canvas.getContext('2d');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const dots = Array.from({ length: 45 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.5 }));
  let visible = true;
  new IntersectionObserver(([en]) => visible = en.isIntersecting).observe(canvas);
  (function tick() {
    if (visible) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ffc36b80';
      dots.forEach(p => {
        p.y = p.y < 0 ? 1 : p.y - 0.0004;
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, 7); ctx.fill();
      });
    }
    requestAnimationFrame(tick);
  })();
}
