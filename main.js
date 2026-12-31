/* =====================================================================
   Muhammed Hashim P — Interactive Cinematic Portfolio
   Dependency-free: 2D Warm Amber Particle Engine + CSS 3D Drum Carousel
   ===================================================================== */

const PROJECTS = [
  {
    id: '01',
    title: 'HILALIA',
    category: 'branding',
    sub: 'Luxury Fragrance Identity & Packaging',
    desc: 'Complete brand guidelines, crescent-bottle logomark, maroon (#4A0A21) and beige (#E2CFB6) color system, packaging boxes, stationery, and social templates for a luxury fragrance house.',
    bg: 'linear-gradient(145deg, #5d112d, #2d0514)',
    accent: '#e2cfb6',
    url: 'https://hashimpattani.github.io/hilalia/',
    icon: 'moon'
  },
  {
    id: '02',
    title: 'ONE SCOOPE',
    category: 'branding',
    sub: 'Sports Nutrition Brand System',
    desc: 'Bold visual identity built around "It Starts With One." — custom logomark, midnight blue (#1B1B38) & neon lime (#C4F542) palette, typography hierarchy, packaging, apparel, and app icons.',
    bg: 'linear-gradient(145deg, #25254d, #111126)',
    accent: '#c4f542',
    url: 'https://hashimpattani.github.io/one-scoope/',
    icon: 'scoop'
  },
  {
    id: '03',
    title: 'The Silent Ghats',
    category: 'videos',
    sub: 'Cinematic Documentary • 03:45',
    desc: 'Atmospheric sunrise documentary film focusing on quiet morning rituals along the ghats. Shot, edited, and color graded in Premiere Pro and After Effects.',
    bg: 'linear-gradient(145deg, #593923, #1e130c)',
    accent: '#ffc36b',
    videoId: 'ghats',
    icon: 'film'
  },
  {
    id: '04',
    title: 'Kerala Surf Co.',
    category: 'branding',
    sub: 'Coastal Identity & Merchandise',
    desc: 'Clean coastal brand direction, apparel mockups, and energetic lifestyle campaign assets inspired by the monsoon coastline.',
    bg: 'linear-gradient(145deg, #164450, #0c1f25)',
    accent: '#7cd8f0',
    videoId: 'surf',
    icon: 'wave'
  },
  {
    id: '05',
    title: 'Monsoon Rhythm',
    category: 'videos',
    sub: 'Visual Essay Editing • 02:16',
    desc: 'Sound-driven travel visual essay highlighting rain-soaked greenery, pacing, and ambient soundscapes.',
    bg: 'linear-gradient(145deg, #224430, #0e1d14)',
    accent: '#90eab9',
    videoId: 'monsoon',
    icon: 'play'
  },
  {
    id: '06',
    title: 'HILALIA Web',
    category: 'websites',
    sub: 'Luxury Fragrance Web Flagship',
    desc: 'Responsive digital flagship translating HILALIA’s moonlit aesthetic into an interactive web showcase hosted on GitHub Pages.',
    bg: 'linear-gradient(145deg, #4a0a21, #19050c)',
    accent: '#e2cfb6',
    url: 'https://hashimpattani.github.io/hilalia/',
    icon: 'globe'
  },
  {
    id: '07',
    title: 'ONE SCOOPE Web',
    category: 'websites',
    sub: 'Sports Nutrition Web Experience',
    desc: 'Performance-focused web experience showcasing modern sports nutrition storytelling, bold typography, and clear visual hierarchy.',
    bg: 'linear-gradient(145deg, #1b1b38, #0b0b1a)',
    accent: '#c4f542',
    url: 'https://hashimpattani.github.io/one-scoope/',
    icon: 'globe'
  },
  {
    id: '08',
    title: 'Mudra Studio',
    category: 'branding',
    sub: 'Kinetic Identity & Motion Poster',
    desc: 'Visual identity exploration pairing expressive typography with rhythm-driven kinetic motion posters.',
    bg: 'linear-gradient(145deg, #4d1e3e, #1a0b15)',
    accent: '#ff96c5',
    icon: 'spark'
  },
  {
    id: '09',
    title: 'Streets of Kochi',
    category: 'videos',
    sub: 'Short Film & Sound Design',
    desc: 'Street storytelling cut exploring warm tones, bustling textures, and candid everyday portraits.',
    bg: 'linear-gradient(145deg, #4a351e, #18110a)',
    accent: '#ffc36b',
    icon: 'film'
  },
  {
    id: '10',
    title: 'Indus Type System',
    category: 'design',
    sub: 'Experimental Typography & Print',
    desc: 'Editorial poster series and print grid compositions crafted in Illustrator and Photoshop.',
    bg: 'linear-gradient(145deg, #54321a, #1c1008)',
    accent: '#ffb26b',
    icon: 'type'
  }
];

const VIDEOS = {
  showreel: {
    title: '2026–2027 Cinematic Showreel',
    duration: '02:14',
    role: 'Direction, Editing & Color Grading',
    tools: 'Premiere Pro • After Effects • CapCut',
    desc: 'A curated highlight reel spanning brand films, documentaries, kinetic motion graphics, and commercial cuts.',
    src: '' // Replace with your hosted .mp4 URL (e.g., "./videos/showreel.mp4")
  },
  ghats: {
    title: 'The Silent Ghats',
    duration: '03:45',
    role: 'Cinematography & Color Grading',
    tools: 'Premiere Pro • After Effects',
    desc: 'A quiet documentary portrait capturing golden-hour light, river reflections, and morning rituals.',
    src: ''
  },
  surf: {
    title: 'Kerala Surf Co.',
    duration: '01:20',
    role: 'Commercial Direction & Sound Design',
    tools: 'Premiere Pro • CapCut',
    desc: 'Fast-paced brand film built around coastal energy, crisp transitions, and ambient ocean sound design.',
    src: ''
  },
  monsoon: {
    title: 'Monsoon Rhythm',
    duration: '02:16',
    role: 'Visual Essay & Editing',
    tools: 'Premiere Pro • After Effects',
    desc: 'Atmospheric travel short emphasizing rhythmic pacing and moody natural color grading.',
    src: ''
  }
};

function getProjectSVG(icon, accent) {
  const icons = {
    moon: `<svg viewBox="0 0 64 64" fill="none"><path d="M44 10A22 22 0 1 0 54 44A18 18 0 1 1 44 10Z" fill="${accent}"/><circle cx="29" cy="34" r="8" fill="#2d0514"/><rect x="31" y="21" width="6" height="4" rx="1" transform="rotate(35 31 21)" fill="#2d0514"/></svg>`,
    scoop: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 14H40V44L22 39C19.5 38 18 36 18 33V14Z" fill="${accent}"/><rect x="34" y="42" width="6" height="12" rx="3" fill="${accent}"/></svg>`,
    film: `<svg viewBox="0 0 64 64" fill="none" stroke="${accent}" stroke-width="3"><rect x="10" y="16" width="44" height="32" rx="4"/><path d="M27 24l14 8-14 8V24Z" fill="${accent}" stroke="none"/></svg>`,
    wave: `<svg viewBox="0 0 64 64" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"><path d="M8 30c8-10 16-10 24 0s16 10 24 0"/><path d="M8 42c8-10 16-10 24 0s16 10 24 0"/></svg>`,
    play: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" stroke="${accent}" stroke-width="3"/><path d="M26 22l18 10-18 10V22Z" fill="${accent}"/></svg>`,
    globe: `<svg viewBox="0 0 64 64" fill="none" stroke="${accent}" stroke-width="2.8"><circle cx="32" cy="32" r="22"/><ellipse cx="32" cy="32" rx="10" ry="22"/><path d="M10 32h44M14 20h36M14 44h36"/></svg>`,
    spark: `<svg viewBox="0 0 64 64" fill="${accent}"><path d="M32 8l5 19 19 5-19 5-5 19-5-19-19-5 19-5 5-19Z"/></svg>`,
    type: `<svg viewBox="0 0 64 64" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"><path d="M16 18h32M32 18v32M23 50h18"/></svg>`
  };
  return icons[icon] || icons.spark;
}

/* ---------- Utility Toast ---------- */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

/* ---------- Ambient Warm Amber Particles (Canvas 2D) ---------- */
function initDustCanvas() {
  const canvas = document.getElementById('dust-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 768 ? 42 : 85;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.08 - Math.random() * 0.25,
      alpha: 0.14 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      depth: 0.4 + Math.random() * 0.9
    }));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / width - 0.5) * 20;
    targetMouseY = (e.clientY / height - 0.5) * 14;
  }, { passive: true });

  resize();

  function draw(now) {
    if (document.hidden) {
      requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;

    const t = now * 0.001;
    for (const p of particles) {
      if (!reduced) {
        p.x += p.vx + Math.sin(t * 0.5 + p.phase) * 0.08;
        p.y += p.vy;
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
      }

      const px = p.x + mouseX * p.depth;
      const py = p.y + mouseY * p.depth;
      const twinkle = 0.7 + 0.3 * Math.sin(t * 1.4 + p.phase);

      const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.2);
      g.addColorStop(0, `rgba(255, 224, 158, ${p.alpha * twinkle})`);
      g.addColorStop(0.45, `rgba(255, 180, 76, ${p.alpha * 0.35 * twinkle})`);
      g.addColorStop(1, 'rgba(255, 180, 76, 0)');

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ---------- 3D Spinning Drum Carousel (10 Projects) ---------- */
function initDrumCarousel() {
  const viewport = document.getElementById('drum-viewport');
  const ring = document.getElementById('drum-ring');
  const counterEl = document.getElementById('proj-counter');
  const titleEl = document.getElementById('proj-title');
  const subEl = document.getElementById('proj-subtitle');
  const prevBtn = document.getElementById('drum-prev');
  const nextBtn = document.getElementById('drum-next');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!viewport || !ring) return;

  const total = PROJECTS.length;
  const stepDeg = 360 / total;
  let radius = 192;
  let angle = 0;
  let targetAngle = 0;
  let activeIndex = 0;
  let activeFilter = 'all';

  let isDragging = false;
  let startX = 0;
  let startAngle = 0;
  let dragDistance = 0;
  let lastInteract = Date.now();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build 10 interactive project cards
  const cardEls = PROJECTS.map((proj, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'drum-card';
    btn.style.background = proj.bg;
    btn.setAttribute('aria-label', `${proj.title} — ${proj.sub}`);
    btn.innerHTML = `
      <div class="dc-top">
        <span style="color:${proj.accent}">${proj.id}</span>
        <span class="dc-badge">${proj.category}</span>
      </div>
      <div class="dc-graphic">${getProjectSVG(proj.icon, proj.accent)}</div>
      <div class="dc-bottom">
        <div class="dc-title">${proj.title}</div>
        <div class="dc-sub">${proj.sub}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      if (dragDistance > 6) return;
      if (idx === activeIndex) {
        openProjectModal(proj);
      } else {
        rotateToIndex(idx);
      }
    });
    ring.appendChild(btn);
    return btn;
  });

  function updateRadius() {
    radius = viewport.clientWidth < 340 ? 172 : 196;
    cardEls.forEach((el, i) => {
      el.style.transform = `rotateY(${i * stepDeg}deg) translateZ(${radius}px)`;
    });
  }

  function normalizeIndex(deg) {
    const raw = Math.round((-deg) / stepDeg);
    return ((raw % total) + total) % total;
  }

  function rotateToIndex(idx) {
    lastInteract = Date.now();
    // Shortest path around cylinder
    const currentNorm = normalizeIndex(targetAngle);
    let diff = idx - currentNorm;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    targetAngle -= diff * stepDeg;
  }

  function updateMeta(idx) {
    activeIndex = idx;
    const proj = PROJECTS[idx];
    if (counterEl) counterEl.textContent = `${proj.id} / ${String(total).padStart(2, '0')}`;
    if (titleEl) titleEl.textContent = proj.title;
    if (subEl) subEl.textContent = proj.sub;
  }

  function applyFilter(filter) {
    activeFilter = filter;
    filterBtns.forEach((b) => {
      const match = b.dataset.filter === filter;
      b.classList.toggle('active', match);
      b.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    cardEls.forEach((el, i) => {
      const matches = filter === 'all' || PROJECTS[i].category === filter;
      el.classList.toggle('is-dimmed', !matches);
    });

    // Spin cleanly to first matching card if current doesn't match
    if (filter !== 'all' && PROJECTS[activeIndex].category !== filter) {
      const firstMatch = PROJECTS.findIndex((p) => p.category === filter);
      if (firstMatch !== -1) rotateToIndex(firstMatch);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  prevBtn?.addEventListener('click', () => {
    lastInteract = Date.now();
    targetAngle += stepDeg;
  });

  nextBtn?.addEventListener('click', () => {
    lastInteract = Date.now();
    targetAngle -= stepDeg;
  });

  // Mouse & Touch Drag / Swipe
  function onStart(clientX) {
    isDragging = true;
    startX = clientX;
    startAngle = targetAngle;
    dragDistance = 0;
    lastInteract = Date.now();
  }

  function onMove(clientX) {
    if (!isDragging) return;
    const dx = clientX - startX;
    dragDistance = Math.max(dragDistance, Math.abs(dx));
    targetAngle = startAngle + dx * 0.42;
    lastInteract = Date.now();
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;
    // Snap cleanly to closest card slot
    targetAngle = Math.round(targetAngle / stepDeg) * stepDeg;
    lastInteract = Date.now();
  }

  viewport.addEventListener('mousedown', (e) => onStart(e.clientX));
  window.addEventListener('mousemove', (e) => onMove(e.clientX));
  window.addEventListener('mouseup', onEnd);

  viewport.addEventListener('touchstart', (e) => onStart(e.touches[0].clientX), { passive: true });
  viewport.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX), { passive: true });
  viewport.addEventListener('touchend', onEnd);

  // Keyboard Arrows when focused on carousel
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      lastInteract = Date.now();
      targetAngle += stepDeg;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      lastInteract = Date.now();
      targetAngle -= stepDeg;
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(PROJECTS[activeIndex]);
    }
  });

  window.addEventListener('resize', updateRadius);
  updateRadius();
  updateMeta(0);

  function renderDrum() {
    if (!document.hidden) {
      // Gentle auto-advance after 4.5s idle when not dragging or filtered
      if (!reduced && !isDragging && activeFilter === 'all' && Date.now() - lastInteract > 4500) {
        targetAngle -= 0.08;
      }

      angle += (targetAngle - angle) * 0.12;
      ring.style.transform = `translateZ(-${radius}px) rotateY(${angle}deg)`;

      const currentIdx = normalizeIndex(angle);
      if (currentIdx !== activeIndex) {
        updateMeta(currentIdx);
      }

      // Per-card depth opacity & front highlight
      cardEls.forEach((el, i) => {
        const cardWorldDeg = ((i * stepDeg + angle) % 360 + 540) % 360 - 180;
        const absDeg = Math.abs(cardWorldDeg);
        const matchesFilter = activeFilter === 'all' || PROJECTS[i].category === activeFilter;

        let op = Math.max(0.1, Math.cos((cardWorldDeg * Math.PI) / 180) * 0.95 + 0.15);
        if (!matchesFilter) op *= 0.25;
        el.style.opacity = op.toFixed(2);
        el.style.zIndex = String(Math.round(180 - absDeg));
        el.classList.toggle('is-front', i === currentIdx && absDeg < 20);
      });
    }

    requestAnimationFrame(renderDrum);
  }

  requestAnimationFrame(renderDrum);
}

/* ---------- Showreel Waveform Bars ---------- */
function initWaveform() {
  const wf = document.getElementById('reel-waveform');
  if (!wf) return;
  const barCount = 46;
  for (let i = 0; i < barCount; i++) {
    const bar = document.createElement('span');
    bar.className = 'wave-bar';
    const centerBias = 1 - Math.abs((i - barCount / 2) / (barCount / 2));
    const h = Math.round(4 + Math.random() * 11 * (0.4 + centerBias));
    bar.style.height = `${h}px`;
    bar.style.animationDelay = `${(i * 0.06).toFixed(2)}s`;
    wf.appendChild(bar);
  }
}

/* ---------- Interactive Detail Modal (Projects & Videos) ---------- */
const modal = document.getElementById('detail-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openModal(html) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = html;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const vid = modalBody?.querySelector('video');
  if (vid) vid.pause();
}

function openProjectModal(proj) {
  const actions = proj.url
    ? `<a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="modal-primary-btn">VISIT LIVE WEBSITE &rarr;</a>`
    : proj.videoId
      ? `<button type="button" class="modal-primary-btn" onclick="openVideoModal('${proj.videoId}')">WATCH PREVIEW &rarr;</button>`
      : '';

  openModal(`
    <span class="modal-eyebrow">Project ${proj.id} &bull; ${proj.category}</span>
    <h2 class="modal-title" id="modal-title">${proj.title}</h2>
    <p class="modal-desc">${proj.desc}</p>
    <div class="modal-preview-frame" style="background:${proj.bg}; border-color:${proj.accent}44;">
      <div style="width:72px;height:72px;">${getProjectSVG(proj.icon, proj.accent)}</div>
      <span style="font-size:12px;letter-spacing:0.12em;color:${proj.accent};text-transform:uppercase;">${proj.sub}</span>
    </div>
    <div class="modal-actions">${actions}</div>
  `);
}

function openVideoModal(videoId) {
  const vid = VIDEOS[videoId];
  if (!vid) return;

  const mediaHtml = vid.src
    ? `<video controls autoplay playsinline src="${vid.src}"></video>`
    : `
      <span style="font-size:34px;color:var(--amber);">&#9654;</span>
      <p style="font-size:13px;color:var(--text-main);font-weight:600;">${vid.title} (${vid.duration})</p>
      <p style="font-size:11.5px;color:var(--text-dim);max-width:360px;">
        Upload your MP4 file or paste your video link into <code>VIDEOS.${videoId}.src</code> inside <code>main.js</code> to stream it right here.
      </p>
    `;

  openModal(`
    <span class="modal-eyebrow">${vid.role} &bull; ${vid.duration}</span>
    <h2 class="modal-title" id="modal-title">${vid.title}</h2>
    <div class="modal-preview-frame">${mediaHtml}</div>
    <p class="modal-desc">${vid.desc}</p>
    <p style="margin-top:10px;font-size:11.5px;color:var(--amber);">${vid.tools}</p>
  `);
}

// Wire video triggers
document.querySelectorAll('[data-video-id]').forEach((btn) => {
  btn.addEventListener('click', () => openVideoModal(btn.dataset.videoId));
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

/* ---------- Navigation, Mobile Hamburger & Panel Highlight ---------- */
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const backdrop = document.getElementById('nav-backdrop');
  const links = document.querySelectorAll('.nav-link, .scroll-cue');

  function setMenuOpen(open) {
    hamburger?.classList.toggle('is-open', open);
    navMenu?.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
    hamburger?.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger?.addEventListener('click', () => {
    setMenuOpen(!navMenu?.classList.contains('is-open'));
  });

  backdrop?.addEventListener('click', () => setMenuOpen(false));

  function highlightPanel(targetId) {
    if (!targetId || targetId === 'home') return;
    const panel = document.getElementById(targetId);
    if (!panel) return;
    panel.classList.remove('is-highlighted');
    void panel.offsetWidth; // trigger reflow for replay
    panel.classList.add('is-highlighted');
    setTimeout(() => panel.classList.remove('is-highlighted'), 1600);
  }

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.dataset.target;
      if (!targetId) return;
      e.preventDefault();
      setMenuOpen(false);

      document.querySelectorAll('.nav-link').forEach((n) => {
        n.classList.toggle('active', n.dataset.target === targetId);
      });

      const el = document.getElementById(targetId);
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        highlightPanel(targetId);
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      closeModal();
    }
  });
}

/* ---------- Postcard Interest Chips & Submission ---------- */
function initPostcard() {
  const chips = document.querySelectorAll('.pc-chip');
  const typeInput = document.getElementById('project-type-input');
  const form = document.getElementById('postcard-form');
  const keyInput = document.getElementById('web3forms-key');
  const sendBtn = document.getElementById('pc-send-btn');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (typeInput) typeInput.value = chip.dataset.value || 'Brand Identity';
    });
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = keyInput?.value?.trim() || '';
    const name = document.getElementById('pc-name')?.value?.trim() || '';
    const email = document.getElementById('pc-email')?.value?.trim() || '';
    const message = document.getElementById('pc-message')?.value?.trim() || '';
    const topic = typeInput?.value || 'Brand Identity';

    // Graceful mailto fallback if Web3Forms access key is not yet configured
    if (!key || key === 'YOUR_ACCESS_KEY_HERE') {
      const subject = encodeURIComponent(`Portfolio Inquiry (${topic}) from ${name}`);
      const body = encodeURIComponent(`Hi Hashim,\n\n${message}\n\n— ${name}\nReply to: ${email}`);
      window.location.href = `mailto:hashimpattani@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email app to send the postcard to Hashim.');
      return;
    }

    if (sendBtn) {
      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending...';
    }

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        chips.forEach((c, i) => c.classList.toggle('active', i === 0));
        if (typeInput) typeInput.value = 'Brand Identity';
        showToast('Postcard sent! Hashim will reply within 24 hours.');
      } else {
        showToast('Could not send postcard. Please email hashimpattani@gmail.com.');
      }
    } catch {
      showToast('Network issue — please reach out via hashimpattani@gmail.com.');
    } finally {
      if (sendBtn) {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send postcard';
      }
    }
  });
}

/* ---------- Boot ---------- */
window.addEventListener('DOMContentLoaded', () => {
  initDustCanvas();
  initWaveform();
  initDrumCarousel();
  initNavigation();
  initPostcard();
});