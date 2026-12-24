import * as THREE from 'three';
import gsap from 'gsap';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ===== ISI PORTOFOLIO (edit di sini) =====
// Logo: taruh di public/logos/   Thumbnail: taruh di public/projects/
const NAMA = 'Jessen Ramadeksa Allen';
const ABOUT = 'AI Prompter and Computer Science graduate passionate about generative AI, creative technology, and digital innovation. My background in web development, machine learning, and NLP lets me approach creative challenges from both technical and creative perspectives.';
const EXPERIENCE = [
  ['vidio.png', 'Vidio', 'AI Prompter, Product AI', 'Aug 2026 – Present', 'Prompts for image, video, audio, and social media assets.'],
  ['emtek.png', 'Emtek', 'Social Media Creative & Strategist', 'Aug 2026 – Present', "Led Elevora's strategy: 483.7K+ views in 30 days."],
  ['berbingkai.png', 'Berbingkai Studio', 'Photo Editor', 'Sep 2025 – Jun 2026', 'Retouching, color grading, and feed design.'],
  ['bukitasam.png', 'PT Bukit Asam', 'Application Development & Services', 'Jun – Aug 2025', 'Angular frontend for a dewatering pump monitoring module.'],
  ['unila.png', 'Universitas Lampung', 'Head Assistant Lecturer', 'Feb – Jun 2025', 'Mentored students through 16 practical sessions.'],
];
const PROJECTS = [
  { thumb: 'cisea.jpg', judul: 'CISEA Dewatering Pump Module', desc: 'Real-time dashboard, device monitoring, alarm management, and remote control. Built with Angular and Node.js.', link: '' },
  { thumb: 'elevora.jpg', judul: 'Elevora Social Media', desc: 'Strategy, creative direction, and end-to-end content production.', link: '' },
];
const VOLUNTEER = [
  'Worked as a copywriter, crafting clear and persuasive social media messages.',
  'Created educational content, including articles, scripts, and visual materials that simplify complex concepts.',
  'Produced teasers, event documentation, video recaps, and live reports, and maintained connections with alumni.',
];
const SKILLS = ['Node.js', 'Next.js', 'Angular', 'Docker', 'Nano Banana', 'Seedream', 'Seedance', 'Omni Flash', 'Veo'];
const EMAIL = 'chenallen244@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/jessenallen/';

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

// ===== ISI KAMAR =====
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
lampu.shadow.mapSize.set(1024, 1024);
lampu.shadow.bias = -0.002;

const neon = (w, h, d, warna, x, y, z) => {
  const m = benda(kotak(w, h, d), warna, x, y, z);
  m.material.emissive.set(warna);
  m.material.emissiveIntensity = 1.6;
};
benda(kotak(16, 9, 0.2), '#2b2350', 0, 1.5, -2.6);                 // dinding
benda(kotak(3, 2.2, 0.1), '#0a0f2c', -2.6, 2.6, -2.45);            // jendela
for (let i = 0; i < 9; i++) {                                      // gedung kota
  const t = 0.4 + ((i * 7) % 5) * 0.22, x = -3.9 + i * 0.32;
  benda(kotak(0.28, t, 0.04), '#1d2760', x, 1.55 + t / 2, -2.37);
  neon(0.07, 0.07, 0.02, i % 2 ? '#ffd166' : '#7fe3d4', x, 1.4 + t, -2.33);
}
neon(3.1, 0.06, 0.06, '#ff5fb7', -2.6, 3.75, -2.4);
neon(3.1, 0.06, 0.06, '#ff5fb7', -2.6, 1.45, -2.4);
neon(0.06, 2.3, 0.06, '#4fd8ff', 3.9, 2.4, -2.4);
benda(kotak(2.4, 0.1, 0.5), '#8a5a3b', 1.8, 2.7, -2.25);           // rak buku
['#e0655a', '#e9b44c', '#7fe3d4', '#8ea2ff', '#ff7ac6'].forEach((w, i) =>
  benda(kotak(0.18, 0.55 + (i % 3) * 0.1, 0.35), w, 1 + i * 0.22, 3.03, -2.25));
benda(tabung(0.2, 0.17, 0.4), '#ff7ac6', 1.4, 0.33, 0.7);          // mug
benda(tabung(0.25, 0.18, 0.4), '#d9825b', -2.7, 0.33, -1);         // pot
for (let i = 0; i < 9; i++)
  benda(new THREE.SphereGeometry(0.2, 12, 12), i % 2 ? '#3fae7a' : '#57c98f',
    -2.7 + Math.sin(i * 2.4) * 0.25, 0.65 + i * 0.07, -1 + Math.cos(i * 2.4) * 0.2);
for (let r = 0; r < 4; r++)                                        // keyboard
  for (let i = 0; i < 11; i++)
    benda(kotak(0.14, 0.03, 0.12), '#3b4266', -0.85 + i * 0.17, 0.24, 0 + r * 0.17, 'project');
benda(tabung(3.6, 3.6, 0.05), '#4a3a7a', 0, -2.87, 0.5);           // karpet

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
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.5, 0.4, 0.75));
composer.addPass(new OutputPass());


// ===== HP =====
const hp = scene.children.find(o => o.userData.key === 'kontak');
const cHP = document.createElement('canvas');
cHP.width = 330; cHP.height = 600;
const h = cHP.getContext('2d');
h.fillStyle = '#33256e'; h.fillRect(0, 0, 330, 600);
h.fillStyle = '#fff'; h.textAlign = 'center';
[["Let's talk", 48, 150], [EMAIL, 23, 290], ['in/jessenallen', 28, 370]]
  .forEach(([t, u, y]) => { h.font = `bold ${u}px sans-serif`; h.fillText(t, 165, y); });
const tHP = new THREE.CanvasTexture(cHP);
tHP.colorSpace = THREE.SRGBColorSpace;
const layarHP = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.91), new THREE.MeshBasicMaterial({ map: tHP, color: '#000' }));
layarHP.rotation.x = -Math.PI / 2;
layarHP.position.y = 0.04;
hp.add(layarHP);

// ===== PARTIKEL NAMA =====
const N = innerWidth < 700 ? 2500 : 5000;
const kv = document.createElement('canvas');
kv.width = 600; kv.height = 360;
const g = kv.getContext('2d');
g.font = 'bold 100px sans-serif';
g.textAlign = 'center';
NAMA.split(' ').forEach((t, i) => g.fillText(t, 300, 100 + i * 110, 580));
const px = g.getImageData(0, 0, 600, 360).data, titik = [];
for (let y = 0; y < 360; y += 3)
  for (let x = 0; x < 600; x += 3)
    if (px[(y * 600 + x) * 4 + 3] > 128) titik.push([x, y]);
const awal = new Float32Array(N * 3), akhir = new Float32Array(N * 3), warna = new Float32Array(N * 3), c = new THREE.Color();
for (let i = 0; i < N; i++) {
  awal.set([(Math.random() - 0.5) * 2, 0.92 + (Math.random() - 0.5) * 1.2, -0.45], i * 3);
  const [x, y] = titik[Math.floor(Math.random() * titik.length)];
  akhir.set([(x - 300) / 300, 0.92 - (y - 180) / 300, -0.45], i * 3);
  c.setHSL(0.5 + x / 2000, 1, 0.55).toArray(warna, i * 3);
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(awal.slice(), 3));
geo.setAttribute('color', new THREE.BufferAttribute(warna, 3));
const partikel = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.022, vertexColors: true, transparent: true }));
partikel.visible = false;
partikel.frustumCulled = false;
scene.add(partikel);

// ===== HALAMAN =====
const gambar = (folder, file, cls) => `<div class="${cls}"><span>${folder}/${file}</span>
  <img src="/${folder}/${file}" alt="" onload="this.previousElementSibling.remove()" onerror="this.remove()"></div>`;
const HALAMAN = [
  `<div class="hero"><p>AI Prompter and Computer Science graduate</p></div>`,
  `<h2>About me</h2><p class="besar">${ABOUT}</p>`,
  `<h2>Education</h2><div class="kartu baris">${gambar('logos', 'unila.png', 'logo')}<div><b>Universitas Lampung</b><p>Bachelor of Computer Science<br>Aug 2022 – Mar 2026</p><p>Certifications: HTML, Java Foundation</p></div></div>`,
  `<h2>Experience</h2><div class="grid">${EXPERIENCE.map(([logo, pt, posisi, waktu, ket]) =>
    `<div class="kartu baris">${gambar('logos', logo, 'logo')}<div><b>${posisi}</b><p>${pt}, ${waktu}</p><p>${ket}</p></div></div>`).join('')}</div>`,
  `<h2>Projects</h2><div class="grid">${PROJECTS.map(p =>
    `<div class="kartu">${gambar('projects', p.thumb, 'thumb')}<b>${p.judul}</b><p>${p.desc}</p>${p.link ? `<a href="${p.link}" target="_blank">View project</a>` : ''}</div>`).join('')}</div>`,
  `<h2>Volunteer</h2><div class="kartu"><b>UKM-U ESo Unila</b><p>Aug 2023 – Dec 2024</p><ul>${VOLUNTEER.map(v => `<li>${v}</li>`).join('')}</ul></div>`,
  `<h2>Skills & tools</h2><div class="chips">${SKILLS.map((x, i) => `<span style="animation-delay:${i * 0.15}s">${x}</span>`).join('')}</div>`,
  `<h2>Let's talk</h2><div class="kartu"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${LINKEDIN}" target="_blank">LinkedIn</a></div>`,
];

document.body.innerHTML = '';
document.body.appendChild(renderer.domElement);
document.body.insertAdjacentHTML('beforeend', `
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet">
<style>
  body{margin:0;overflow:hidden;background:#141a33;color:#fff;font-family:'Space Grotesk',sans-serif}
  canvas{display:block}
  button{font:inherit;color:#fff;background:rgba(20,18,48,.8);border:1px solid #fff4;border-radius:99px;padding:12px 20px;cursor:pointer}
  #enter{position:fixed;left:50%;bottom:8vh;transform:translateX(-50%);font-size:20px;white-space:nowrap;border:0;
    background:linear-gradient(90deg,#ff5fb7,#6c63ff);animation:denyut 1.8s infinite}
  @keyframes denyut{50%{box-shadow:0 0 34px #ff5fb7}}
  #isi{position:fixed;inset:0 0 80px;display:none;overflow:auto;padding:24px}
  .wadah{width:min(960px,100%);margin:auto;animation:naik .7s cubic-bezier(.2,.8,.2,1) both}
  #isi.ada{background:rgba(8,8,28,.65)}
  @keyframes naik{from{opacity:0;transform:perspective(900px) translateY(60px) rotateX(18deg)}}
  h2{font-size:clamp(32px,6vw,56px);margin:0 0 18px}
  .x{float:right;padding:8px 14px}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px}
  .kartu{background:#ffffff14;border:1px solid #ffffff2b;border-radius:18px;padding:16px;transition:transform .25s,border-color .25s}
  .kartu:hover{transform:translateY(-6px);border-color:#7fe3d4}
  .baris{display:flex;gap:14px;align-items:flex-start}
  .kartu p{margin:6px 0 0;opacity:.85;line-height:1.4}
  .besar{font-size:clamp(18px,2.4vw,26px);line-height:1.6}
  .logo,.thumb{position:relative;background:#ffffff10;border:1px dashed #fff5;border-radius:12px;overflow:hidden;display:grid;place-items:center;flex:none}
  .logo{width:56px;height:56px}
  .thumb{aspect-ratio:16/9;margin-bottom:12px}
  .logo span,.thumb span{font-size:9px;text-align:center;word-break:break-all;opacity:.7}
  .logo img,.thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .logo img{object-fit:contain;background:#fff}
  a{display:block;color:#7fe3d4;margin-top:10px}
  li{margin:10px 0;line-height:1.5}
  .chips{display:flex;flex-wrap:wrap;gap:14px}
  .chips span{font-size:22px;padding:14px 22px;border-radius:99px;background:#ffffff14;border:1px solid #7fe3d4;animation:apung 3s ease-in-out infinite}
  @keyframes apung{50%{transform:translateY(-12px)}}
  .hero{text-align:center;margin-top:64vh;font-size:18px}
  #tur{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);display:none;gap:10px;align-items:center;white-space:nowrap}
</style>
<button id="enter">✨ Enter the screen</button>
<div id="isi"></div>
<div id="tur"><button id="prev">Prev</button><span id="hitung"></span><button id="next">Next</button></div>`);

const $ = q => document.querySelector(q);
const jauh = innerWidth < 700 ? 1.8 : 1;
const cam = { x: 0, y: 8, z: 16, tx: 0, ty: 0.4, tz: 0 };
const ke = (o, durasi = 1.6) => gsap.to(cam, { ...o, duration: durasi, ease: 'power3.inOut', overwrite: true });
const MEJA = { x: 0, y: 3.5 * jauh, z: 8 * jauh, tx: 0, ty: 0.4, tz: 0 };
const sebar = { t: 0 };
let no = -1, tl;

const meja = v => scene.children.forEach(o => { if (o.isMesh) o.visible = v; });
function hpNyala(v) {
  gsap.to(hp.position, { y: v ? 0.95 : 0.16, duration: 1, overwrite: true });
  gsap.to(hp.rotation, { x: v ? Math.PI / 2 : 0, duration: 1, overwrite: true });
  gsap.to(layarHP.material.color, { r: v * 0.6, g: v * 0.6, b: v * 0.6, duration: 1, overwrite: true });
  gsap.to(lampu, { intensity: v ? 4 : 25, duration: 1, overwrite: true });
}

function tampil(i) {
  no = i;
  const isi = $('#isi'), akhirTur = i === HALAMAN.length - 1;
  isi.style.display = 'block';
  isi.className = i && !akhirTur ? 'ada' : '';
  isi.innerHTML = `<div class="wadah">${i ? '<button class="x" aria-label="Close">✕</button>' : ''}${HALAMAN[i]}</div>`;
  if (i) isi.querySelector('.x').onclick = reset;
  isi.scrollTop = 0;
  $('#tur').style.display = 'flex';
  $('#hitung').textContent = `${i + 1} / ${HALAMAN.length}`;
  $('#next').textContent = akhirTur ? 'Start over' : 'Next';
  partikel.visible = i === 0;
  meja(akhirTur);
  hpNyala(akhirTur);
  const jarak = Math.max(2.5, 2.6 / (0.828 * camera.aspect));
  // halaman terakhir: kembali ke meja, HP menyala di bawah kartu kontak
  ke(akhirTur ? { x: 2, y: 1.9, z: 0.6 + 2.8 * jauh, tx: 2, ty: 1.4, tz: 0.6 }
    : { x: 0, y: 0.92, z: jarak - 0.45, tx: 0, ty: 0.92, tz: -0.45 });
}

function reset() {
  no = -1;
  tl?.kill();
  partikel.visible = false;
  meja(true);
  hpNyala(false);
  $('#isi').style.display = $('#tur').style.display = 'none';
  $('#enter').style.display = 'block';
  ke(MEJA, 2);
}

$('#enter').onclick = () => {
  $('#enter').style.display = 'none';
  tl = gsap.timeline()
    .add(ke({ x: 0, y: 0.92, z: 0.5, tx: 0, ty: 0.92, tz: -0.5 }, 1.4))
    .add(() => { sebar.t = 0; tampil(0); gsap.to(sebar, { t: 1, duration: 2.2, ease: 'power2.inOut' }); }, 1.4);
};
const maju = () => no === HALAMAN.length - 1 ? reset() : tampil(no + 1);
const mundur = () => no > 0 ? tampil(no - 1) : reset();
$('#next').onclick = maju;
$('#prev').onclick = mundur;

// scroll pindah halaman hanya kalau isi sudah mentok
let jeda = 0;
addEventListener('wheel', e => {
  if (no < 0 || Date.now() < jeda) return;
  const el = $('#isi');
  if (e.deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) return;
  if (e.deltaY < 0 && el.scrollTop > 0) return;
  jeda = Date.now() + 900;
  e.deltaY > 0 ? maju() : mundur();
});
// HP: geser kiri / kanan
let x0 = 0, y0 = 0;
addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; });
addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
  if (no >= 0 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? maju() : mundur();
});

const mouse = new THREE.Vector2();
addEventListener('pointermove', e => mouse.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight));
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
});

gsap.to(lampu, { intensity: 25, duration: 1.5, delay: 0.5, ease: 'bounce.out' });
ke(MEJA, 3);

// ===== 3 TOMBOL DI MEJA =====
document.head.insertAdjacentHTML('beforeend', `<style>
  .label{position:fixed;transform:translate(-50%,-100%);white-space:nowrap}
  #box{position:fixed;inset:24px 16px auto auto;width:min(420px,calc(100% - 32px));max-height:70vh;overflow:auto;display:none;box-sizing:border-box;padding:20px;border-radius:20px;background:#141230ee;border:1px solid #fff3}
  #box h2{font-size:30px}
  #box .grid{grid-template-columns:1fr}
  @media(max-width:700px){#box{inset:auto 16px 16px;width:auto;max-height:50vh}}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<div id="box"></div>');
let buka = false;
function tutup() {
  buka = false;
  $('#box').style.display = 'none';
  $('#enter').style.display = 'block';
  hpNyala(false);
  ke(MEJA);
}
const label = [
  ['💻 Projects', 4, [0, 1.85, -0.5], { x: 0, y: 1.1, z: 3 * jauh, tx: 0, ty: 0.9, tz: -0.5 }],
  ['📚 Experience', 3, [-2.1, 0.85, 0.3], { x: -2.1, y: 2.6, z: 3 * jauh, tx: -1.6, ty: 0.2, tz: 0.3 }],
  ['📱 Contact', 7, [2.1, 0.65, 0.6], { x: 2, y: 1.3, z: 0.6 + 2.6 * jauh, tx: 2.3, ty: 0.9, tz: 0.6 }],
].map(([teks, hal, posisi, arah]) => {
  const el = document.createElement('button');
  el.textContent = teks;
  el.className = 'label';
  el.onclick = () => {
    buka = true;
    $('#enter').style.display = 'none';
    $('#box').innerHTML = `<button class="x" aria-label="Close">✕</button>${HALAMAN[hal]}`;
    $('#box').style.display = 'block';
    $('#box').scrollTop = 0;
    $('#box .x').onclick = tutup;
    hpNyala(hal === 7);
    ke(arah);
  };
  document.body.appendChild(el);
  return { el, titik: new THREE.Vector3(...posisi) };
});

renderer.setAnimationLoop(waktu => {
  const diMeja = !buka && $('#enter').style.display !== 'none';
  label.forEach(({ el, titik }) => {
    const p = titik.clone().project(camera);
    el.style.display = diMeja ? 'block' : 'none';
    el.style.left = (p.x + 1) / 2 * innerWidth + 'px';
    el.style.top = (1 - p.y) / 2 * innerHeight + 'px';
  });
  if (partikel.visible) {
    const p = geo.attributes.position.array, ledak = Math.sin(sebar.t * Math.PI);
    for (let i = 0; i < p.length; i++)
      p[i] = awal[i] + (akhir[i] - awal[i]) * sebar.t + Math.sin(i * 12.9) * ledak * 0.7 + Math.sin(waktu / 600 + i) * 0.004;
    geo.attributes.position.needsUpdate = true;
  }
  debu.rotation.y = Math.sin(waktu / 8000) * 0.2;
  camera.position.set(cam.x + mouse.x * 0.5, cam.y + mouse.y * 0.3, cam.z);
  camera.lookAt(cam.tx, cam.ty, cam.tz);
  composer.render();
});
