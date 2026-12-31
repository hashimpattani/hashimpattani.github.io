const PROJECTS = [
  { id: '01', title: 'HILALIA', category: 'branding', sub: 'Luxury Fragrance Brand Identity & Packaging' },
  { id: '02', title: 'ONE SCOOPE', category: 'branding', sub: 'Modern Sports Nutrition Brand System' },
  { id: '03', title: 'THE SILENT GHATS', category: 'branding', sub: 'Cinematic Documentary Identity & Poster' },
  { id: '04', title: 'KERALA SURF CO.', category: 'branding', sub: 'Coastal Identity & Brand Merchandise' },
  { id: '05', title: 'MONSOON RHYTHM', category: 'design', sub: 'Visual Design & Typography Series' },
  { id: '06', title: 'MUDRA STUDIO', category: 'branding', sub: 'Visual Identity & Creative Motion Graphics' },
  { id: '07', title: 'INDUS TYPE SYSTEM', category: 'design', sub: 'Experimental Typography & Postcard Series' },
  { id: '08', title: 'HILALIA WEB', category: 'websites', sub: 'E-Commerce Fragrance Web Experience' },
  { id: '09', title: 'ONE SCOOPE WEB', category: 'websites', sub: 'Nutrition E-Commerce Platform' },
  { id: '10', title: 'STREETS OF KOCHI', category: 'branding', sub: 'Documentary Storytelling Brand Assets' }
];

const particleVertexShader = `
  uniform float uTime;
  uniform float uProgress;
  attribute vec3 aTargetPosition;
  attribute vec3 aRandomDir;
  varying vec3 vColor;

  void main() {
    vec3 mixedPos = mix(position + aRandomDir * 6.0, aTargetPosition, smoothstep(0.0, 1.0, uProgress));
    mixedPos.x += sin(uTime * 0.4 + position.y) * 0.06 * (1.0 - uProgress);
    mixedPos.y += cos(uTime * 0.4 + position.x) * 0.06 * (1.0 - uProgress);

    vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (14.0 / -mvPosition.z) * (1.0 + 0.4 * sin(uTime + position.x));
    vColor = mix(vec3(0.95, 0.75, 0.45), vec3(0.85, 0.45, 0.2), uProgress * 0.4);
  }
`;

const particleFragmentShader = `
  varying vec3 vColor;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, dist);
    gl_FragColor = vec4(vColor, alpha * 0.85);
  }
`;

class PortfolioWebGL {
  constructor() {
    this.canvas = document.getElementById('webgl-canvas');
    this.initScene();
    this.initParticles();
    this.initDrumCarousel();
    this.addEventListeners();
    this.animate();
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.z = 6;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.clock = new THREE.Clock();
    this.mouse = new THREE.Vector2(0, 0);
    this.targetMouse = new THREE.Vector2(0, 0);
    this.scrollProgress = 0;
    this.targetScroll = 0;
    this.currentProjectIndex = 0;
  }

  initParticles() {
    const count = 40000;
    const geometry = new THREE.BufferGeometry();
    
    const positions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const randomDirs = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      targets[i * 3] = (Math.random() - 0.5) * 4.0;
      targets[i * 3 + 1] = (Math.random() - 0.5) * 3.0;
      targets[i * 3 + 2] = 0;

      randomDirs[i * 3] = (Math.random() - 0.5) * 2;
      randomDirs[i * 3 + 1] = (Math.random() - 0.5) * 2;
      randomDirs[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aTargetPosition', new THREE.BufferAttribute(targets, 3));
    geometry.setAttribute('aRandomDir', new THREE.BufferAttribute(randomDirs, 3));

    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particles = new THREE.Points(geometry, this.particleMaterial);
    this.scene.add(this.particles);
  }

  initDrumCarousel() {
    this.carouselGroup = new THREE.Group();
    this.carouselGroup.position.y = -12; 
    this.scene.add(this.carouselGroup);

    const radius = 3.5;
    const cardCount = PROJECTS.length;
    this.cards = [];

    const cardGeo = new THREE.PlaneGeometry(1.3, 1.9);

    for (let i = 0; i < cardCount; i++) {
      const angle = (i / cardCount) * Math.PI * 2;
      const cardMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(i === 0 ? '#ffc36b' : '#3a241b'),
        side: THREE.DoubleSide
      });
      
      const cardMesh = new THREE.Mesh(cardGeo, cardMat);
      cardMesh.position.x = Math.sin(angle) * radius;
      cardMesh.position.z = Math.cos(angle) * radius;
      cardMesh.rotation.y = angle;

      this.carouselGroup.add(cardMesh);
      this.cards.push({ mesh: cardMesh, angle, data: PROJECTS[i] });
    }
  }

  addEventListeners() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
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

    // Chips selector logic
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

    this.scrollProgress += (this.targetScroll - this.scrollProgress) * 0.1;
    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.08;
    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.08;

    const introProgress = Math.min(time / 4.0, 1.0);
    this.particleMaterial.uniforms.uProgress.value = introProgress;
    this.particleMaterial.uniforms.uTime.value = time;

    this.camera.position.x = this.mouse.x * 0.25;
    this.camera.position.y = this.mouse.y * 0.25;

    // Transition Hero -> Work Drum
    if (this.scrollProgress > 0.05 && this.scrollProgress < 0.3) {
      const t = (this.scrollProgress - 0.05) / 0.25;
      this.carouselGroup.position.y = THREE.MathUtils.lerp(-12, 0, t);
      this.particles.position.y = THREE.MathUtils.lerp(0, 12, t);
      this.particles.scale.setScalar(1 - t * 0.5);
    }

    // Drum Rotation
    if (this.scrollProgress >= 0.1 && this.scrollProgress <= 0.35) {
      const normScroll = (this.scrollProgress - 0.1) / 0.25;
      this.carouselGroup.rotation.y = -normScroll * Math.PI * 2;

      const targetIndex = Math.floor(normScroll * PROJECTS.length) % PROJECTS.length;
      if (targetIndex !== this.currentProjectIndex && targetIndex >= 0 && targetIndex < PROJECTS.length) {
        this.currentProjectIndex = targetIndex;
        document.getElementById('proj-counter').innerText = `${String(targetIndex + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
        document.getElementById('proj-title').innerText = PROJECTS[targetIndex].title;
        document.getElementById('proj-subtitle').innerText = PROJECTS[targetIndex].sub;
        document.getElementById('progress-thumb').style.width = `${((targetIndex + 1) / PROJECTS.length) * 100}%`;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new PortfolioWebGL();
});