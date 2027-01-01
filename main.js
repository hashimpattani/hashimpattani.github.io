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

/* Opening sparkles */
const intro = $('#intro');
for (let n = 0; n < 45; n++) {
  const s = document.createElement('i');
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--s:${6+Math.random()*16}px;--d:${Math.random()*0.6}s`;
  intro.append(s);
}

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

/* 3D drum */
const drum = $('#drum'), cards = $$('.card'), range = $('#range');
let pos = 0, startX = null, startPos = 0, moved = false;

function draw() {
  const radius = Math.min(430, drum.clientWidth * 0.72);
  const front = Math.round(pos);
  cards.forEach((c, i) => {
    const deg = (i - pos) * 38;
    const rad = deg * Math.PI / 180;
    c.style.transform = `translate3d(${Math.sin(rad) * radius}px,0,${(Math.cos(rad) - 1) * radius}px) rotateY(${-deg}deg)`;
    c.style.opacity = 1 - Math.min(Math.abs(i - pos), 1) * 0.45;
    c.style.zIndex = i === front ? 2 : 1;
    c.classList.toggle('on', i === front);
  });
  $$('[data-go]').forEach((b, i) => b.classList.toggle('on', i === front));
  $('#count').textContent = `0${front + 1} / 02`;
  range.value = pos;
}
const go = n => { pos = Math.max(0, Math.min(1, n)); draw(); };

$$('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));
range.oninput = () => go(+range.value);
range.onchange = () => go(Math.round(pos));
drum.addEventListener('pointerdown', e => { startX = e.clientX; startPos = pos; moved = false; });
addEventListener('pointermove', e => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 8) { moved = true; go(startPos - dx / 220); }
});
const end = () => { if (startX !== null) { startX = null; go(Math.round(pos)); } };
addEventListener('pointerup', end);
addEventListener('pointercancel', end);
drum.addEventListener('dragstart', e => e.preventDefault());
cards.forEach((c, i) => c.addEventListener('click', e => {
  if (moved || !c.classList.contains('on')) { e.preventDefault(); if (!moved) go(i); }
}));
drum.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') go(0);
  if (e.key === 'ArrowRight') go(1);
});
addEventListener('resize', draw);
draw();

/* Poster and photo galleries with one shared viewer */
const box = $('#box'), big = $('#big');
let current = 0, list = [];
function view(i) {
  if (!list.length) return;
  current = (i + list.length) % list.length;
  big.src = list[current].src;
  big.alt = list[current].alt;
}
function gallery(grid, prefix, label, total) {
  let failed = 0;
  for (let n = 1; n <= total; n++) {
    const b = document.createElement('button');
    const img = document.createElement('img');
    img.alt = `${label} ${n}`;
    b.append(img);
    grid.append(b);
    b.onclick = () => {
      if (!img.src) return;
      list = [...grid.querySelectorAll('img[src]')];
      view(list.indexOf(img));
      box.showModal();
    };
    findImage(prefix + n, src => img.src = src, () => {
      b.classList.add('gone');
      if (++failed === total) grid.textContent = `${label}s coming soon.`;
    });
  }
}
gallery($('#grid'), 'https://hashimpattani.github.io/poster-', 'Poster', 20);
gallery($('#photoGrid'), 'https://hashimpattani.github.io/photo-', 'Photo', 6);
$$('[data-step]').forEach(b => b.onclick = () => view(current + +b.dataset.step));
$('#close').onclick = () => box.close();
box.onclick = e => e.target === box && box.close();
box.onkeydown = e => {
  if (e.key === 'ArrowLeft') view(current - 1);
  if (e.key === 'ArrowRight') view(current + 1);
};

/* Videos: only one plays at a time, missing files are removed */
const videoGrid = $('#videoGrid');
let missing = 0;
for (let n = 1; n <= 6; n++) {
  const v = document.createElement('video');
  v.controls = true;
  v.playsInline = true;
  v.preload = 'metadata';
  v.setAttribute('aria-label', `Video ${n}`);
  v.onerror = () => { v.remove(); if (++missing === 6) videoGrid.textContent = 'Videos coming soon.'; };
  v.onplay = () => $$('video').forEach(o => o !== v && o.pause());
  v.src = `https://hashimpattani.github.io/video-${n}.mp4#t=0.1`;
  videoGrid.append(v);
}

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
