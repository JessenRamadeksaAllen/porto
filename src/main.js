import * as THREE from 'three';
import gsap from 'gsap';
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  volunteering,
} from './data.js';
import './style.css';

const app = document.querySelector('#app');
app.innerHTML = `
  <div class="scene" aria-hidden="true"></div>
  <div class="room-shade" aria-hidden="true"></div>
  <button class="button button-primary light-switch" type="button">Turn on the light</button>
  <div class="room-actions" aria-label="Room actions">
    <button class="button button-primary enter-button" type="button">Enter the screen <span aria-hidden="true">↗</span></button>
    <a class="button button-subtle cv-button" href="/cv.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
  </div>
  <section class="portfolio" aria-live="polite" aria-label="Portfolio"></section>
  <aside class="info-box" aria-label="Portfolio details" aria-modal="true" role="dialog"></aside>`;

const sceneRoot = app.querySelector('.scene');
const lightSwitch = app.querySelector('.light-switch');
const roomActions = app.querySelector('.room-actions');
const portfolio = app.querySelector('.portfolio');
const infoBox = app.querySelector('.info-box');
const mobileQuery = matchMedia('(max-width: 700px)');
const reducedMotionQuery = matchMedia('(prefers-reduced-motion: reduce)');
let isMobile = mobileQuery.matches;
let reduceMotion = reducedMotionQuery.matches;
let isLit = false;
let currentScreen = 'room';
let currentIndex = -1;
let activeDeskBox = '';

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.25 : 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.13;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.VSMShadowMap;
sceneRoot.append(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101a20');
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
const cameraState = { x: 0, y: 4.7, z: 12, tx: 0, ty: 2.45, tz: -0.5 };
const roomCamera = { ...cameraState };

const moonlight = new THREE.DirectionalLight('#b7c8c2', 1.15);
moonlight.position.set(-4.2, 6.5, 1.8);
moonlight.castShadow = true;
moonlight.shadow.mapSize.set(1024, 1024);
moonlight.shadow.camera.left = -9;
moonlight.shadow.camera.right = 9;
moonlight.shadow.camera.top = 8;
moonlight.shadow.camera.bottom = -6;
moonlight.shadow.bias = -0.001;
scene.add(moonlight);
const ambient = new THREE.HemisphereLight('#d5d4bd', '#24333a', 0.48);
scene.add(ambient);

function makeBox(parent, width, height, depth, color, x, y, z, options = {}) {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.78,
    metalness: options.metalness ?? 0.02,
    emissive: options.emissive ?? '#000000',
    emissiveIntensity: options.emissiveIntensity ?? 0,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  parent.add(mesh);
  return mesh;
}

function makeSphere(parent, color, x, y, z, scale, emissive = '#000000') {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 18, 14),
    new THREE.MeshStandardMaterial({ color, roughness: 0.82, emissive, emissiveIntensity: 0.1 }),
  );
  mesh.position.set(x, y, z);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeCylinder(parent, color, radiusTop, radiusBottom, height, x, y, z, segments = 20) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
    new THREE.MeshStandardMaterial({ color, roughness: 0.78 }),
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const wood = '#624632';
const lightWood = '#896347';

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(14, 12),
  new THREE.MeshStandardMaterial({ color: '#3a3028', roughness: 0.96 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.12;
floor.receiveShadow = true;
scene.add(floor);
makeBox(scene, 14, 7, 0.2, '#4b4035', 0, 3.38, -5.42, { roughness: 0.95 });
makeBox(scene, 0.2, 7, 12, '#3c342d', -7, 3.38, 0, { roughness: 0.95 });
makeBox(scene, 0.2, 7, 12, '#463a30', 7, 3.38, 0, { roughness: 0.95 });

const rug = new THREE.Mesh(
  new THREE.CircleGeometry(2.45, 56),
  new THREE.MeshStandardMaterial({ color: '#354345', roughness: 0.98 }),
);
rug.rotation.x = -Math.PI / 2;
rug.position.set(-0.25, 0.008, 2.25);
rug.receiveShadow = true;
scene.add(rug);
const rugBorder = new THREE.Mesh(
  new THREE.RingGeometry(2.18, 2.23, 56),
  new THREE.MeshStandardMaterial({ color: '#9a7956', roughness: 0.92, side: THREE.DoubleSide }),
);
rugBorder.rotation.x = -Math.PI / 2;
rugBorder.position.set(-0.25, 0.018, 2.25);
scene.add(rugBorder);

// Night window, city silhouettes, and curtains.
makeBox(scene, 2.94, 2.18, 0.1, '#281f19', -3.72, 4.05, -5.24);
makeBox(scene, 2.68, 1.93, 0.04, '#203b48', -3.72, 4.05, -5.15, {
  emissive: '#213943',
  emissiveIntensity: 0.25,
});
makeBox(scene, 0.09, 2.05, 0.11, '#8a6c4e', -3.72, 4.05, -5.08);
makeBox(scene, 2.78, 0.08, 0.11, '#8a6c4e', -3.72, 4.05, -5.08);
makeBox(scene, 0.07, 2, 0.08, '#806246', -4.61, 4.05, -5.04);
makeBox(scene, 0.07, 2, 0.08, '#806246', -2.83, 4.05, -5.04);
const city = [
  [-4.62, 3.65, 0.33, 0.9],
  [-4.18, 3.75, 0.42, 1.1],
  [-3.66, 3.58, 0.45, 0.72],
  [-3.14, 3.69, 0.38, 0.94],
  [-2.84, 3.62, 0.28, 0.78],
];
for (const [x, y, width, height] of city) {
  makeBox(scene, width, height, 0.04, '#192b35', x, y + height / 2, -5.01, {
    emissive: '#172d35',
    emissiveIntensity: 0.16,
    castShadow: false,
  });
}
makeSphere(scene, '#d6d0b1', -4.52, 4.55, -4.98, [0.19, 0.19, 0.07], '#c4b989');
makeBox(scene, 0.58, 2.6, 0.12, '#5c4d3e', -5.39, 3.95, -5.05, { roughness: 0.94 });
makeBox(scene, 0.58, 2.6, 0.12, '#5c4d3e', -2.05, 3.95, -5.05, { roughness: 0.94 });
makeBox(scene, 0.12, 0.12, 3.45, '#a4815b', -3.72, 5.29, -5.06);

// Framed prints and a book shelf.
for (const [x, y, width, height, artColor] of [
  [-0.9, 4.35, 1.0, 0.84, '#729c92'],
  [0.43, 4.35, 0.8, 0.84, '#d2bd94'],
]) {
  makeBox(scene, width + 0.12, height + 0.12, 0.1, '#806448', x, y, -5.18);
  makeBox(scene, width, height, 0.035, artColor, x, y, -5.105, {
    emissive: artColor,
    emissiveIntensity: 0.08,
    castShadow: false,
  });
  makeSphere(scene, '#e1c993', x - 0.17, y - 0.12, -5.07, [0.16, 0.16, 0.025]);
  makeBox(scene, 0.04, 0.44, 0.025, '#526b64', x + 0.2, y + 0.05, -5.07, { castShadow: false });
}
makeBox(scene, 3.25, 0.17, 0.45, '#76563c', 3.15, 4.55, -5.03);
makeBox(scene, 0.16, 0.58, 0.22, '#755a41', 1.95, 4.18, -5.06);
makeBox(scene, 0.16, 0.58, 0.22, '#755a41', 4.35, 4.18, -5.06);
for (const [index, color] of ['#506c67', '#a88a5f', '#7d5540', '#b8aa87', '#536c75', '#8e6e4b'].entries()) {
  const height = 0.52 + (index % 3) * 0.1;
  makeBox(scene, 0.19, height, 0.27, color, 2.05 + index * 0.25, 4.55 + height / 2 + 0.09, -5.02, {
    roughness: 0.82,
  });
}

// Desk, turned legs, and chair.
makeBox(scene, 7.7, 0.2, 3.25, lightWood, 0, 2.05, -0.48, { roughness: 0.42 });
makeBox(scene, 7.54, 0.055, 3.08, '#9a7452', 0, 2.18, -0.48, { roughness: 0.4 });
for (const [x, z] of [[-3.42, -1.72], [3.42, -1.72], [-3.42, 0.71], [3.42, 0.71]]) {
  makeBox(scene, 0.17, 2.12, 0.17, wood, x, 0.94, z, { roughness: 0.55 });
}
makeBox(scene, 1.45, 0.16, 1.34, '#594232', -4.58, 1.08, 1.9);
makeBox(scene, 1.45, 0.18, 0.2, '#70543c', -4.58, 2.02, 2.52);
makeBox(scene, 0.14, 1.18, 0.15, '#594232', -5.2, 1.46, 2.51);
makeBox(scene, 0.14, 1.18, 0.15, '#594232', -3.96, 1.46, 2.51);
for (const x of [-5.13, -4.03]) {
  for (const z of [1.35, 2.42]) makeBox(scene, 0.13, 1.12, 0.13, '#49382b', x, 0.53, z);
}

// Laptop with its own illustrated home screen.
makeBox(scene, 2.64, 0.12, 1.75, '#66736e', 0, 2.27, -0.68, {
  roughness: 0.36,
  metalness: 0.42,
});
makeBox(scene, 2.58, 1.75, 0.13, '#58635f', 0, 3.19, -1.48, {
  roughness: 0.34,
  metalness: 0.42,
});
const screenCanvas = document.createElement('canvas');
screenCanvas.width = 720;
screenCanvas.height = 450;
const screenContext = screenCanvas.getContext('2d');
const screenTexture = new THREE.CanvasTexture(screenCanvas);
screenTexture.colorSpace = THREE.SRGBColorSpace;

function drawLaptopHome(photo) {
  screenContext.fillStyle = '#12242d';
  screenContext.fillRect(0, 0, 720, 450);
  screenContext.fillStyle = '#1a343b';
  screenContext.fillRect(0, 0, 720, 450);
  screenContext.fillStyle = '#8bb6a5';
  screenContext.fillRect(52, 56, 5, 338);
  screenContext.strokeStyle = '#b7c8a9';
  screenContext.lineWidth = 8;
  screenContext.beginPath();
  screenContext.arc(186, 218, 91, 0, Math.PI * 2);
  screenContext.stroke();
  screenContext.save();
  screenContext.beginPath();
  screenContext.arc(186, 218, 84, 0, Math.PI * 2);
  screenContext.clip();
  if (photo?.complete && photo.naturalWidth) {
    const scale = Math.max(168 / photo.naturalWidth, 168 / photo.naturalHeight);
    const width = photo.naturalWidth * scale;
    const height = photo.naturalHeight * scale;
    screenContext.drawImage(photo, 186 - width / 2, 218 - height / 2, width, height);
  } else {
    screenContext.fillStyle = '#315149';
    screenContext.fillRect(100, 132, 172, 172);
    screenContext.fillStyle = '#e8e0cb';
    screenContext.font = '600 72px Manrope, sans-serif';
    screenContext.textAlign = 'center';
    screenContext.textBaseline = 'middle';
    screenContext.fillText('JA', 186, 218);
  }
  screenContext.restore();
  screenContext.fillStyle = '#e7e1d0';
  screenContext.textAlign = 'left';
  screenContext.textBaseline = 'alphabetic';
  screenContext.font = '600 38px Manrope, sans-serif';
  screenContext.fillText(profile.name, 324, 196, 350);
  screenContext.fillStyle = '#b7c8b7';
  screenContext.font = '24px DM Sans, sans-serif';
  screenContext.fillText(profile.role, 326, 239, 340);
  screenContext.fillStyle = '#d2ad71';
  screenContext.font = '16px DM Sans, sans-serif';
  screenContext.fillText('CREATIVE TECHNOLOGY  /  GENERATIVE AI', 326, 292);
  screenContext.fillStyle = '#9fb9a9';
  screenContext.fillRect(326, 326, 126, 4);
  screenTexture.needsUpdate = true;
}

drawLaptopHome();
const portrait = new Image();
portrait.onload = () => drawLaptopHome(portrait);
portrait.src = '/foto.jpg';
const laptopDisplay = new THREE.Mesh(
  new THREE.PlaneGeometry(2.38, 1.49),
  new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false }),
);
laptopDisplay.position.set(0, 3.19, -1.407);
scene.add(laptopDisplay);
for (let row = 0; row < 4; row++) {
  for (let column = 0; column < 12; column++) {
    makeBox(scene, 0.145, 0.025, 0.13, '#45514d', -0.89 + column * 0.162, 2.345, -1.34 + row * 0.17, {
      castShadow: false,
    });
  }
}
makeBox(scene, 0.65, 0.035, 0.3, '#59635e', 0, 2.345, -0.45, { castShadow: false });

// A stack of books beside the computer.
makeBox(scene, 1.18, 0.18, 0.92, '#516c68', -2.45, 2.3, -0.66);
makeBox(scene, 1.08, 0.17, 0.84, '#a3865d', -2.38, 2.475, -0.62);
makeBox(scene, 0.99, 0.17, 0.78, '#6d4d38', -2.42, 2.645, -0.65);
makeBox(scene, 1.1, 0.035, 0.86, '#d0bd91', -2.42, 2.73, -0.65, { castShadow: false });

// Warm desk lamp.
makeCylinder(scene, '#7b5d40', 0.35, 0.42, 0.12, 3.14, 2.27, -1.5);
makeCylinder(scene, '#937856', 0.075, 0.1, 1.08, 3.14, 2.84, -1.5);
const lampShade = new THREE.Mesh(
  new THREE.CylinderGeometry(0.27, 0.52, 0.46, 28, 1, true),
  new THREE.MeshStandardMaterial({
    color: '#b59a6d',
    emissive: '#d8a85f',
    emissiveIntensity: 0.05,
    side: THREE.DoubleSide,
    roughness: 0.5,
  }),
);
lampShade.position.set(3.14, 3.51, -1.5);
scene.add(lampShade);
const lamp = new THREE.PointLight('#ffd18a', 0, 15, 1.6);
lamp.position.set(3.14, 3.3, -1.5);
lamp.castShadow = false;
lamp.shadow.mapSize.set(768, 768);
scene.add(lamp);

// Potted plant in the far corner.
makeCylinder(scene, '#9a7750', 0.34, 0.27, 0.48, 5.45, 0.24, -3.22, 24);
makeCylinder(scene, '#534534', 0.37, 0.36, 0.07, 5.45, 0.5, -3.22, 24);
makeCylinder(scene, '#7d6849', 0.035, 0.045, 1.3, 5.45, 1.13, -3.22, 12);
for (const [x, y, z, sx, sy, sz] of [
  [5.02, 1.53, -3.22, 0.27, 0.58, 0.17],
  [5.87, 1.62, -3.2, 0.25, 0.64, 0.18],
  [5.45, 1.85, -3.18, 0.23, 0.68, 0.17],
  [5.12, 1.92, -3.22, 0.21, 0.55, 0.15],
  [5.78, 2.02, -3.22, 0.22, 0.58, 0.16],
]) {
  makeSphere(scene, '#4d7563', x, y, z, [sx, sy, sz]);
}

// Contact phone, face-up on the desktop until selected.
const phone = new THREE.Group();
phone.position.set(2.28, 2.25, 0.12);
scene.add(phone);
makeBox(phone, 0.51, 0.07, 0.86, '#24343a', 0, 0, 0, {
  roughness: 0.4,
  metalness: 0.35,
});
const phoneCanvas = document.createElement('canvas');
phoneCanvas.width = 360;
phoneCanvas.height = 640;
const phoneContext = phoneCanvas.getContext('2d');
phoneContext.fillStyle = '#15272e';
phoneContext.fillRect(0, 0, phoneCanvas.width, phoneCanvas.height);
phoneContext.fillStyle = '#8eb4a3';
phoneContext.fillRect(30, 42, 300, 5);
phoneContext.fillStyle = '#e9e0ca';
phoneContext.textAlign = 'center';
phoneContext.font = '600 29px sans-serif';
phoneContext.fillText("LET'S TALK", 180, 122);
phoneContext.font = '20px sans-serif';
phoneContext.fillText(profile.email, 180, 218);
phoneContext.font = '18px sans-serif';
phoneContext.fillText('LinkedIn', 180, 302);
phoneContext.font = '16px sans-serif';
phoneContext.fillText('linkedin.com/in/', 180, 344);
phoneContext.fillText('jessenallen/', 180, 371);
phoneContext.fillStyle = '#d6b378';
phoneContext.beginPath();
phoneContext.arc(180, 482, 34, 0, Math.PI * 2);
phoneContext.fill();
phoneContext.fillStyle = '#15272e';
phoneContext.font = '600 24px sans-serif';
phoneContext.fillText('JA', 180, 490);
const phoneTexture = new THREE.CanvasTexture(phoneCanvas);
phoneTexture.colorSpace = THREE.SRGBColorSpace;
const phoneScreenMaterial = new THREE.MeshStandardMaterial({
  color: '#111b20',
  roughness: 0.25,
  metalness: 0.18,
  emissive: '#000000',
});
const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.76), phoneScreenMaterial);
phoneScreen.rotation.x = -Math.PI / 2;
phoneScreen.position.set(0, 0.037, 0);
phone.add(phoneScreen);
makeBox(phone, 0.08, 0.012, 0.016, '#687a76', 0, 0.04, -0.34, { castShadow: false });

const particleCount = isMobile ? 115 : 290;
const particlePositions = new Float32Array(particleCount * 3);
const particleTargets = new Float32Array(particleCount * 3);
for (let index = 0; index < particleCount; index++) {
  const offset = index * 3;
  const angle = Math.random() * Math.PI * 2;
  const radius = 0.8 + Math.random() * 2.2;
  particlePositions[offset] = 0;
  particlePositions[offset + 1] = 3.2;
  particlePositions[offset + 2] = -1.3;
  particleTargets[offset] = Math.cos(angle) * radius;
  particleTargets[offset + 1] = 3.2 + Math.sin(angle) * radius;
  particleTargets[offset + 2] = -1.3 + (Math.random() - 0.5);
}
const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
const particleMaterial = new THREE.PointsMaterial({
  color: '#9ab9a8',
  size: isMobile ? 0.035 : 0.046,
  transparent: true,
  opacity: 0,
  depthWrite: false,
});
const particles = new THREE.Points(particleGeometry, particleMaterial);
particles.visible = false;
scene.add(particles);

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function imageCard(folder, filename, alt, className) {
  if (!filename) {
    return `<div class="${className} image-placeholder"><span aria-hidden="true">${escapeHtml(alt)}</span></div>`;
  }
  const path = `/${folder}/${encodeURIComponent(filename)}`;
  return `<div class="${className} image-placeholder"><span aria-hidden="true">${escapeHtml(alt)}</span><img src="${path}" alt="${escapeHtml(alt)}" loading="lazy" onerror="this.remove()"></div>`;
}

function renderExperience() {
  return `<div class="timeline">${experience.map((job, index) => `
    <details class="timeline-item glass-card" ${index === 0 ? 'open' : ''}>
      <summary>
        ${imageCard('logos', job.logo, job.company || job.role, 'company-logo')}
        <span class="timeline-heading"><strong>${escapeHtml(job.role)}</strong><span>${job.company ? `${escapeHtml(job.company)} · ` : ''}${escapeHtml(job.dates)}${job.location ? ` · ${escapeHtml(job.location)}` : ''}</span></span>
        <span class="expand-mark" aria-hidden="true">+</span>
      </summary>
      <ul>${job.details.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
    </details>`).join('')}</div>`;
}

function renderProjects() {
  return `<div class="project-grid">${projects.map((project, index) => `
    <article class="project-card glass-card">
      ${imageCard('projects', project.image, project.name, 'project-image')}
      <div class="project-copy">
        <span class="eyebrow">${escapeHtml(project.dates)}</span>
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <button class="text-button" type="button" data-project="${index}">Explore details <span aria-hidden="true">↗</span></button>
      </div>
    </article>`).join('')}</div>`;
}

function renderSectionContent(section) {
  switch (section) {
    case 'About':
      return `<div class="about-layout glass-card"><span class="about-mark" aria-hidden="true">A</span><p class="lead">${escapeHtml(profile.about)}</p></div>`;
    case 'Education':
      return `<article class="education-card glass-card">
        ${imageCard('logos', 'unila.png', education.institution, 'education-logo')}
        <div><span class="eyebrow">${escapeHtml(education.dates)}</span><h3>${escapeHtml(education.institution)}</h3><p>${escapeHtml(education.degree)}</p><p class="gpa">GPA <strong>${escapeHtml(education.gpa)}</strong></p>
        <ul class="highlight-list">${education.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
      </article>`;
    case 'Experience':
      return renderExperience();
    case 'Projects':
      return renderProjects();
    case 'Volunteering':
      return `<div class="volunteer-grid">${volunteering.map(item => `
        <article class="glass-card volunteer-card"><span class="eyebrow">${escapeHtml(item.dates)}</span><h3>${escapeHtml(item.role)}</h3><p class="muted">${escapeHtml(item.organization)}</p><p>${escapeHtml(item.details)}</p></article>`).join('')}</div>`;
    case 'Skills':
      return `<div class="skills-panel glass-card"><div class="skill-chips">${skills.map(skill => `<span>${escapeHtml(skill)}</span>`).join('')}</div><div class="certifications"><span class="eyebrow">Certifications</span><div>${certifications.map(item => `<span class="certification">${escapeHtml(item)}</span>`).join('')}</div></div></div>`;
    case 'Contact':
      return `<div class="contact-panel glass-card"><span class="eyebrow">Contact</span><a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)} <span aria-hidden="true">↗</span></a><a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>`;
    default:
      return '';
  }
}

const sectionNames = ['About', 'Education', 'Experience', 'Projects', 'Volunteering', 'Skills', 'Contact'];

function drawHeroPhoto() {
  return `<div class="hero-portrait image-placeholder"><span aria-hidden="true">Photo</span><img src="/foto.jpg" alt="${escapeHtml(profile.name)}" onerror="this.remove()"></div>`;
}

function renderHero() {
  return `<div class="hero-screen">
    ${drawHeroPhoto()}
    <div class="hero-copy"><span class="eyebrow">AI Prompter · Creative Technology</span><h1>${escapeHtml(profile.name)}</h1><p>${escapeHtml(profile.role)}</p></div>
  </div>`;
}

function renderPortfolio(index) {
  currentScreen = 'portfolio';
  currentIndex = index;
  const isHero = index === -1;
  portfolio.innerHTML = `
    <div class="portfolio-frame">
      <header class="portfolio-header"><a class="wordmark" href="#" data-action="room" aria-label="Return to room">JA<span>.</span></a><span class="header-note">${isHero ? 'Portfolio' : `Portfolio / 0${index + 1}`}</span><button class="icon-button" type="button" aria-label="Close portfolio" data-action="room">×</button></header>
      <div class="screen-content ${isHero ? 'hero-content' : ''}">
        ${isHero ? renderHero() : `<div class="section-heading"><span class="eyebrow">0${index + 1} / 07</span><h2>${sectionNames[index]}</h2></div><div class="section-body">${renderSectionContent(sectionNames[index])}</div>`}
      </div>
      <nav class="screen-nav" aria-label="Portfolio navigation">
        <button class="nav-button" type="button" data-action="prev" ${isHero ? 'disabled' : ''}><span aria-hidden="true">←</span> Prev</button>
        <span class="nav-count">${isHero ? 'INTRO' : `0${index + 1} — 07`}</span>
        <button class="nav-button" type="button" data-action="next" ${!isHero && index === sectionNames.length - 1 ? 'disabled' : ''}>${isHero ? 'Explore' : 'Next'} <span aria-hidden="true">→</span></button>
      </nav>
    </div>`;
  portfolio.classList.add('is-visible');
  portfolio.scrollTop = 0;
  portfolio.querySelector('.screen-content').scrollTop = 0;
}

function cameraTo(target, duration = 1.5) {
  return gsap.to(cameraState, {
    ...target,
    duration: reduceMotion ? 0.01 : duration,
    ease: 'power3.inOut',
    overwrite: true,
  });
}

const deskFocus = {
  projects: { x: 0, y: 4.15, z: 5.7, tx: 0, ty: 3.05, tz: -1.15 },
  experience: { x: -2.35, y: 3.45, z: 4.5, tx: -2.35, ty: 2.48, tz: -0.62 },
  contact: { x: 2.28, y: 3.1, z: 4.2, tx: 2.28, ty: 2.66, tz: 0.12 },
};

const deskLabels = [
  { key: 'projects', text: '💻 Projects', point: new THREE.Vector3(0, 4.15, -1.1) },
  { key: 'experience', text: '📚 Experience', point: new THREE.Vector3(-2.45, 3.3, -0.55) },
  { key: 'contact', text: '📱 Contact', point: new THREE.Vector3(2.28, 3.1, 0.1) },
].map(({ key, text, point }) => {
  const button = document.createElement('button');
  button.className = 'object-label';
  button.type = 'button';
  button.textContent = text;
  button.dataset.box = key;
  button.addEventListener('click', () => openDeskBox(key));
  app.appendChild(button);
  return { button, point };
});

function showRoom() {
  currentScreen = 'room';
  currentIndex = -1;
  activeDeskBox = '';
  portfolio.classList.remove('is-visible');
  infoBox.classList.remove('is-visible');
  infoBox.innerHTML = '';
  roomActions.classList.add('is-visible');
  gsap.to(phone.rotation, { x: 0, duration: reduceMotion ? 0.01 : 0.45, ease: 'power2.inOut' });
  gsap.to(phone.position, { y: 2.25, duration: reduceMotion ? 0.01 : 0.45, ease: 'power2.inOut' });
  phoneScreenMaterial.map = null;
  phoneScreenMaterial.color.set('#111b20');
  phoneScreenMaterial.emissive.set('#000000');
  phoneScreenMaterial.needsUpdate = true;
  cameraTo(roomCamera, 1.35);
}

function openProject(index) {
  const project = projects[index];
  if (!project) return;
  infoBox.innerHTML = `<button class="icon-button box-close" type="button" aria-label="Close details" data-action="close-box">×</button>
    ${imageCard('projects', project.image, project.name, 'project-detail-image')}
    <span class="eyebrow">${escapeHtml(project.dates)}</span><h2>${escapeHtml(project.name)}</h2><p>${escapeHtml(project.description)}</p>
    ${project.technologies ? `<p class="detail-tech">${escapeHtml(project.technologies)}</p>` : ''}
    ${project.link ? `<a class="button button-primary project-link" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">View project ↗</a>` : ''}`;
  infoBox.classList.add('is-visible');
}

function openDeskBox(section) {
  if (!isLit || currentScreen !== 'room') return;
  currentScreen = 'box';
  activeDeskBox = section;
  infoBox.innerHTML = `<button class="icon-button box-close" type="button" aria-label="Close and return to desk" data-action="close-box">×</button><span class="eyebrow">From the desk</span><h2>${section === 'experience' ? 'Experience' : section === 'contact' ? 'Contact' : 'Projects'}</h2><div class="box-content">${renderSectionContent(section === 'experience' ? 'Experience' : section === 'contact' ? 'Contact' : 'Projects')}</div>`;
  infoBox.classList.add('is-visible');
  cameraTo(deskFocus[section], 1.35);
  if (section === 'contact') {
    phoneScreenMaterial.map = phoneTexture;
    phoneScreenMaterial.color.set('#ffffff');
    phoneScreenMaterial.emissive.set('#39594b');
    phoneScreenMaterial.emissiveIntensity = 0.32;
    phoneScreenMaterial.needsUpdate = true;
    gsap.to(phone.rotation, { x: Math.PI / 2, duration: reduceMotion ? 0.01 : 0.65, ease: 'power2.inOut' });
    gsap.to(phone.position, { y: 2.68, duration: reduceMotion ? 0.01 : 0.65, ease: 'power2.inOut' });
  }
}

function closeDeskBox() {
  if (currentScreen !== 'box') return;
  const phoneWasOpen = activeDeskBox === 'contact';
  currentScreen = 'room';
  activeDeskBox = '';
  infoBox.classList.remove('is-visible');
  infoBox.innerHTML = '';
  if (phoneWasOpen) {
    gsap.to(phone.rotation, { x: 0, duration: reduceMotion ? 0.01 : 0.5, ease: 'power2.inOut' });
    gsap.to(phone.position, { y: 2.25, duration: reduceMotion ? 0.01 : 0.5, ease: 'power2.inOut' });
    phoneScreenMaterial.map = null;
    phoneScreenMaterial.color.set('#111b20');
    phoneScreenMaterial.emissive.set('#000000');
    phoneScreenMaterial.needsUpdate = true;
  }
  cameraTo(roomCamera, 1.35);
}

lightSwitch.addEventListener('click', () => {
  if (isLit) return;
  lightSwitch.disabled = true;
  const flicker = gsap.timeline({
    onComplete: () => {
      isLit = true;
      app.classList.add('room-lit');
      lightSwitch.classList.add('is-hidden');
      roomActions.classList.add('is-visible');
    },
  });
  if (reduceMotion) {
    flicker.to(lamp, { intensity: 30, duration: 0.01 }, 0);
    flicker.to(ambient, { intensity: 1.05, duration: 0.01 }, 0);
  } else {
    [6, 1, 17, 4, 25, 12, 34].forEach((value, index) => {
      flicker.to(lamp, { intensity: value, duration: index === 6 ? 0.38 : 0.1 }, index * 0.14);
    });
    flicker.to(ambient, { intensity: 0.82, duration: 0.95, ease: 'power2.out' }, 0.45);
    flicker.to(lampShade.material, { emissiveIntensity: 0.7, duration: 0.8 }, 0.5);
  }
});

app.addEventListener('click', event => {
  const target = event.target.closest('button, a');
  if (!target) return;

  if (target.matches('[data-project]')) {
    openProject(Number(target.dataset.project));
  } else if (target.matches('[data-action="close-box"]')) {
    if (currentScreen === 'box') closeDeskBox();
    else {
      infoBox.classList.remove('is-visible');
      infoBox.innerHTML = '';
    }
  } else if (target.matches('[data-action="room"]')) {
    showRoom();
  } else if (target.matches('[data-action="prev"]')) {
    if (currentIndex > 0) renderPortfolio(currentIndex - 1);
  } else if (target.matches('[data-action="next"]')) {
    if (currentIndex === -1) renderPortfolio(0);
    else if (currentIndex < sectionNames.length - 1) renderPortfolio(currentIndex + 1);
  }
});

app.querySelector('.enter-button').addEventListener('click', () => {
  if (currentScreen !== 'room' || !isLit) return;
  currentScreen = 'transition';
  roomActions.classList.remove('is-visible');
  const transition = gsap.timeline({
    onComplete: () => {
      particles.visible = false;
      particleMaterial.opacity = 0;
      renderPortfolio(-1);
    },
  });
  transition.add(cameraTo({
    x: 0,
    y: 3.2,
    z: 2.1,
    tx: 0,
    ty: 3.19,
    tz: -1.4,
  }, 1.45));
  transition.add(() => {
    particles.visible = true;
    gsap.to(particleMaterial, { opacity: 0.9, duration: 0.15 });
    const positions = particleGeometry.attributes.position.array;
    for (let index = 0; index < particleCount; index++) {
      const offset = index * 3;
      positions[offset] = 0;
      positions[offset + 1] = 3.2;
      positions[offset + 2] = -1.3;
    }
    particleGeometry.attributes.position.needsUpdate = true;
    const progressState = { value: 0 };
    gsap.to(progressState, {
      value: 1,
      duration: reduceMotion ? 0.01 : 0.85,
      ease: 'power2.out',
      onUpdate: () => {
        for (let index = 0; index < particleCount * 3; index++) {
          positions[index] = particleTargets[index] * progressState.value;
        }
        particleGeometry.attributes.position.needsUpdate = true;
      },
    });
  });
});

let pointerX = 0;
let pointerY = 0;
addEventListener('pointermove', event => {
  pointerX = event.clientX / innerWidth - 0.5;
  pointerY = 0.5 - event.clientY / innerHeight;
});

addEventListener('resize', () => {
  isMobile = mobileQuery.matches;
  reduceMotion = reducedMotionQuery.matches;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.25 : 1.75));
});

renderer.setAnimationLoop(() => {
  camera.position.set(
    cameraState.x + (currentScreen === 'room' ? pointerX * 0.12 : 0),
    cameraState.y + (currentScreen === 'room' ? pointerY * 0.07 : 0),
    cameraState.z,
  );
  camera.lookAt(cameraState.tx, cameraState.ty, cameraState.tz);
  for (const { button, point } of deskLabels) {
    const projected = point.clone().project(camera);
    const available = isLit && currentScreen === 'room' && projected.z < 1;
    button.style.display = available ? 'block' : 'none';
    if (available) {
      button.style.left = `${((projected.x + 1) / 2) * innerWidth}px`;
      button.style.top = `${((1 - projected.y) / 2) * innerHeight}px`;
    }
  }
  renderer.render(scene, camera);
});

