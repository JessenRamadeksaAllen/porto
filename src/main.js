import * as THREE from 'three';
import gsap from 'gsap';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ===== GANTI ISI PORTOFOLIOMU DI SINI =====
const NAMA = 'Jessen Ramadeksa Allen';
const ISI = {
  about: ['About', `AI Prompter and Computer Science graduate passionate about generative AI, creative technology, and digital innovation. My background in web development, machine learning, and NLP lets me approach creative challenges from both technical and creative perspectives.

Education
Bachelor of Computer Science, Universitas Lampung (Aug 2022 – Mar 2026)`],
  experience: ['Experience', `AI Prompter, Product AI — Vidio (Aug 2026 – Present)
• Develop and refine prompts for image, video, audio, caption, and social media assets.
• Collaborate with creative and production teams and quality-check AI outputs.

Social Media Creative & Strategist — Emtek (Aug 2026 – Present)
• Led Elevora's social media strategy: 483.7K+ views and 93K+ unique viewers in 30 days.
• Initiated collaborations with @da_cintaofficial, Indosiar, and Mentari TV.

Photo Editor — Berbingkai Studio (Sep 2025 – Jun 2026)
• Retouched and color-graded photos and designed social media feed content.

Application Development & Services — PT Bukit Asam (Jun – Aug 2025)

Head Assistant Lecturer — Universitas Lampung (Feb – Jun 2025)
• Led the teaching assistant team and mentored students through 16 practical sessions.`],
  volunteer: ['Volunteer', `UKM-U ESo Unila (Aug 2023 – Dec 2024)
• Worked as a copywriter, crafting clear and persuasive social media messages.
• Created educational content, including articles, scripts, and visual materials that simplify complex concepts.
• Produced teasers, event documentation, video recaps, and live reports, and maintained connections with alumni.`],
  project: ['Projects', `CISEA Dewatering Pump Module — PT Bukit Asam
Frontend with Angular and Node.js: real-time dashboard, device monitoring, alarm management, and remote control.

Elevora Social Media
Strategy, creative direction, and end-to-end content production.`],
  skills: ['Skills', `Node.js, Next.js, Angular, Docker
AI tools: Nano Banana, Seedream, Seedance, Omni Flash, Veo

Certifications
HTML Certificate
Java Foundation`],
  kontak: ['Contact', `Email: jessenallenn@gmail.com
LinkedIn: linkedin.com/in/jessenallen`],
};

// ===== TAMPILAN HTML =====
document.body.innerHTML = `
<style>
  body{margin:0;overflow:hidden;background:#141a33;color:#f3ead9;font-family:Trebuchet MS,sans-serif}
  canvas{display:block}
  h1{position:fixed;left:24px;right:24px;top:8px;margin:8px 0;font-size:24px;pointer-events:none}
  nav{position:fixed;left:16px;bottom:16px;display:flex;gap:8px;flex-wrap:wrap}
  button{background:#f3ead9;color:#141a33;border:0;border-radius:6px;padding:10px 14px;cursor:pointer}
  #panel{position:fixed;right:16px;top:80px;width:min(320px,80vw);background:#f3ead9;color:#141a33;
    padding:20px;border-radius:10px;white-space:pre-line;display:none;max-height:60vh;overflow:auto;line-height:1.4}
</style>
<h1>${NAMA}</h1><div id="panel"></div>
<nav>${Object.keys(ISI).map(k => `<button data-k="${k}">${ISI[k][0].split(',')[0]}</button>`).join('')}
<button data-k="">Back</button><button id="enter">✨ Enter the screen</button></nav>`;

// ===== SCENE =====
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

function benda(geo, warna, x, y, z, key) {
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: warna }));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  m.userData.key = key;
  scene.add(m);
  return m;
}
const kotak = (w, h, d) => new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.3);
const tabung = (a, b, t) => new THREE.CylinderGeometry(a, b, t, 24);

benda(kotak(30, 0.2, 30), '#232a4a', 0, -3, 0);            // lantai
benda(kotak(7, 0.25, 3.5), '#8a5a3b', 0, 0, 0);            // meja
[[-3.2, -1.5], [3.2, -1.5], [-3.2, 1.5], [3.2, 1.5]].forEach(([x, z]) =>
  benda(kotak(0.2, 3, 0.2), '#5c3a26', x, -1.5, z));

// laptop
benda(kotak(2.2, 0.1, 1.4), '#b9c0cf', 0, 0.18, 0.2, 'project');
benda(kotak(2.2, 1.4, 0.08), '#b9c0cf', 0, 0.92, -0.52, 'project');
const layar = benda(kotak(2, 1.2, 0.02), '#7fe3d4', 0, 0.92, -0.47, 'project');
layar.material.emissive.set('#2f8f86');

// buku dan HP
benda(kotak(0.9, 0.15, 1.2), '#e0655a', -2.1, 0.2, 0.3, 'experience');
benda(kotak(0.85, 0.15, 1.15), '#e9b44c', -2.1, 0.35, 0.3, 'experience');
benda(kotak(0.55, 0.06, 1), '#1b1b24', 2, 0.16, 0.6, 'kontak');

// lampu
benda(tabung(0.35, 0.4, 0.1), '#e9b44c', 2.6, 0.18, -0.9);
benda(tabung(0.05, 0.05, 1.8), '#e9b44c', 2.6, 1.1, -0.9);
benda(tabung(0.2, 0.55, 0.5), '#e9b44c', 2.45, 2.1, -0.75);
const lampu = new THREE.PointLight('#ffc978', 0, 20);
lampu.position.set(2.2, 1.8, -0.4);
lampu.castShadow = true;
scene.add(lampu, new THREE.HemisphereLight('#8ea2ff', '#20150f', 0.7));

// ===== KAMERA =====
const jauh = innerWidth < 700 ? 1.8 : 1;                    // mundur di layar HP
const POS = {
  '': [0, 3.5 * jauh, 8 * jauh, 0, 0.4, 0],
  project: [0, 1.1, 2.6 * jauh, 0, 0.9, -0.5],
  experience: [-2.1, 2.6 * jauh, 2.2 * jauh, -2.1, 0.2, 0.3],
  kontak: [2, 2.6 * jauh, 2.4 * jauh, 2, 0.1, 0.6],
};
POS.about = POS.volunteer = POS.skills = POS[''];
const cam = { x: 0, y: 8, z: 16, tx: 0, ty: 0.4, tz: 0 };
function pergi(key, durasi = 1.6) {
  const [x, y, z, tx, ty, tz] = POS[key];
  gsap.to(cam, { x, y, z, tx, ty, tz, duration: durasi, ease: 'power3.inOut', overwrite: true });
  const panel = document.querySelector('#panel');
  panel.style.display = key ? 'block' : 'none';
  if (key) { panel.textContent = ISI[key].join('\n\n'); panel.scrollTop = 0; }
}

// intro: lampu menyala, kamera mendekat
gsap.to(lampu, { intensity: 25, duration: 1.5, delay: 0.5, ease: 'bounce.out' });
pergi('', 3);

// ===== DEKORASI =====
const malam = new THREE.Color('#141a33');
scene.background = malam;
const debuGeo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 500 }, () =>
  new THREE.Vector3((Math.random() - 0.5) * 16, Math.random() * 7 - 1, (Math.random() - 0.5) * 10 - 2)));
const debu = new THREE.Points(debuGeo, new THREE.PointsMaterial({ color: '#ffd9a0', size: 0.03, transparent: true, opacity: 0.7 }));
debu.raycast = () => {};
scene.add(debu);

// baris "kode" di layar laptop
const kode = document.createElement('canvas');
kode.width = 320; kode.height = 192;
const k2 = kode.getContext('2d');
k2.fillStyle = '#0b1020';
k2.fillRect(0, 0, 320, 192);
for (let i = 0; i < 11; i++) {
  k2.fillStyle = ['#7fe3d4', '#ff7ac6', '#ffd166'][i % 3];
  k2.fillRect(16 + (i % 4) * 16, 14 + i * 15, 60 + Math.random() * 160, 6);
}
const tekstur = new THREE.CanvasTexture(kode);
tekstur.colorSpace = THREE.SRGBColorSpace;
layar.material = new THREE.MeshBasicMaterial({ map: tekstur });

// efek glow
const composer = new EffectComposer(renderer);
composer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.7, 0.5, 0.6));
composer.addPass(new OutputPass());
addEventListener('resize', () => composer.setSize(innerWidth, innerHeight));

// ===== INTERAKSI =====
const ray = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const cari = e => {
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  return ray.intersectObjects(scene.children)[0]?.object.userData.key;
};
renderer.domElement.addEventListener('pointermove', e => {
  renderer.domElement.style.cursor = cari(e) ? 'pointer' : 'default';
});
renderer.domElement.addEventListener('click', e => { const k = !dalam && cari(e); if (k) pergi(k); });
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ===== MASUK KE LAYAR =====
const N = innerWidth < 700 ? 2500 : 5000;
const kanvas = document.createElement('canvas');
kanvas.width = 600; kanvas.height = 360;
const g = kanvas.getContext('2d');
g.font = 'bold 100px Trebuchet MS, sans-serif';
g.textAlign = 'center';
NAMA.split(' ').forEach((kata, i) => g.fillText(kata, 300, 100 + i * 110, 580));
const px = g.getImageData(0, 0, 600, 360).data;
const titik = [];
for (let y = 0; y < 360; y += 3)
  for (let x = 0; x < 600; x += 3)
    if (px[(y * 600 + x) * 4 + 3] > 128) titik.push([x, y]);

const awal = new Float32Array(N * 3), akhir = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  awal.set([(Math.random() - 0.5) * 2, 0.92 + (Math.random() - 0.5) * 1.2, -0.45], i * 3);
  const [x, y] = titik[Math.floor(Math.random() * titik.length)];
  akhir.set([(x - 300) / 300, 0.92 - (y - 180) / 300, -0.45], i * 3);
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(awal.slice(), 3));
const partikel = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.028, vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false }));
const warna = new Float32Array(N * 3), c = new THREE.Color();
for (let i = 0; i < N; i++) c.setHSL(0.5 + (akhir[i * 3] + 1) * 0.2, 1, 0.6).toArray(warna, i * 3);
geo.setAttribute('color', new THREE.BufferAttribute(warna, 3));
partikel.raycast = () => {};
partikel.visible = false;
partikel.frustumCulled = false;
scene.add(partikel);

let dalam = false, tl;
const sebar = { t: 0 };
const tampilMeja = v => scene.children.forEach(o => { if (o.isMesh) o.visible = v; });

function masuk() {
  if (dalam) return;
  dalam = true;
  pergi('');
  gsap.killTweensOf(cam);
  const jarak = Math.max(2.5, 2.6 / (0.828 * camera.aspect));
  tl = gsap.timeline()
    .to(cam, { x: 0, y: 0.92, z: 0.5, tx: 0, ty: 0.92, tz: -0.5, duration: 1.4, ease: 'power3.in' })
    .add(() => {
      tampilMeja(false);
      partikel.visible = true;
      scene.background = new THREE.Color('#05070f');
      document.querySelector('h1').style.opacity = 0;
    })
    .to(cam, { z: jarak - 0.45, duration: 2, ease: 'power2.out' })
    .fromTo(sebar, { t: 0 }, { t: 1, duration: 2.2, ease: 'power2.inOut' }, '<');
}

function keluar() {
  if (!dalam) return;
  dalam = false;
  tl.kill();
  tampilMeja(true);
  partikel.visible = false;
  scene.background = malam;
  document.querySelector('h1').style.opacity = 1;
}

function gerakPartikel(waktu) {
  if (!partikel.visible) return;
  const p = geo.attributes.position.array, ledak = Math.sin(sebar.t * Math.PI);
  for (let i = 0; i < p.length; i++)
    p[i] = awal[i] + (akhir[i] - awal[i]) * sebar.t
      + Math.sin(i * 12.9) * ledak * 0.7 + Math.sin(waktu / 600 + i) * 0.004;
  geo.attributes.position.needsUpdate = true;
}

// scroll (laptop) dan swipe (HP)
renderer.domElement.style.touchAction = 'none';
addEventListener('wheel', e => {
  if (e.target !== renderer.domElement) return;
  e.deltaY > 0 ? masuk() : keluar();
});
let sentuhY = 0;
renderer.domElement.addEventListener('touchstart', e => { sentuhY = e.touches[0].clientY; });
renderer.domElement.addEventListener('touchend', e => {
  const geser = sentuhY - e.changedTouches[0].clientY;
  if (geser > 50) masuk();
  if (geser < -50) keluar();
});
document.querySelector('#enter').onclick = masuk;
document.querySelectorAll('button[data-k]').forEach(b => b.onclick = () => { keluar(); pergi(b.dataset.k); });

renderer.setAnimationLoop(waktu => {
  gerakPartikel(waktu);
  camera.position.set(cam.x + mouse.x * 0.3, cam.y + mouse.y * 0.2, cam.z);
  camera.lookAt(cam.tx, cam.ty, cam.tz);
  debu.rotation.y = Math.sin(waktu / 8000) * 0.2;
  composer.render();
});
