const PROJECTS = [
  { id: '01', title: 'HILALIA', category: 'branding', sub: 'Luxury Fragrance Brand Identity & Packaging', color: '#4A0A21', accent: '#E2CFB6' },
  { id: '02', title: 'ONE SCOOPE', category: 'branding', sub: 'Modern Sports Nutrition Brand System', color: '#1B1B38', accent: '#C4F542' },
  { id: '03', title: 'THE SILENT GHATS', category: 'branding', sub: 'Cinematic Documentary Identity & Poster', color: '#271B14', accent: '#FFC36B' },
  { id: '04', title: 'KERALA SURF CO.', category: 'branding', sub: 'Coastal Identity & Brand Merchandise', color: '#14252B', accent: '#59D2FE' },
  { id: '05', title: 'MONSOON RHYTHM', category: 'design', sub: 'Visual Design & Typography Series', color: '#1D2A1F', accent: '#7FEFBD' },
  { id: '06', title: 'MUDRA STUDIO', category: 'branding', sub: 'Visual Identity & Creative Motion Graphics', color: '#2B1425', accent: '#FF6BB5' },
  { id: '07', title: 'INDUS TYPE SYSTEM', category: 'design', sub: 'Experimental Typography & Postcard Series', color: '#3A2012', accent: '#FFA259' },
  { id: '08', title: 'HILALIA WEB', category: 'websites', sub: 'E-Commerce Fragrance Web Experience', color: '#4A0A21', accent: '#E2CFB6' },
  { id: '09', title: 'ONE SCOOPE WEB', category: 'websites', sub: 'Nutrition E-Commerce Platform', color: '#1B1B38', accent: '#C4F542' },
  { id: '10', title: 'STREETS OF KOCHI', category: 'branding', sub: 'Documentary Storytelling Brand Assets', color: '#211E16', accent: '#FFC36B' }
];

const particleVertexShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform float uScroll;
  attribute vec3 aTargetPosition;
  attribute vec3 aRandomDir;
  varying vec3 vColor;

  void main() {
    vec3 mixedPos = mix(position + aRandomDir * 6.0, aTargetPosition, smoothstep(0.0, 1.0, uProgress));
    
    // Ambient gentle swirling movement
    mixedPos.x += sin(uTime * 0.3 + position.y) * 0.08 * (1.0 - uScroll * 0.5);
    mixedPos.y += cos(uTime * 0.3 + position.x) * 0.08 * (1.0 - uScroll * 0.5);
    mixedPos.z += sin(uTime * 0.2 + position.z) * 0.05;

    vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Scale particles responsively
    gl_PointSize = (15.0 / -mvPosition.z) * (1.0 + 0.3 * sin(uTime + position.x));
    vColor = mix(vec3(0.95, 0.76, 0.45), vec3(0.85, 0.45, 0.2), uProgress * 0.4);
  }
`;

const particleFragmentShader = `
  varying vec3 vColor;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.15, dist);
    gl_FragColor = vec4(vColor, alpha * 0.85);
  }
`;

class PortfolioWebGL {
  constructor() {
    this.canvas = document.getElementById('webgl-canvas');
    this.initScene();
    this.initParticles();
    this.initDrumCarousel();
    this.initInteraction();
    this.addEventListeners();
    this.animate();
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    
    // Set responsive camera position
    this.isMobile = window.innerWidth <= 768;
    this.camera.position.z = this.isMobile ? 8.2 : 6.5;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.clock = new THREE.Clock();
    this.mouse = new THREE.Vector2(0, 0);
    this.targetMouse = new THREE.Vector2(0, 0);
    this.scrollProgress = 0;
    this.targetScroll = 0;
    
    this.carouselRotation = 0;
    this.targetCarouselRotation = 0;
    this.currentProjectIndex = 0;
    
    this.isDragging = false;
    this.startX = 0;
    this.dragRotationStart = 0;
    this.filteredProjects = [...PROJECTS];
  }

  initParticles() {
    const count = this.isMobile ? 18000 : 45000;
    const geometry = new THREE.BufferGeometry();
    
    const positions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const randomDirs = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      targets[i * 3] = (Math.random() - 0.5) * 4.2;
      targets[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
      targets[i * 3 + 2] = 0;

      randomDirs[i * 3] = (Math.random() - 0.5) * 2.5;
      randomDirs[i * 3 + 1] = (Math.random() - 0.5) * 2.5;
      randomDirs[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aTargetPosition', new THREE.BufferAttribute(targets, 3));
    geometry.setAttribute('aRandomDir', new THREE.BufferAttribute(randomDirs, 3));

    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uScroll: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particles = new THREE.Points(geometry, this.particleMaterial);
    this.scene.add(this.particles);
  }

  // Generate actual textured cards for the carousel
  createCardTexture(project) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext('2d');

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 0, 768);
    grad.addColorStop(0, '#1E1B18');
    grad.addColorStop(0.3, project.color);
    grad.addColorStop(1, '#0B0A09');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 768);

    // Glowing border
    ctx.strokeStyle = project.accent;
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, 498, 754);

    // Subtle inner grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let y = 50; y < 768; y += 40) {
      ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(492, y); ctx.stroke();
    }

    // Number tag
    ctx.fillStyle = project.accent;
    ctx.font = '600 32px Geist, Helvetica, sans-serif';
    ctx.fillText(`${project.id} / ${String(PROJECTS.length).padStart(2, '0')}`, 40, 75);

    // Category tag
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = '500 18px Geist, Helvetica, sans-serif';
    ctx.fillText(project.category.toUpperCase(), 40, 115);

    // Accent graphical icon/mark
    ctx.strokeStyle = project.accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 300, 70, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 300, 45, 0, Math.PI * 2);
    ctx.stroke();

    // Project Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 42px Geist, Helvetica, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(project.title, 256, 465);

    // Subtitle text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.font = '400 18px Geist, Helvetica, sans-serif';
    const words = project.sub.split(' ');
    let line = '';
    let yPos = 520;
    for (let n = 0; n < words.length; n++) {
      let testLine = line + words[n] + ' ';
      if (ctx.measureText(testLine).width > 420 && n > 0) {
        ctx.fillText(line, 256, yPos);
        line = words[n] + ' ';
        yPos += 26;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 256, yPos);

    // Footer button cue
    ctx.fillStyle = project.accent;
    ctx.font = '600 16px Geist, Helvetica, sans-serif';
    ctx.fillText('VIEW PROJECT', 256, 715);

    return new THREE.CanvasTexture(canvas);
  }

  initDrumCarousel() {
    this.carouselGroup = new THREE.Group();
    this.carouselGroup.position.y = -12; 
    this.scene.add(this.carouselGroup);

    this.radius = this.isMobile ? 2.5 : 3.5;
    const cardCount = PROJECTS.length;
    this.cards = [];

    const cardGeo = new THREE.PlaneGeometry(1.3, 1.95);

    for (let i = 0; i < cardCount; i++) {
      const angle = (i / cardCount) * Math.PI * 2;
      const texture = this.createCardTexture(PROJECTS[i]);
      const cardMat = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95
      });
      
      const cardMesh = new THREE.Mesh(cardGeo, cardMat);
      cardMesh.position.x = Math.sin(angle) * this.radius;
      cardMesh.position.z = Math.cos(angle) * this.radius;
      cardMesh.rotation.y = angle;

      this.carouselGroup.add(cardMesh);
      this.cards.push({ mesh: cardMesh, angle, data: PROJECTS[i] });
    }
  }

  initInteraction() {
    const viewport = document.getElementById('carousel-area');
    if (!viewport) return;

    const handleStart = (clientX) => {
      this.isDragging = true;
      this.startX = clientX;
      this.dragRotationStart = this.targetCarouselRotation;
    };

    const handleMove = (clientX) => {
      if (!this.isDragging) return;
      const deltaX = clientX - this.startX;
      const rotationSpeed = this.isMobile ? 0.007 : 0.005;
      this.targetCarouselRotation = this.dragRotationStart - deltaX * rotationSpeed;
    };

    const handleEnd = () => {
      this.isDragging = false;
      // Snap to nearest card angle
      const cardCount = PROJECTS.length;
      const step = (Math.PI * 2) / cardCount;
      const nearestIdx = Math.round(this.targetCarouselRotation / step);
      this.targetCarouselRotation = nearestIdx * step;
    };

    viewport.addEventListener('mousedown', (e) => handleStart(e.clientX));
    window.addEventListener('mousemove', (e) => handleMove(e.clientX));
    window.addEventListener('mouseup', handleEnd);

    viewport.addEventListener('touchstart', (e) => handleStart(e.touches[0].clientX), { passive: true });
    viewport.addEventListener('touchmove', (e) => handleMove(e.touches[0].clientX), { passive: true });
    viewport.addEventListener('touchend', handleEnd);
  }

  addEventListeners() {
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.position.z = this.isMobile ? 8.2 : 6.5;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('mousemove', (e) => {
      this.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener('scroll', () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      this.targetScroll = window.scrollY / maxScroll;
      this.updateActiveNavLink();
    });

    // Mobile Hamburger Menu Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger?.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navLinks?.classList.remove('active');
      });
    });

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        this.filterCarousel(filter);
      });
    });

    // Interest Postcard Chips
    const chips = document.querySelectorAll('.chip');
    const typeInput = document.getElementById('project-type-input');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        if (typeInput) {
          typeInput.value = chip.getAttribute('data-value');
        }
      });
    });
  }

  filterCarousel(filter) {
    this.cards.forEach((card) => {
      const matches = filter === 'all' || card.data.category === filter;
      card.mesh.visible = matches;
      card.mesh.material.opacity = matches ? 0.95 : 0.15;
    });
  }

  updateActiveNavLink() {
    const sections = ['hero', 'work', 'websites', 'about', 'contact'];
    let currentSec = 'hero';
    for (const sec of sections) {
      const el = document.getElementById(sec);
      if (el && window.scrollY >= el.offsetTop - window.innerHeight / 2) {
        currentSec = sec;
      }
    }
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSec}`);
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const time = this.clock.getElapsedTime();

    this.scrollProgress += (this.targetScroll - this.scrollProgress) * 0.08;
    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.06;
    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.06;

    const introProgress = Math.min(time / 3.0, 1.0);
    this.particleMaterial.uniforms.uProgress.value = introProgress;
    this.particleMaterial.uniforms.uTime.value = time;
    this.particleMaterial.uniforms.uScroll.value = this.scrollProgress;

    // Responsive parallax camera movement
    this.camera.position.x = this.mouse.x * (this.isMobile ? 0.15 : 0.3);
    this.camera.position.y = this.mouse.y * (this.isMobile ? 0.15 : 0.3);

    const workSection = document.getElementById('work');
    const workTop = workSection ? workSection.offsetTop : window.innerHeight;
    const scrollY = window.scrollY;

    // Responsive WebGL Alignment with Work Viewport
    if (scrollY < workTop - window.innerHeight) {
      // Hero View
      this.carouselGroup.position.y = -12;
      this.particles.position.y = 0;
      this.particles.scale.setScalar(1.0);
    } else if (scrollY >= workTop - window.innerHeight && scrollY <= workTop + window.innerHeight) {
      // Work Section Active View
      const t = Math.max(0, Math.min(1, (scrollY - (workTop - window.innerHeight)) / window.innerHeight));
      this.carouselGroup.position.y = THREE.MathUtils.lerp(-12, this.isMobile ? -0.2 : 0, t);
      this.particles.position.y = THREE.MathUtils.lerp(0, 10, t);
      this.particles.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.45, t));

      if (!this.isDragging) {
        // Continuous gentle auto-spin when idle
        this.targetCarouselRotation += 0.0012;
      }
    } else {
      // Beyond Work Section
      this.carouselGroup.position.y = 12;
    }

    // Smooth carousel rotation spring
    this.carouselRotation += (this.targetCarouselRotation - this.carouselRotation) * 0.08;
    this.carouselGroup.rotation.y = this.carouselRotation;

    // Track active project from rotation
    const cardCount = PROJECTS.length;
    const rawIndex = Math.round((this.carouselRotation % (Math.PI * 2)) / ((Math.PI * 2) / cardCount));
    let currentIdx = (cardCount - (rawIndex % cardCount)) % cardCount;
    if (currentIdx < 0) currentIdx += cardCount;

    if (currentIdx !== this.currentProjectIndex && currentIdx >= 0 && currentIdx < PROJECTS.length) {
      this.currentProjectIndex = currentIdx;
      const proj = PROJECTS[currentIdx];
      
      const counterEl = document.getElementById('proj-counter');
      const titleEl = document.getElementById('proj-title');
      const subEl = document.getElementById('proj-subtitle');
      const thumbEl = document.getElementById('progress-thumb');

      if (counterEl) counterEl.innerText = `${String(currentIdx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
      if (titleEl) titleEl.innerText = proj.title;
      if (subEl) subEl.innerText = proj.sub;
      if (thumbEl) thumbEl.style.width = `${((currentIdx + 1) / PROJECTS.length) * 100}%`;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new PortfolioWebGL();
});