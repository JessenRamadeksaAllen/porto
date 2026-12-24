import * as THREE from 'three';
import gsap from 'gsap';
import {
  certifications,
  education,
  experience,
  aiPrompterVideos,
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
    <span class="room-swipe-hint">Swipe around the room</span>
    <button class="button button-primary enter-button" type="button">Enter the screen <span aria-hidden="true">↗</span></button>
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
let projectDetailOpen = false;
let deskBoxMarkup = '';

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
const journeyScene = new THREE.Scene();
journeyScene.background = new THREE.Color('#17252b');
journeyScene.fog = new THREE.Fog('#17252b', 14, 30);
journeyScene.add(new THREE.HemisphereLight('#f0e2bf', '#59675a', 1.3));
const journeyKeyLight = new THREE.DirectionalLight('#f0d7a2', 2.5);
journeyKeyLight.position.set(-3, 7, 5);
journeyScene.add(journeyKeyLight);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
const cameraState = { x: 0, y: 4.7, z: 12, tx: 0, ty: 2.45, tz: -0.5 };
const roomCamera = { ...cameraState };
let activeWorld = null;
let worldDetailsOpen = false;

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
phoneContext.fillStyle = '#10272d';
phoneContext.fillRect(0, 0, phoneCanvas.width, phoneCanvas.height);
phoneContext.fillStyle = '#b2c7af';
phoneContext.beginPath();
phoneContext.roundRect(24, 28, 312, 584, 25);
phoneContext.fill();
phoneContext.fillStyle = '#142e35';
phoneContext.beginPath();
phoneContext.roundRect(31, 35, 298, 570, 20);
phoneContext.fill();
phoneContext.fillStyle = '#e6b76f';
phoneContext.beginPath();
phoneContext.arc(60, 77, 9, 0, Math.PI * 2);
phoneContext.fill();
phoneContext.textAlign = 'left';
phoneContext.fillStyle = '#e0cf9f';
phoneContext.font = '700 15px sans-serif';
phoneContext.fillText('CONTACT CARD', 82, 82);
phoneContext.fillStyle = '#f1ead8';
phoneContext.font = '700 40px sans-serif';
phoneContext.shadowColor = 'rgba(230, 183, 111, 0.36)';
phoneContext.shadowBlur = 12;
phoneContext.fillText("Let's connect", 48, 150);
phoneContext.shadowBlur = 0;
phoneContext.fillStyle = '#a8bdad';
phoneContext.font = '18px sans-serif';
phoneContext.fillText('I would love to hear from you', 52, 180);
phoneContext.fillStyle = '#28463f';
phoneContext.beginPath();
phoneContext.roundRect(46, 210, 268, 136, 17);
phoneContext.fill();
phoneContext.fillStyle = '#c6d1b7';
phoneContext.font = '600 13px sans-serif';
phoneContext.fillText('EMAIL', 64, 242);
phoneContext.fillStyle = '#f1ead8';
phoneContext.font = '17px sans-serif';
phoneContext.fillText(profile.email, 64, 283);
phoneContext.fillStyle = '#31443e';
phoneContext.beginPath();
phoneContext.roundRect(46, 365, 268, 166, 17);
phoneContext.fill();
phoneContext.fillStyle = '#c6d1b7';
phoneContext.font = '600 13px sans-serif';
phoneContext.fillText('LINKEDIN', 64, 397);
phoneContext.fillStyle = '#f1ead8';
phoneContext.font = '17px sans-serif';
phoneContext.fillText('linkedin.com/in/', 64, 437);
phoneContext.fillText('jessenallen/', 64, 463);
phoneContext.fillStyle = '#d6b378';
phoneContext.beginPath();
phoneContext.arc(72, 568, 16, 0, Math.PI * 2);
phoneContext.fill();
phoneContext.fillStyle = '#193038';
phoneContext.textAlign = 'center';
phoneContext.font = '600 12px sans-serif';
phoneContext.fillText('JA', 72, 572);
phoneContext.textAlign = 'left';
phoneContext.fillStyle = '#a8bdad';
phoneContext.font = '13px sans-serif';
phoneContext.fillText('CONTACT', 99, 573);
const phoneTexture = new THREE.CanvasTexture(phoneCanvas);
phoneTexture.colorSpace = THREE.SRGBColorSpace;
const phoneScreenMaterial = new THREE.MeshBasicMaterial({
  color: '#111b20',
  toneMapped: false,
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

function renderExperience(showAllDetails = false) {
  return `<div class="timeline">${experience.map((job, index) => `
    <details class="timeline-item glass-card" ${showAllDetails || index === 0 ? 'open' : ''}>
      <summary>
        ${imageCard('logos', job.logo, job.company || job.role, 'company-logo')}
        <span class="timeline-heading"><strong>${escapeHtml(job.role)}</strong><span>${job.company ? `${escapeHtml(job.company)} · ` : ''}${escapeHtml(job.dates)}${job.location ? ` · ${escapeHtml(job.location)}` : ''}</span></span>
        <span class="expand-mark" aria-hidden="true">+</span>
      </summary>
      <ul>${job.details.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      ${job.socialLink ? `<a class="social-link" href="${escapeHtml(job.socialLink)}" target="_blank" rel="noreferrer">Visit Elevora on Instagram <span aria-hidden="true">↗</span></a>` : ''}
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

function renderVideos() {
  return `<div class="video-section">
    <div class="video-intro"><span class="eyebrow">AI Prompter · Video collection</span></div>
    <div class="video-grid">${aiPrompterVideos.map((video, index) => `
      <article class="video-card glass-card">
        <div class="video-thumb">
          ${imageCard('projects', video.thumbnail, video.thumbnail ? video.title : 'Add thumbnail', 'video-thumbnail')}
          <button class="video-play" type="button" data-video="${index}" aria-label="Open ${escapeHtml(video.title)} details"><span aria-hidden="true">▶</span></button>
          <span class="video-number">VIDEO ${String(index + 1).padStart(2, '0')}</span>
        </div>
        <div class="video-copy"><span class="eyebrow">AI Prompter</span><h3>${escapeHtml(video.title)}</h3><span class="video-note">${video.link ? 'Watch video' : 'Thumbnail and link to be added'}</span></div>
      </article>`).join('')}</div>
  </div>`;
}

function renderSectionContent(section, showAllExperienceDetails = false) {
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
      return renderExperience(showAllExperienceDetails);
    case 'Projects':
      return renderProjects();
    case 'Videos':
      return renderVideos();
    case 'Volunteering':
      return `<div class="volunteer-grid">${volunteering.map(item => `
        <article class="glass-card volunteer-card"><span class="eyebrow">${escapeHtml(item.dates)}</span><h3>${escapeHtml(item.role)}</h3><p class="muted">${escapeHtml(item.organization)}</p><p>${escapeHtml(item.details)}</p></article>`).join('')}</div>`;
    case 'Skills':
      return `<div class="skills-panel glass-card">
        <div class="skill-groups">${skills.map(({ category, items }) => `
          <article class="skill-group">
            <header class="skill-group-heading"><h3>${escapeHtml(category)}</h3><span>${items.length} skills</span></header>
            <div class="skill-chips">${items.map(skill => `<span>${escapeHtml(skill)}</span>`).join('')}</div>
          </article>`).join('')}
        </div>
        <div class="certifications"><span class="eyebrow">Certifications</span><div>${certifications.map(item => `<span class="certification">${escapeHtml(item)}</span>`).join('')}</div></div>
      </div>`;
    case 'Contact':
      return `<div class="contact-panel glass-card"><span class="eyebrow">Contact</span><a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)} <span aria-hidden="true">↗</span></a><a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>`;
    default:
      return '';
  }
}

const sectionNames = ['About', 'Education', 'Experience', 'Projects', 'Videos', 'Volunteering', 'Skills', 'Contact'];

const worldDetails = {
  About: { description: 'Meet the person behind the work.', background: '#344f68', floor: '#bd8b63', accent: '#f2b56b' },
  Education: { description: 'Step into the campus chapter.', background: '#39749a', floor: '#d8b677', accent: '#ffd76f' },
  Experience: { description: 'Explore the places where ideas become work.', background: '#25465b', floor: '#85684f', accent: '#f6c26b', action: 'Enter the city' },
  Projects: { description: 'Enter the workshop where ideas take shape.', background: '#214e66', floor: '#986a4a', accent: '#72e0d0', action: 'Enter the lab' },
  Videos: { description: 'Step into the creative editing suite.', background: '#543c55', floor: '#a76c4c', accent: '#ffa276', action: 'Open the edit suite' },
  Volunteering: { description: 'Meet the communities behind the moments.', background: '#3d6555', floor: '#af8e58', accent: '#d3e87c', action: 'Join the community' },
  Skills: { description: 'Explore the tools and skills in orbit.', background: '#30466f', floor: '#92704b', accent: '#7dded2', action: 'Enter the constellation' },
  Contact: { description: 'A little closer to connecting.', background: '#25616d', floor: '#b58b5e', accent: '#c6f0ca' },
};
const portalSections = new Set(['Experience', 'Projects', 'Videos', 'Volunteering', 'Skills']);
const fullScreenWorldSections = new Set(['Experience', 'Projects', 'Videos', 'Skills']);

function createWorldBase(section) {
  const details = worldDetails[section];
  const group = new THREE.Group();
  const wall = makeBox(group, 16, 8, 0.2, details.background, 2.2, 3.5, -4.3, {
    roughness: 0.96,
    castShadow: false,
  });
  wall.receiveShadow = true;
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 16),
    new THREE.MeshStandardMaterial({ color: details.floor, roughness: 0.94 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(1.7, -0.02, 0);
  floor.receiveShadow = true;
  group.add(floor);
  const accentLight = new THREE.PointLight(details.accent, 6, 12, 2);
  accentLight.position.set(3.8, 4.6, 2.1);
  group.add(accentLight);
  const fillLight = new THREE.PointLight('#b9e8f4', 2.4, 10, 2);
  fillLight.position.set(-1.4, 2.7, -1.2);
  group.add(fillLight);
  journeyScene.add(group);
  return group;
}

function createWorldPerson(parent, x, shirtColor, scale = 1) {
  const person = new THREE.Group();
  person.position.set(x, 0, 0.4);
  person.scale.setScalar(scale);
  makeBox(person, 0.7, 0.78, 0.42, shirtColor, 0, 1.1, 0);
  makeBox(person, 0.2, 0.68, 0.23, '#26363a', -0.19, 0.37, 0.03);
  makeBox(person, 0.2, 0.68, 0.23, '#26363a', 0.19, 0.37, 0.03);
  const leftArm = makeBox(person, 0.18, 0.69, 0.2, shirtColor, -0.47, 1.08, 0.02);
  const rightArm = makeBox(person, 0.18, 0.69, 0.2, shirtColor, 0.47, 1.08, 0.02);
  leftArm.rotation.z = -0.12;
  rightArm.rotation.z = 0.12;
  makeCylinder(person, '#d7b79a', 0.11, 0.11, 0.16, 0, 1.57, 0, 16);
  makeSphere(person, '#d7b79a', 0, 1.87, 0.02, [0.31, 0.35, 0.29]);
  makeSphere(person, '#263137', 0, 2.06, -0.015, [0.31, 0.18, 0.29]);
  makeSphere(person, '#182326', -0.1, 1.9, 0.285, [0.035, 0.035, 0.025]);
  makeSphere(person, '#182326', 0.1, 1.9, 0.285, [0.035, 0.035, 0.025]);
  parent.add(person);
  return person;
}

function createJourneyWorld(section) {
  const details = worldDetails[section];
  const group = createWorldBase(section);
  const animated = [];
  const addFloater = (mesh, phase = animated.length) => {
    animated.push({ mesh, y: mesh.position.y, phase });
    return mesh;
  };
  const moteCount = 46;
  const motePositions = new Float32Array(moteCount * 3);
  for (let index = 0; index < moteCount; index++) {
    const offset = index * 3;
    motePositions[offset] = 0.15 + Math.random() * 5.7;
    motePositions[offset + 1] = 0.3 + Math.random() * 4.4;
    motePositions[offset + 2] = -1.2 + Math.random() * 1.6;
  }
  const moteGeometry = new THREE.BufferGeometry();
  moteGeometry.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const motes = new THREE.Points(
    moteGeometry,
    new THREE.PointsMaterial({
      color: details.accent,
      size: 2,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      sizeAttenuation: true,
    }),
  );
  group.add(motes);
  animated.push({ mesh: motes, y: motes.position.y, phase: 0.8, rotate: true });

  if (section === 'About') {
    makeBox(group, 2.8, 3.8, 0.14, '#8a6c4e', 2.6, 2.05, -2.7);
    makeBox(group, 2.53, 3.52, 0.05, '#1b3035', 2.6, 2.05, -2.59);
    createWorldPerson(group, 2.6, '#819d86', 1.14);
    addFloater(makeSphere(group, details.accent, 4.65, 2.45, -0.1, [0.16, 0.16, 0.16], details.accent));
    addFloater(makeSphere(group, '#d6b378', 4.95, 3.25, -0.5, [0.09, 0.09, 0.09], '#d6b378'));
  } else if (section === 'Education') {
    makeBox(group, 5.2, 2.8, 0.6, '#d0b77e', 2.5, 2.25, -1.5);
    makeBox(group, 5.7, 0.25, 0.85, '#e5cc98', 2.5, 3.67, -1.5);
    makeBox(group, 4.2, 0.46, 0.82, '#a67f53', 2.5, 4.02, -1.5);
    makeBox(group, 3.7, 0.12, 0.7, '#ead8ae', 2.5, 4.31, -1.5);
    for (const x of [0.8, 1.95, 3.1, 4.25]) {
      makeCylinder(group, '#f0e2bf', 0.16, 0.2, 2.55, x, 2.22, -0.98, 20);
      makeBox(group, 0.55, 0.68, 0.07, '#69a0a0', x, 2.72, -1.16, {
        emissive: '#416d68',
        emissiveIntensity: 0.3,
      });
    }
    makeBox(group, 0.9, 1.35, 0.08, '#6d5038', 2.5, 1.55, -1.11);
    makeBox(group, 0.68, 1.05, 0.035, '#d8ba7c', 2.5, 1.55, -1.055);
    makeBox(group, 5.9, 0.2, 1, '#ead8ae', 2.5, 0.65, -0.2);
    makeBox(group, 5.3, 0.2, 0.8, '#c6a66f', 2.5, 0.84, 0.15);
    makeBox(group, 4.7, 0.2, 0.7, '#a67f53', 2.5, 1.03, 0.43);
    makeBox(group, 0.08, 1.05, 0.08, '#8b7050', 5.5, 3.5, -1.16);
    makeBox(group, 0.7, 0.42, 0.05, '#89aa90', 5.9, 3.15, -1.16);
    makeBox(group, 0.7, 0.42, 0.05, '#e6b76f', 5.1, 3.15, -1.16);
  } else if (section === 'Experience') {
    const towers = [
      [0.6, 2.8, 0.95, '#79958a'],
      [1.65, 4.05, 1.05, '#6e9a98'],
      [2.85, 5.05, 1.45, '#b08b5f'],
      [4.25, 3.55, 1.05, '#668580'],
      [5.35, 4.35, 0.9, '#8aa295'],
    ];
    for (const [x, height, width, color] of towers) {
      makeBox(group, width, height, 0.72, color, x, height / 2, -1.55, { roughness: 0.58 });
      const floors = Math.floor(height / 0.52);
      for (let floor = 0; floor < floors; floor++) {
        const y = 0.34 + floor * 0.52;
        const windowCount = Math.max(2, Math.floor(width / 0.28));
        for (let window = 0; window < windowCount; window++) {
          const xOffset = (window - (windowCount - 1) / 2) * 0.24;
          makeBox(group, 0.12, 0.2, 0.035, floor % 3 === 0 ? '#f0cf85' : '#9fc4b4',
            x + xOffset, y, -1.17, {
              emissive: floor % 3 === 0 ? '#a98148' : '#588477',
              emissiveIntensity: 0.45,
              castShadow: false,
            });
        }
      }
    }
    makeBox(group, 1.35, 0.16, 1, '#d3af72', 2.85, 0.08, -0.18, {
      emissive: '#9a7447',
      emissiveIntensity: 0.4,
    });
    makeBox(group, 0.75, 0.85, 0.12, '#e8d2a3', 2.85, 0.5, -0.55);
    makeBox(group, 0.45, 0.58, 0.035, '#517d78', 2.85, 0.52, -0.47, {
      emissive: '#47756f',
      emissiveIntensity: 0.42,
    });
    makeBox(group, 0.1, 0.8, 0.1, '#9a7951', 2.85, 0.4, 0.32);
    makeBox(group, 1.25, 0.035, 0.08, '#e8c47c', 2.85, 0.03, 0.35, {
      emissive: '#e8c47c',
      emissiveIntensity: 0.55,
      castShadow: false,
    });
    const towerGate = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.045, 10, 48),
      new THREE.MeshStandardMaterial({ color: '#e8c47c', emissive: '#d8a85f', emissiveIntensity: 0.5 }),
    );
    towerGate.position.set(2.85, 2.25, -0.75);
    group.add(towerGate);
  } else if (section === 'Projects') {
    makeBox(group, 3.65, 0.18, 1.35, '#8a6948', 2.7, 1.35, 0.2);
    for (const x of [1.15, 4.25]) makeBox(group, 0.15, 1.2, 0.15, '#604a35', x, 0.72, 0.45);
    makeBox(group, 3.1, 2.05, 0.18, '#b18e5e', 2.7, 2.95, -0.45);
    makeBox(group, 2.85, 1.79, 0.05, '#14252b', 2.7, 2.95, -0.33, {
      emissive: '#17353a',
      emissiveIntensity: 0.45,
    });
    for (const [x, y] of [[1.75, 3.3], [2.65, 2.65], [3.6, 3.3], [2.55, 3.48]]) {
      addFloater(makeSphere(group, details.accent, x, y, -0.22, [0.13, 0.13, 0.13], details.accent));
    }
    makeCylinder(group, '#829f8d', 0.025, 0.025, 1.02, 2.2, 3.12, -0.19, 8);
    makeCylinder(group, '#d6b378', 0.025, 0.025, 1.12, 3.15, 3.12, -0.19, 8);
    makeBox(group, 0.72, 0.95, 0.64, '#526b65', 4.65, 0.55, 0.12, { roughness: 0.48 });
    makeBox(group, 0.56, 0.1, 0.025, '#d6b378', 4.65, 0.72, 0.45, {
      emissive: '#d6b378',
      emissiveIntensity: 0.45,
      castShadow: false,
    });
    makeBox(group, 0.78, 0.06, 0.3, '#d3bd91', 1.0, 1.48, 0.28);
    for (let key = 0; key < 6; key++) {
      makeBox(group, 0.08, 0.025, 0.08, '#607f76', 0.72 + key * 0.1, 1.52, 0.34, { castShadow: false });
    }
    for (const [x, color] of [[0.55, '#79a7a0'], [0.75, '#d6b378'], [0.95, '#93b597']]) {
      makeCylinder(group, color, 0.08, 0.11, 0.38, x, 0.55, 0.2, 12);
      makeCylinder(group, '#e3d3b2', 0.05, 0.08, 0.24, x, 0.86, 0.2, 12);
    }
  } else if (section === 'Videos') {
    makeBox(group, 4.6, 2.6, 0.18, '#a4855d', 2.6, 2.8, -0.8);
    makeBox(group, 4.28, 2.28, 0.05, '#19292f', 2.6, 2.8, -0.68, {
      emissive: '#20383c',
      emissiveIntensity: 0.38,
    });
    for (let index = 0; index < 5; index++) {
      makeBox(group, 0.46, 1.1 + (index % 2) * 0.35, 0.025,
        ['#8cae9a', '#d2ad71', '#6f8f90', '#b08a5a', '#9caa91'][index],
        1.15 + index * 0.7, 2.46 + (index % 2) * 0.16, -0.61, { castShadow: false });
    }
    for (const y of [0.65, 0.89, 1.13]) {
      makeBox(group, 4.7, 0.08, 0.14, '#374449', 2.6, y, 0.55);
      for (let index = 0; index < 8; index++) {
        makeBox(group, 0.36, 0.045, 0.16, index % 2 ? '#829f8d' : '#c29c61',
          0.55 + index * 0.58, y + 0.08, 0.54, { castShadow: false });
      }
    }
    makeBox(group, 0.95, 0.58, 0.18, '#b17d4d', 4.85, 1.65, 0.45);
    makeBox(group, 0.8, 0.12, 0.2, '#1c282b', 4.85, 1.99, 0.45);
    makeCylinder(group, '#5b4a3b', 0.22, 0.26, 0.12, 0.65, 0.08, 0.7, 18);
    for (const [x, z] of [[0.38, 0.9], [0.92, 0.9], [0.65, 0.35]]) {
      const tripodLeg = makeCylinder(group, '#8e7655', 0.035, 0.045, 1.05, x, 0.57, z, 10);
      tripodLeg.rotation.x = z < 0.5 ? 0.18 : -0.12;
    }
    makeBox(group, 0.8, 0.52, 0.48, '#26383b', 0.65, 1.35, 0.7, { roughness: 0.42, metalness: 0.26 });
    const cameraLens = makeCylinder(group, '#91b4a4', 0.17, 0.17, 0.22, 0.65, 1.36, 0.96, 20);
    cameraLens.rotation.x = Math.PI / 2;
    makeBox(group, 0.96, 0.12, 0.24, '#d0aa70', 4.85, 2.02, 0.45);
  } else if (section === 'Volunteering') {
    makeCylinder(group, '#8c6b49', 1.05, 1.05, 0.2, 2.7, 0.82, 0.3, 32);
    makeCylinder(group, '#634a35', 0.24, 0.32, 0.72, 2.7, 0.35, 0.3, 20);
    createWorldPerson(group, 0.95, '#859a7f', 0.78);
    createWorldPerson(group, 2.55, '#b88e5e', 0.78);
    createWorldPerson(group, 4.15, '#64817a', 0.78);
    addFloater(makeSphere(group, '#e1b976', 2.7, 2.7, -0.1, [0.17, 0.17, 0.17], '#d6b378'));
    addFloater(makeSphere(group, '#8db4a4', 2.28, 3.1, -0.1, [0.12, 0.12, 0.12], '#8db4a4'));
    addFloater(makeSphere(group, '#d0aa70', 3.13, 3.1, -0.1, [0.12, 0.12, 0.12], '#d0aa70'));
  } else if (section === 'Skills') {
    const core = makeSphere(group, '#d6b378', 2.7, 2.45, 0.1, [0.52, 0.52, 0.52], '#d6b378');
    addFloater(core);
    const orbitPoints = [
      [1.35, 2.45, '#829f8d'], [1.75, 3.3, '#d6b378'], [2.7, 3.9, '#a9c2ad'],
      [3.65, 3.3, '#b38b59'], [4.05, 2.45, '#77918a'], [3.65, 1.6, '#b9cbb5'],
      [1.75, 1.6, '#8db4a4'],
    ];
    for (const [x, y, color] of orbitPoints) {
      addFloater(makeSphere(group, color, x, y, 0.15, [0.22, 0.22, 0.22], color));
    }
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.025, 8, 64),
      new THREE.MeshStandardMaterial({ color: '#b7c8a9', emissive: '#526b5b', emissiveIntensity: 0.5 }),
    );
    orbit.position.set(2.7, 2.45, 0.1);
    orbit.rotation.x = Math.PI / 2.7;
    group.add(orbit);
    animated.push({ mesh: orbit, y: orbit.position.y, phase: 1.4, rotate: true });
  } else if (section === 'Contact') {
    const phoneWorld = new THREE.Group();
    phoneWorld.position.set(2.7, 1.7, 0.5);
    phoneWorld.rotation.x = -0.08;
    makeBox(phoneWorld, 1.55, 2.8, 0.2, '#172328', 0, 0, 0, { roughness: 0.28, metalness: 0.38 });
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.08, 1.94),
      new THREE.MeshBasicMaterial({ map: phoneTexture, toneMapped: false }),
    );
    screen.position.set(0, 0.06, 0.106);
    phoneWorld.add(screen);
    makeSphere(phoneWorld, '#d6b378', 0, -1.16, 0.108, [0.07, 0.07, 0.018]);
    group.add(phoneWorld);
    animated.push({ mesh: phoneWorld, y: phoneWorld.position.y, phase: 0.5 });
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.035, 8, 64),
      new THREE.MeshStandardMaterial({ color: details.accent, emissive: details.accent, emissiveIntensity: 0.45 }),
    );
    ring.position.set(2.7, 1.7, -0.2);
    ring.rotation.x = 0.18;
    group.add(ring);
    animated.push({ mesh: ring, y: ring.position.y, phase: 1.8, rotate: true });
  }

  makeBox(group, 4.3, 0.035, 0.08, details.accent, 2.4, 0.08, 0.9, {
    emissive: details.accent,
    emissiveIntensity: 0.35,
    castShadow: false,
  });
  return {
    group,
    background: details.background,
    floaters: animated,
    camera: {
      desktop: { x: 1.7, y: 3.05, z: 9.1, tx: 1.7, ty: 1.45, tz: 0 },
      mobile: { x: 2.7, y: 3.05, z: 12.5, tx: 2.7, ty: 0.5, tz: 0 },
    },
    zoomCamera: {
      desktop: { x: 2.85, y: 3.15, z: 5.7, tx: 2.85, ty: 2.25, tz: -0.5 },
      mobile: { x: 2.7, y: 3.05, z: 10.6, tx: 2.7, ty: 0.55, tz: -0.3 },
    },
  };
}

const journeyWorlds = new Map(sectionNames.map(section => [section, createJourneyWorld(section)]));

function folderIcon() {
  return `<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M3 8a4 4 0 0 1 4-4h12l5 5h17a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Z" fill="currentColor"/><path d="M3 15h42" stroke="#f1e8d4" stroke-opacity=".48" stroke-width="2"/></svg>`;
}

function renderTopbar() {
  return `<header class="os-topbar">
    <div class="os-brand"><span class="os-mark">JA</span><span>${escapeHtml(profile.name)}<small>PORTFOLIO WORKSPACE</small></span></div>
    <button class="icon-button os-exit" type="button" aria-label="Exit laptop" data-action="room">×</button>
  </header>`;
}

function renderDesktopWelcome() {
  return `<section class="desktop-welcome">
    <div class="hero-portrait image-placeholder"><span aria-hidden="true">Photo</span><img src="/foto.jpg" alt="${escapeHtml(profile.name)}" onerror="this.remove()"></div>
    <div class="desktop-welcome-copy"><span class="eyebrow">Portfolio workspace</span><h1>${escapeHtml(profile.name)}</h1><p>${escapeHtml(profile.role)}</p><span class="welcome-prompt">Choose a folder or start the full journey</span><button class="button button-primary journey-start" type="button" data-action="start-journey">Start the journey <span aria-hidden="true">↗</span></button></div>
  </section>`;
}

function renderFolderGrid() {
  return `<div class="folder-grid">${sectionNames.map((name, index) => `
    <button class="folder-tile" type="button" data-folder="${index}">
      <span class="folder-icon">${folderIcon()}</span><span class="folder-name">${name}</span><span class="folder-index">0${index + 1}</span>
    </button>`).join('')}</div>`;
}

function renderJourneyMap() {
  return `<div class="route-guide" aria-label="${sectionNames.length} journey waypoints">
    <span class="route-guide-label">JOURNEY MAP</span>
    <div class="route-guide-track" aria-hidden="true">${sectionNames.map(() => '<i></i>').join('')}</div>
    <span class="route-guide-end">${String(sectionNames.length).padStart(2, '0')} WAYPOINTS <b aria-hidden="true">↗</b></span>
  </div>`;
}

function renderLaptopDesktop() {
  currentScreen = 'desktop';
  currentIndex = -1;
  activeWorld = null;
  portfolio.classList.remove('is-world', 'is-fullscreen-details');
  portfolio.innerHTML = `<div class="laptop-desktop">
    ${renderTopbar()}
    <main class="desktop-space">
      ${renderDesktopWelcome()}
      <div class="folder-heading"><span>Your journey</span><span>Choose your next waypoint</span></div>
      ${renderJourneyMap()}
      ${renderFolderGrid()}
    </main>
    <footer class="desktop-taskbar"><span class="taskbar-mark">JA</span><span>Jessen's workspace</span><span class="taskbar-state"><i></i> Ready to explore</span></footer>
  </div>`;
  portfolio.classList.add('is-visible');
  gsap.fromTo('.desktop-welcome', { opacity: 0, y: 16 }, {
    opacity: 1,
    y: 0,
    duration: reduceMotion ? 0.01 : 0.48,
    ease: 'power2.out',
  });
  gsap.fromTo('.folder-tile', { opacity: 0, y: 10 }, {
    opacity: 1,
    y: 0,
    duration: reduceMotion ? 0.01 : 0.32,
    stagger: reduceMotion ? 0 : 0.055,
    delay: reduceMotion ? 0 : 0.16,
    ease: 'power2.out',
  });
}

function renderWorldPanel(index, sectionName, showContent) {
  const details = worldDetails[sectionName];
  return `<section class="world-panel">
    <div class="world-panel-heading">
      <span class="eyebrow">Waypoint ${String(index + 1).padStart(2, '0')} · ${sectionNames.length}</span>
      <h1>${sectionName}</h1>
      <p>${details.description}</p>
    </div>
    ${showContent
      ? `<div class="world-content-scroll"><div class="section-body">${renderSectionContent(sectionName, fullScreenWorldSections.has(sectionName))}</div></div>`
      : `<div class="world-gate"><span class="eyebrow">A new place to explore</span><p>Enter the scene to unlock its field notes and the next waypoint.</p><button class="button button-primary" type="button" data-action="enter-world">${details.action} <span aria-hidden="true">↗</span></button></div>`}
  </section>`;
}

function renderJourney(index, direction = 1) {
  currentScreen = 'journey';
  currentIndex = index;
  const sectionName = sectionNames[index];
  activeWorld = journeyWorlds.get(sectionName);
  if (!activeWorld) return;
  worldDetailsOpen = !portalSections.has(sectionName);
  for (const world of journeyWorlds.values()) world.group.visible = false;
  activeWorld.group.visible = true;
  activeWorld.group.scale.setScalar(0.9);
  journeyScene.background.set(activeWorld.background);
  journeyScene.fog.color.set(activeWorld.background);
  const details = worldDetails[sectionName];
  const nextLocked = index === sectionNames.length - 1
    || (portalSections.has(sectionName) && !worldDetailsOpen);
  portfolio.style.setProperty('--world-accent', details.accent);
  portfolio.classList.toggle('is-fullscreen-details', worldDetailsOpen && fullScreenWorldSections.has(sectionName));
  portfolio.classList.add('is-world', 'is-visible');
  portfolio.innerHTML = `<div class="world-interface">
    <header class="world-topbar">
      <button class="world-back" type="button" data-action="desktop"><span aria-hidden="true">←</span> Workspace</button>
      <div class="world-chapter"><span>JOURNEY MAP</span><strong>Chapter ${String(index + 1).padStart(2, '0')} / ${String(sectionNames.length).padStart(2, '0')}</strong></div>
      <button class="icon-button world-exit" type="button" aria-label="Exit journey" data-action="room">×</button>
    </header>
    <main class="world-layout">
      ${renderWorldPanel(index, sectionName, worldDetailsOpen)}
      <div class="world-scene-label"><span>NOW EXPLORING</span><strong>${sectionName}</strong><i aria-hidden="true"></i></div>
    </main>
    <footer class="world-footer">
      <button class="nav-button" type="button" data-action="prev" ${index === 0 ? 'disabled' : ''}><span aria-hidden="true">←</span> Previous world</button>
      <div class="journey-route" aria-label="Journey progress">${sectionNames.map((_, step) => `<span class="${step === index ? 'active' : step < index ? 'visited' : ''}"></span>`).join('')}</div>
      <button class="nav-button" type="button" data-action="next" ${nextLocked ? 'disabled' : ''} ${portalSections.has(sectionName) && !worldDetailsOpen ? 'title="Enter this world before continuing"' : ''}>Next world <span aria-hidden="true">→</span></button>
    </footer>
  </div>`;
  const worldContent = portfolio.querySelector('.world-content-scroll');
  if (worldContent) worldContent.scrollTop = 0;
  cameraTo(activeWorld.camera[isMobile ? 'mobile' : 'desktop'], 1.25);
  activeWorld.group.rotation.y = direction > 0 ? -0.08 : 0.08;
  gsap.fromTo(activeWorld.group.scale, { x: 0.88, y: 0.88, z: 0.88 }, {
    x: 1,
    y: 1,
    z: 1,
    duration: reduceMotion ? 0.01 : 0.8,
    ease: 'back.out(1.35)',
  });
  gsap.fromTo('.world-panel', { opacity: 0, x: direction > 0 ? -28 : 28 }, {
    opacity: 1,
    x: 0,
    duration: reduceMotion ? 0.01 : 0.48,
    ease: 'power2.out',
  });
  gsap.fromTo('.world-scene-label', { opacity: 0, y: 12 }, {
    opacity: 1,
    y: 0,
    duration: reduceMotion ? 0.01 : 0.45,
    delay: reduceMotion ? 0 : 0.12,
    ease: 'power2.out',
  });
}

function enterWorld() {
  const sectionName = sectionNames[currentIndex];
  const panel = portfolio.querySelector('.world-panel');
  if (currentScreen !== 'journey' || !activeWorld || !portalSections.has(sectionName) || worldDetailsOpen || !panel) return;
  const zoomCamera = activeWorld.zoomCamera[isMobile ? 'mobile' : 'desktop'];
  gsap.to(panel, { opacity: 0, x: -18, duration: reduceMotion ? 0.01 : 0.25, ease: 'power1.in' });
  gsap.to(cameraState, {
    ...zoomCamera,
    duration: reduceMotion ? 0.01 : 1.25,
    ease: 'power3.inOut',
    overwrite: true,
    onComplete: () => {
      worldDetailsOpen = true;
      portfolio.classList.toggle('is-fullscreen-details', fullScreenWorldSections.has(sectionName));
      const nextButton = portfolio.querySelector('[data-action="next"]');
      if (nextButton && currentIndex < sectionNames.length - 1) {
        nextButton.disabled = false;
        nextButton.removeAttribute('title');
      }
      panel.outerHTML = renderWorldPanel(currentIndex, sectionName, true);
      const worldContent = portfolio.querySelector('.world-content-scroll');
      if (worldContent) worldContent.scrollTop = 0;
      gsap.fromTo('.world-panel', { opacity: 0, x: -20 }, {
        opacity: 1,
        x: 0,
        duration: reduceMotion ? 0.01 : 0.42,
        ease: 'power2.out',
      });
      const detailCards = [
        ...portfolio.querySelectorAll(
          '.world-content-scroll .timeline-item, .world-content-scroll .project-card, .world-content-scroll .video-card, .world-content-scroll .skill-group',
        ),
      ];
      gsap.fromTo(detailCards, { opacity: 0, y: 16 }, {
        opacity: 1,
        y: 0,
        duration: reduceMotion ? 0.01 : 0.38,
        stagger: reduceMotion ? 0 : 0.055,
        delay: reduceMotion ? 0 : 0.12,
        ease: 'power2.out',
      });
    },
  });
}

function startJourney(index = 0) {
  if (currentScreen !== 'desktop') return;
  currentScreen = 'page-turn';
  portfolio.classList.remove('is-world', 'is-fullscreen-details');
  portfolio.innerHTML = `<div class="paper-transition" aria-hidden="true">
    <div class="paper-stack">
      <div class="paper-sheet paper-sheet-back"></div>
      <div class="paper-sheet paper-sheet-middle"></div>
      <div class="paper-sheet paper-sheet-front"><span>FIELD NOTES</span><strong>Jessen's journey</strong><i>TURN THE PAGE</i></div>
    </div>
  </div>`;
  gsap.timeline({ onComplete: () => renderJourney(index) })
    .fromTo('.paper-sheet-back', { rotationY: 0, x: 0 }, {
      rotationY: -74,
      x: 32,
      opacity: 0,
      duration: reduceMotion ? 0.01 : 0.62,
      ease: 'power2.in',
    })
    .fromTo('.paper-sheet-middle', { rotationY: 0, x: 0 }, {
      rotationY: -82,
      x: 22,
      opacity: 0,
      duration: reduceMotion ? 0.01 : 0.66,
      ease: 'power2.in',
    }, '-=0.42')
    .fromTo('.paper-sheet-front', { rotationY: 0, x: 0 }, {
      rotationY: -95,
      x: 12,
      opacity: 0,
      duration: reduceMotion ? 0.01 : 0.72,
      ease: 'power2.in',
    }, '-=0.44');
}

function openJourneyFolder(index, direction = 1) {
  if (index < 0 || index >= sectionNames.length) return;
  const movingForward = index > currentIndex;
  if (
    currentScreen === 'journey'
    && movingForward
    && portalSections.has(sectionNames[currentIndex])
    && !worldDetailsOpen
  ) return;
  const currentWorld = portfolio.querySelector('.world-layout');
  if (currentScreen === 'desktop') {
    startJourney(index);
    return;
  }
  if (!currentWorld || reduceMotion) {
    renderJourney(index, direction);
    return;
  }
  gsap.to(currentWorld, {
    opacity: 0,
    x: direction > 0 ? -34 : 34,
    duration: 0.16,
    ease: 'power1.in',
    onComplete: () => renderJourney(index, direction),
  });
}

function renderBootSequence() {
  currentScreen = 'loading';
  portfolio.innerHTML = `<div class="boot-screen">
    <div class="boot-window">
      <div class="boot-window-top"><span class="boot-lights"><i></i><i></i><i></i></span><span>WORKSPACE / STARTUP</span></div>
      <div class="boot-content">
        <span class="eyebrow">Opening personal workspace</span>
        <h1>Loading your journey<span class="boot-cursor">_</span></h1>
        <div class="boot-code" aria-label="Animated code loading">
          <p class="boot-code-line"><span>01</span> <b>const</b> profile = loadWorkspace();</p>
          <p class="boot-code-line"><span>02</span> <b>await</b> profile.openJourney();</p>
          <p class="boot-code-line"><span>03</span> <b>render</b>(folders, experience, projects);</p>
          <p class="boot-code-line"><span>04</span> <b>return</b> readyToExplore;</p>
        </div>
        <div class="boot-progress"><span class="boot-progress-fill"></span></div>
        <div class="boot-status"><span>Preparing the workspace</span><span class="boot-percent">00%</span></div>
      </div>
    </div>
  </div>`;
  portfolio.classList.add('is-visible');
  const progress = { value: 0 };
  const percent = portfolio.querySelector('.boot-percent');
  const lines = portfolio.querySelectorAll('.boot-code-line');
  gsap.timeline({ onComplete: renderLaptopDesktop })
    .fromTo(lines, { opacity: 0, x: -9 }, {
      opacity: 1,
      x: 0,
      duration: reduceMotion ? 0.01 : 0.24,
      stagger: reduceMotion ? 0 : 0.17,
      ease: 'power1.out',
    }, 0)
    .to(progress, {
      value: 100,
      duration: reduceMotion ? 0.02 : 2.15,
      ease: 'power1.inOut',
      onUpdate: () => {
        portfolio.querySelector('.boot-progress-fill').style.width = `${progress.value}%`;
        percent.textContent = `${String(Math.round(progress.value)).padStart(2, '0')}%`;
      },
    }, 0)
    .to('.boot-window', {
      opacity: 0,
      y: -12,
      duration: reduceMotion ? 0.01 : 0.25,
      ease: 'power1.in',
    }, '>-0.05');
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
  contact: { x: 2.28, y: 3.1, z: 2.6, tx: 2.28, ty: 2.66, tz: 0.12 },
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
  roomDragAngle = 0;
  activeDeskBox = '';
  projectDetailOpen = false;
  deskBoxMarkup = '';
  portfolio.classList.remove('is-visible');
  portfolio.classList.remove('is-world', 'is-fullscreen-details');
  infoBox.classList.remove('is-contact', 'is-project');
  infoBox.classList.remove('is-visible');
  infoBox.innerHTML = '';
  roomActions.classList.add('is-visible');
  gsap.to(phone.rotation, { x: 0, duration: reduceMotion ? 0.01 : 0.45, ease: 'power2.inOut' });
  gsap.to(phone.position, { y: 2.25, duration: reduceMotion ? 0.01 : 0.45, ease: 'power2.inOut' });
  phoneScreenMaterial.map = null;
  phoneScreenMaterial.color.set('#111b20');
  phoneScreenMaterial.needsUpdate = true;
  cameraTo(roomCamera, 1.35);
}

function openProject(index) {
  const project = projects[index];
  if (!project) return;
  if (currentScreen === 'box') {
    deskBoxMarkup = infoBox.innerHTML;
    projectDetailOpen = true;
  }
  infoBox.classList.remove('is-contact');
  infoBox.classList.add('is-project');
  infoBox.innerHTML = `<button class="icon-button box-close" type="button" aria-label="Close details" data-action="close-box">×</button>
    ${imageCard('projects', project.image, project.name, 'project-detail-image')}
    <span class="eyebrow">${escapeHtml(project.dates)}</span><h2>${escapeHtml(project.name)}</h2><p>${escapeHtml(project.description)}</p>
    ${project.technologies ? `<p class="detail-tech">${escapeHtml(project.technologies)}</p>` : ''}
    ${project.link ? `<a class="button button-primary project-link" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">View project ↗</a>` : ''}`;
  infoBox.classList.add('is-visible');
}

function openVideo(index) {
  const video = aiPrompterVideos[index];
  if (!video) return;
  infoBox.classList.remove('is-contact');
  infoBox.classList.add('is-project');
  infoBox.innerHTML = `<button class="icon-button box-close" type="button" aria-label="Close details" data-action="close-box">×</button>
    ${imageCard('projects', video.thumbnail, video.thumbnail ? video.title : 'Add thumbnail', 'project-detail-image')}
    <span class="eyebrow">AI Prompter · Video ${String(index + 1).padStart(2, '0')}</span><h2>${escapeHtml(video.title)}</h2>
    ${video.link
      ? `<a class="button button-primary project-link" href="${escapeHtml(video.link)}" target="_blank" rel="noreferrer">Watch video ↗</a>`
      : '<p class="video-detail-note">Add a thumbnail and video link to this item in src/data.js.</p>'}`;
  infoBox.classList.add('is-visible');
}

function openDeskBox(section) {
  if (!isLit || currentScreen !== 'room') return;
  currentScreen = 'box';
  activeDeskBox = section;
  projectDetailOpen = false;
  infoBox.classList.remove('is-project', 'is-contact');
  if (section === 'contact') infoBox.classList.add('is-contact');
  const content = section === 'contact'
    ? `<div class="contact-quick-links"><a href="mailto:${escapeHtml(profile.email)}"><span>Email</span><strong>${escapeHtml(profile.email)}</strong><span aria-hidden="true">↗</span></a><a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Open profile</strong><span aria-hidden="true">↗</span></a></div>`
    : `<div class="box-content">${renderSectionContent(section === 'experience' ? 'Experience' : 'Projects')}</div>`;
  infoBox.innerHTML = `<button class="icon-button box-close" type="button" aria-label="Close and return to desk" data-action="close-box">×</button><span class="eyebrow">From the desk</span><h2>${section === 'experience' ? 'Experience' : section === 'contact' ? 'Contact' : 'Projects'}</h2>${content}`;
  infoBox.classList.add('is-visible');
  cameraTo(deskFocus[section], 1.35);
  if (section === 'contact') {
    phoneScreenMaterial.map = phoneTexture;
    phoneScreenMaterial.color.set('#ffffff');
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
  roomDragAngle = 0;
  projectDetailOpen = false;
  deskBoxMarkup = '';
  infoBox.classList.remove('is-contact', 'is-project');
  infoBox.classList.remove('is-visible');
  infoBox.innerHTML = '';
  if (phoneWasOpen) {
    gsap.to(phone.rotation, { x: 0, duration: reduceMotion ? 0.01 : 0.5, ease: 'power2.inOut' });
    gsap.to(phone.position, { y: 2.25, duration: reduceMotion ? 0.01 : 0.5, ease: 'power2.inOut' });
    phoneScreenMaterial.map = null;
    phoneScreenMaterial.color.set('#111b20');
    phoneScreenMaterial.needsUpdate = true;
  }
  cameraTo(roomCamera, 1.35);
}

function closeInfoBox() {
  if (projectDetailOpen && currentScreen === 'box') {
    infoBox.innerHTML = deskBoxMarkup;
    deskBoxMarkup = '';
    projectDetailOpen = false;
    infoBox.classList.remove('is-project');
    return;
  }
  if (currentScreen === 'box') {
    closeDeskBox();
    return;
  }
  infoBox.classList.remove('is-project', 'is-contact', 'is-visible');
  infoBox.innerHTML = '';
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

  if (target.matches('[data-action="start-journey"]')) {
    startJourney();
  } else if (target.matches('[data-action="enter-world"]')) {
    enterWorld();
  } else if (target.matches('[data-project]')) {
    openProject(Number(target.dataset.project));
  } else if (target.matches('[data-video]')) {
    openVideo(Number(target.dataset.video));
  } else if (target.matches('[data-action="close-box"]')) {
    closeInfoBox();
  } else if (target.matches('[data-action="room"]')) {
    showRoom();
  } else if (target.matches('[data-action="desktop"]')) {
    renderLaptopDesktop();
  } else if (target.matches('[data-folder]')) {
    openJourneyFolder(Number(target.dataset.folder));
  } else if (target.matches('[data-action="prev"]')) {
    if (currentIndex > 0) openJourneyFolder(currentIndex - 1, -1);
  } else if (target.matches('[data-action="next"]')) {
    if (currentIndex < sectionNames.length - 1) openJourneyFolder(currentIndex + 1);
  }
});

app.querySelector('.enter-button').addEventListener('click', () => {
  if (currentScreen !== 'room' || !isLit) return;
  currentScreen = 'transition';
  roomActions.classList.remove('is-visible');
  const transition = gsap.timeline({ onComplete: renderBootSequence });
  transition.to(cameraState, {
    x: 0,
    y: 3.2,
    z: 2.1,
    tx: 0,
    ty: 3.19,
    tz: -1.4,
    duration: reduceMotion ? 0.01 : 1.45,
    ease: 'power3.inOut',
  });
  transition.add(() => {
    particles.visible = true;
    particleMaterial.opacity = 0.9;
    const positions = particleGeometry.attributes.position.array;
    for (let index = 0; index < particleCount; index++) {
      const offset = index * 3;
      positions[offset] = 0;
      positions[offset + 1] = 3.2;
      positions[offset + 2] = -1.3;
    }
    particleGeometry.attributes.position.needsUpdate = true;
  });
  const burstProgress = { value: 0 };
  transition.to(burstProgress, {
      value: 1,
      duration: reduceMotion ? 0.01 : 0.85,
      ease: 'power2.out',
      onUpdate: () => {
        for (let index = 0; index < particleCount * 3; index++) {
          particleGeometry.attributes.position.array[index] = particleTargets[index] * burstProgress.value;
        }
        particleGeometry.attributes.position.needsUpdate = true;
      },
    })
    .to(particleMaterial, {
      opacity: 0,
      duration: reduceMotion ? 0.01 : 0.34,
      ease: 'power1.in',
    }, '-=0.12')
    .add(() => { particles.visible = false; });
});

let pointerX = 0;
let pointerY = 0;
let roomDragPointer = null;
let roomDragStartX = 0;
let roomDragAngle = 0;
let roomDragStartAngle = 0;
addEventListener('pointermove', event => {
  pointerX = event.clientX / innerWidth - 0.5;
  pointerY = 0.5 - event.clientY / innerHeight;
});

renderer.domElement.style.touchAction = 'none';
renderer.domElement.addEventListener('pointerdown', event => {
  if (currentScreen !== 'room' || !isLit) return;
  roomDragPointer = event.pointerId;
  roomDragStartX = event.clientX;
  roomDragStartAngle = roomDragAngle;
  renderer.domElement.setPointerCapture(event.pointerId);
});

renderer.domElement.addEventListener('pointermove', event => {
  if (event.pointerId !== roomDragPointer || currentScreen !== 'room') return;
  roomDragAngle = THREE.MathUtils.clamp(
    roomDragStartAngle + (event.clientX - roomDragStartX) * 0.0025,
    -1.2,
    1.2,
  );
  const orbitRadius = Math.hypot(roomCamera.x - roomCamera.tx, roomCamera.z - roomCamera.tz);
  cameraState.x = roomCamera.tx + Math.sin(roomDragAngle) * orbitRadius;
  cameraState.z = roomCamera.tz + Math.cos(roomDragAngle) * orbitRadius;
});
const releaseRoomDrag = event => {
  if (event.pointerId === roomDragPointer) roomDragPointer = null;
};
renderer.domElement.addEventListener('pointerup', releaseRoomDrag);
renderer.domElement.addEventListener('pointercancel', releaseRoomDrag);

addEventListener('resize', () => {
  isMobile = mobileQuery.matches;
  reduceMotion = reducedMotionQuery.matches;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.25 : 1.75));
  if (currentScreen === 'journey' && activeWorld) {
    const worldCamera = worldDetailsOpen
      ? activeWorld.zoomCamera[isMobile ? 'mobile' : 'desktop']
      : activeWorld.camera[isMobile ? 'mobile' : 'desktop'];
    cameraTo(worldCamera, 0.45);
  }
});

const animationStartedAt = performance.now();
renderer.setAnimationLoop(() => {
  const elapsed = (performance.now() - animationStartedAt) / 1000;
  if (currentScreen === 'journey' && activeWorld) {
    activeWorld.group.rotation.y = Math.sin(elapsed * 0.35) * 0.025;
    for (const { mesh, y, phase, rotate } of activeWorld.floaters) {
      mesh.position.y = y + Math.sin(elapsed * 1.1 + phase) * 0.1;
      if (rotate) mesh.rotation.z += 0.0025;
    }
  }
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
  renderer.render(currentScreen === 'journey' ? journeyScene : scene, camera);
});

