import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * SVK-01 DEEP FIELD — one continuous voyage.
 * Scroll is the throttle: a single damped progress value drives the camera
 * along one curve past ten stations. No competing timelines, no shake.
 */

export const STATIONS = [
  'HOME ORBIT', 'ABOUT · LUNA', 'SKILLS · GIANT', 'PROJECT 01', 'PROJECT 02',
  'PROJECT 03', 'CERTIFICATIONS · BELT', 'EDUCATION · NEBULA', 'RESUME · SOL', 'CONTACT · EVENT HORIZON',
];

const NOISE = /* glsl */`
  float hash(vec3 p){ p = fract(p * 0.3183099 + vec3(0.1,0.17,0.13)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float noise(vec3 x){
    vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i+vec3(0,0,0)), hash(i+vec3(1,0,0)), f.x),
                   mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
                   mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p){
    float v = 0.0; float a = 0.5;
    for(int i=0;i<5;i++){ v += a * noise(p); p = p * 2.03 + vec3(11.3); a *= 0.5; }
    return v;
  }
`;

const VERT = /* glsl */`
  varying vec3 vPos; varying vec3 vNormal; varying vec3 vWorld;
  void main(){
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

function planetMaterial(opts: {
  deep: string; land: string; high: string; atmo: string; scale?: number; sea?: number; bands?: boolean;
}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(opts.deep) },
      uLand: { value: new THREE.Color(opts.land) },
      uHigh: { value: new THREE.Color(opts.high) },
      uAtmo: { value: new THREE.Color(opts.atmo) },
      uScale: { value: opts.scale ?? 2.2 },
      uSea: { value: opts.sea ?? 0.52 },
      uBands: { value: opts.bands ? 1 : 0 },
      uSunDir: { value: new THREE.Vector3(0.65, 0.35, 0.7).normalize() },
    },
    vertexShader: VERT,
    fragmentShader: /* glsl */`
      uniform float uTime, uScale, uSea, uBands;
      uniform vec3 uDeep, uLand, uHigh, uAtmo, uSunDir;
      varying vec3 vPos; varying vec3 vNormal; varying vec3 vWorld;
      ${NOISE}
      void main(){
        vec3 n = normalize(vPos);
        float h;
        if (uBands > 0.5) {
          float bands = sin(n.y * 14.0 + fbm(n * 3.0 + uTime * 0.01) * 3.0);
          h = 0.5 + bands * 0.28 + fbm(n * 5.0) * 0.22;
        } else {
          h = fbm(n * uScale + vec3(4.7));
        }
        vec3 col = mix(uDeep, uLand, smoothstep(uSea - 0.06, uSea + 0.1, h));
        col = mix(col, uHigh, smoothstep(uSea + 0.22, uSea + 0.42, h));
        float clouds = smoothstep(0.58, 0.78, fbm(n * 3.4 + vec3(uTime * 0.008, 0.0, 2.0)));
        col = mix(col, vec3(1.0), clouds * 0.35);
        vec3 N = normalize(vNormal);
        float diff = clamp(dot(N, uSunDir), 0.0, 1.0);
        float night = smoothstep(0.0, -0.25, dot(N, uSunDir));
        vec3 lit = col * (0.07 + diff * 1.15);
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(dot(N, viewDir), 0.0, 1.0), 2.6);
        lit += uAtmo * fres * (0.35 + diff * 1.1);
        lit += uAtmo * night * 0.04;
        gl_FragColor = vec4(lit, 1.0);
      }
    `,
  });
}

function glowSprite(color: string, scale: number, opacity = 0.55) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, color); g.addColorStop(0.35, color + '55'); g.addColorStop(1, 'transparent');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({
    map: tex, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  spr.scale.setScalar(scale);
  return spr;
}

export default function Universe({ onFallback, onStation }: {
  onFallback: () => void; onStation: (i: number, p: number) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stationRef = useRef(onStation);
  stationRef.current = onStation;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 760;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance' });
    } catch { onFallback(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.4 : 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03040a);
    const camera = new THREE.PerspectiveCamera(isMobile ? 72 : 55, window.innerWidth / window.innerHeight, 0.1, 900);

    scene.add(new THREE.AmbientLight(0x334466, 0.7));
    const sunLight = new THREE.DirectionalLight(0xfff2dd, 2.2);
    sunLight.position.set(30, 18, 20);
    scene.add(sunLight);

    const animated: { obj: THREE.Object3D; speed: number; mats?: THREE.ShaderMaterial[] }[] = [];
    const shaderMats: THREE.ShaderMaterial[] = [];

    // ——— Nebula sky dome ———
    const nebula = new THREE.Mesh(
      new THREE.SphereGeometry(420, 32, 24),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: /* glsl */`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */`
          uniform float uTime; varying vec3 vDir;
          ${NOISE}
          void main(){
            vec3 d = normalize(vDir);
            float n1 = fbm(d * 2.6 + vec3(1.7));
            float n2 = fbm(d * 5.2 - vec3(3.1) + uTime * 0.004);
            vec3 col = vec3(0.012, 0.016, 0.045);
            col += vec3(0.10, 0.05, 0.28) * smoothstep(0.45, 0.85, n1);
            col += vec3(0.02, 0.22, 0.30) * smoothstep(0.55, 0.95, n2) * 0.8;
            col += vec3(0.45, 0.16, 0.05) * pow(smoothstep(0.62, 0.98, n1 * n2 * 1.9), 2.0);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    shaderMats.push(nebula.material as THREE.ShaderMaterial);
    scene.add(nebula);

    // ——— Starfield (two depths, twinkling) ———
    function stars(count: number, size: number, spread: number, zMin: number, zMax: number) {
      const pos = new Float32Array(count * 3);
      const phase = new Float32Array(count);
      const tint = new Float32Array(count * 3);
      const palette = [new THREE.Color(0xffffff), new THREE.Color(0xbfd8ff), new THREE.Color(0xffe3c2), new THREE.Color(0x9ff5e8)];
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spread;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.62;
        pos[i * 3 + 2] = zMin - Math.random() * (zMin - zMax);
        phase[i] = Math.random() * Math.PI * 2;
        const c = palette[Math.floor(Math.random() * palette.length)];
        tint.set([c.r, c.g, c.b], i * 3);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
      geo.setAttribute('aTint', new THREE.BufferAttribute(tint, 3));
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uSize: { value: size } },
        vertexShader: /* glsl */`
          attribute float aPhase; attribute vec3 aTint;
          uniform float uTime, uSize; varying vec3 vTint; varying float vTw;
          void main(){
            vTint = aTint;
            vTw = 0.65 + 0.35 * sin(uTime * 1.7 + aPhase);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = uSize * vTw * (140.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */`
          varying vec3 vTint; varying float vTw;
          void main(){
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.05, d) * vTw;
            gl_FragColor = vec4(vTint, a);
          }
        `,
      });
      shaderMats.push(mat);
      return new THREE.Points(geo, mat);
    }
    scene.add(stars(isMobile ? 2600 : 6500, 2.4, 260, 30, -380));
    scene.add(stars(isMobile ? 500 : 1300, 4.2, 180, 20, -360));

    // ——— Station bodies ———
    function addPlanet(x: number, y: number, z: number, r: number, mat: THREE.ShaderMaterial, glow: string, glowScale: number, speed = 0.02) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 48), mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      const g = glowSprite(glow, glowScale, 0.5);
      g.position.copy(mesh.position);
      scene.add(g);
      shaderMats.push(mat);
      animated.push({ obj: mesh, speed });
      return mesh;
    }

    // 00 Home — the homeworld
    addPlanet(4.6, 0.4, -8, 3.1,
      planetMaterial({ deep: '#062a52', land: '#1d7a5f', high: '#e8f2e4', atmo: '#3fa9ff', scale: 2.4, sea: 0.5 }),
      '#2f7fe0', 13);
    // 01 About — Luna
    addPlanet(-5.2, 1.2, -42, 1.9,
      planetMaterial({ deep: '#3a3a40', land: '#8b8b93', high: '#e6e6ea', atmo: '#aab4c8', scale: 3.4, sea: 0.42 }),
      '#8d99b5', 7.5, 0.012);
    // 02 Skills — ringed gas giant
    const giant = addPlanet(5.4, 0.2, -76, 3.5,
      planetMaterial({ deep: '#7a3b16', land: '#d98e4a', high: '#f7e3bd', atmo: '#ffb36b', bands: true, sea: 0.5 }),
      '#e08a3c', 15, 0.014);
    const ringMat = new THREE.ShaderMaterial({
      transparent: true, side: THREE.DoubleSide, depthWrite: false,
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */`
        varying vec2 vUv;
        void main(){
          float r = length(vUv - 0.5) * 2.0;
          float bands = 0.55 + 0.45 * sin(r * 90.0);
          float a = smoothstep(0.52, 0.62, r) * smoothstep(1.0, 0.86, r) * (0.25 + bands * 0.5);
          gl_FragColor = vec4(vec3(0.98, 0.82, 0.58), a);
        }
      `,
    });
    const rings = new THREE.Mesh(new THREE.RingGeometry(4.4, 7.6, 128, 1), ringMat);
    rings.position.copy(giant.position);
    rings.rotation.x = -Math.PI / 2.35;
    rings.rotation.y = 0.25;
    scene.add(rings);
    // skill moons
    for (let i = 0; i < 5; i++) {
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(0.32 + (i % 3) * 0.1, 24, 18),
        new THREE.MeshStandardMaterial({ color: [0xcfd8e6, 0xe8c9a0, 0x9fd8cc, 0xd8d2c4, 0xb9c4de][i], roughness: 0.6 })
      );
      moon.userData.orbit = { r: 8.6 + i * 1.15, speed: 0.14 - i * 0.016, phase: i * 1.35, center: giant.position.clone() };
      scene.add(moon);
      animated.push({ obj: moon, speed: 0 });
    }
    // 03–05 Projects
    addPlanet(-4.8, 0.3, -110, 2.7,
      planetMaterial({ deep: '#04383a', land: '#12836f', high: '#c9f5df', atmo: '#2fe0b8', scale: 2.6, sea: 0.5 }),
      '#17b894', 11.5);
    addPlanet(4.9, 0.5, -144, 2.8,
      planetMaterial({ deep: '#4a1608', land: '#c2501e', high: '#ffd9a8', atmo: '#ff7a3c', scale: 2.8, sea: 0.48 }),
      '#e05a24', 12);
    addPlanet(-4.9, 0.2, -178, 2.75,
      planetMaterial({ deep: '#1c1445', land: '#5b4bc4', high: '#d9d2ff', atmo: '#8f7bff', scale: 2.5, sea: 0.5 }),
      '#6a55e0', 11.5);
    // 06 Certifications — asteroid belt + station ring
    const beltCenter = new THREE.Vector3(4.9, 0.4, -212);
    const rockGeo = new THREE.DodecahedronGeometry(0.32, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x8a7f70, roughness: 0.95, flatShading: true });
    const rockCount = isMobile ? 260 : 620;
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < rockCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 4.2 + Math.random() * 4.6;
      dummy.position.set(
        beltCenter.x + Math.cos(a) * rad,
        beltCenter.y + (Math.random() - 0.5) * 2.4,
        beltCenter.z + Math.sin(a) * rad * 0.55
      );
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      dummy.scale.setScalar(0.18 + Math.random() * 0.75);
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
    }
    scene.add(rocks);
    animated.push({ obj: rocks, speed: 0.008 });
    const station = new THREE.Group();
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.14, 16, 72),
      new THREE.MeshStandardMaterial({ color: 0xc7ccd6, roughness: 0.3, metalness: 0.85 })
    );
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.3, 2.2, 20),
      new THREE.MeshStandardMaterial({ color: 0x9aa3b2, roughness: 0.35, metalness: 0.85 })
    );
    hub.rotation.z = Math.PI / 2;
    station.add(torus, hub);
    station.position.copy(beltCenter);
    station.rotation.x = 0.5;
    scene.add(station);
    animated.push({ obj: station, speed: 0.05 });
    const beltGlow = glowSprite('#d8b98a', 13, 0.32);
    beltGlow.position.copy(beltCenter);
    scene.add(beltGlow);
    // 07 Education — nebula nursery (young stars)
    const nursery = new THREE.Vector3(-4.4, 0.6, -246);
    for (let i = 0; i < 7; i++) {
      const s = glowSprite(['#7fd4ff', '#ffb36b', '#c9b8ff', '#8ff5d8'][i % 4], 3.4 + (i % 3), 0.75);
      s.position.set(nursery.x + (Math.random() - 0.5) * 7, nursery.y + (Math.random() - 0.5) * 4.4, nursery.z + (Math.random() - 0.5) * 4);
      scene.add(s);
    }
    addPlanet(nursery.x + 1.2, nursery.y - 0.4, nursery.z - 2, 1.7,
      planetMaterial({ deep: '#0a2e4a', land: '#2a7ab8', high: '#eaf6ff', atmo: '#5cc4ff', scale: 3.0, sea: 0.55 }),
      '#3d9be0', 8, 0.016);
    // 08 Resume — Sol
    const sunMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: VERT,
      fragmentShader: /* glsl */`
        uniform float uTime; varying vec3 vPos; varying vec3 vNormal; varying vec3 vWorld;
        ${NOISE}
        void main(){
          vec3 n = normalize(vPos);
          float plasma = fbm(n * 3.2 + vec3(uTime * 0.03));
          float granule = fbm(n * 9.0 - vec3(uTime * 0.05));
          vec3 col = mix(vec3(0.85, 0.28, 0.02), vec3(1.0, 0.62, 0.12), plasma);
          col = mix(col, vec3(1.0, 0.92, 0.62), smoothstep(0.55, 0.85, granule));
          vec3 viewDir = normalize(cameraPosition - vWorld);
          float fres = pow(1.0 - clamp(dot(normalize(vNormal), viewDir), 0.0, 1.0), 1.6);
          col += vec3(1.0, 0.45, 0.1) * fres * 1.6;
          gl_FragColor = vec4(col * 1.7, 1.0);
        }
      `,
    });
    shaderMats.push(sunMat);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(3.6, 64, 48), sunMat);
    sun.position.set(3.8, 1.0, -282);
    scene.add(sun);
    const corona = glowSprite('#ff8a2a', 26, 0.8);
    corona.position.copy(sun.position);
    scene.add(corona);
    animated.push({ obj: sun, speed: 0.006 });
    // 09 Contact — the event horizon
    const hole = new THREE.Group();
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.55, 48, 36), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    const photon = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.045, 12, 128),
      new THREE.MeshBasicMaterial({ color: 0xffd9a8 })
    );
    const diskMat = new THREE.ShaderMaterial({
      transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */`
        uniform float uTime; varying vec2 vUv;
        void main(){
          vec2 c = vUv - 0.5;
          float r = length(c) * 2.0;
          float ang = atan(c.y, c.x);
          float swirl = 0.6 + 0.4 * sin(ang * 3.0 - uTime * 1.4 + r * 9.0);
          float a = smoothstep(0.34, 0.5, r) * smoothstep(1.0, 0.55, r);
          vec3 col = mix(vec3(1.0, 0.85, 0.55), vec3(0.95, 0.32, 0.05), smoothstep(0.4, 1.0, r));
          gl_FragColor = vec4(col * swirl * 1.8, a * 0.95);
        }
      `,
    });
    shaderMats.push(diskMat);
    const disk = new THREE.Mesh(new THREE.RingGeometry(1.8, 4.6, 128, 1), diskMat);
    disk.rotation.x = -Math.PI / 2.25;
    hole.add(core, photon, disk);
    hole.position.set(0, 0.6, -318);
    scene.add(hole);
    const holeGlow = glowSprite('#ff9a4d', 15, 0.5);
    holeGlow.position.copy(hole.position);
    scene.add(holeGlow);
    animated.push({ obj: hole, speed: 0.01 });

    // Shooting stars occasionally
    const meteors: { line: THREE.Line; life: number; vel: THREE.Vector3 }[] = [];

    // ——— Camera voyage ———
    const camPts: THREE.Vector3[] = [];
    const lookPts: THREE.Vector3[] = [];
    const stationZ = [0, -34, -68, -102, -136, -170, -204, -238, -272, -304];
    const bodyX = [4.6, -5.2, 5.4, -4.8, 4.9, -4.9, 3.6, -3.2, 3.8, 0];
    stationZ.forEach((z, i) => {
      camPts.push(new THREE.Vector3(i % 2 ? 1.6 : -1.6, 1.5, z + 13));
      lookPts.push(new THREE.Vector3(bodyX[i] * 0.72, 0.4, z - 6));
    });
    const camCurve = new THREE.CatmullRomCurve3(camPts, false, 'catmullrom', 0.12);
    const lookCurve = new THREE.CatmullRomCurve3(lookPts, false, 'catmullrom', 0.12);

    // ——— Post: bloom (desktop) ———
    let composer: EffectComposer | null = null;
    if (!isMobile) {
      try {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.85, 0.75, 0.72);
        composer.addPass(bloom);
        composer.addPass(new OutputPass());
      } catch { composer = null; }
    }

    let pointerX = 0, pointerY = 0, smoothP = 0, raf = 0, running = true, lastStation = -1;
    let anchors: number[] = []; let anchorsAt = -10;
    const clock = new THREE.Clock();
    const tmpCam = new THREE.Vector3(); const tmpLook = new THREE.Vector3();

    const onPointer = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.fov = window.innerWidth < 760 ? 72 : 55;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer?.setSize(window.innerWidth, window.innerHeight);
    };
    const onVis = () => { running = !document.hidden; if (running) { clock.getDelta(); loop(); } };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);

    function spawnMeteor() {
      const start = new THREE.Vector3(
        camera.position.x + (Math.random() - 0.5) * 40,
        camera.position.y + 8 + Math.random() * 8,
        camera.position.z - 30 - Math.random() * 30
      );
      const vel = new THREE.Vector3(-14 - Math.random() * 8, -6 - Math.random() * 4, 0);
      const geo = new THREE.BufferGeometry().setFromPoints([start, start.clone().addScaledVector(vel, -0.14)]);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }));
      scene.add(line);
      meteors.push({ line, life: 0, vel });
    }

    function loop() {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);
      const t = clock.elapsedTime;
      // Sync camera to DOM stations: progress i/(n-1) exactly when station i's panel is centred.
      if (!anchors.length || t - anchorsAt > 1.5) {
        anchorsAt = t;
        const secs = [...document.querySelectorAll<HTMLElement>('main section')];
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        anchors = secs.map((el, i) => i === 0 ? 0 : i === secs.length - 1 ? maxScroll
          : Math.min(maxScroll, Math.max(0, el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2 - window.innerHeight / 2)));
      }
      let target = 0;
      if (anchors.length > 1) {
        const y = window.scrollY;
        let i = 0;
        while (i < anchors.length - 2 && y > anchors[i + 1]) i++;
        const span = Math.max(1, anchors[i + 1] - anchors[i]);
        const local = Math.min(1, Math.max(0, (y - anchors[i]) / span));
        target = (i + local) / (anchors.length - 1);
      }
      // One damped value. This is the entire scroll system.
      smoothP += (target - smoothP) * (reduced ? 1 : 1 - Math.exp(-Math.min(rawDt, 0.5) * 3.4));
      camCurve.getPoint(smoothP, tmpCam);
      lookCurve.getPoint(smoothP, tmpLook);
      camera.position.set(tmpCam.x + pointerX * 0.7, tmpCam.y - pointerY * 0.45, tmpCam.z);
      camera.lookAt(tmpLook);
      nebula.position.copy(camera.position);

      const stationIdx = Math.min(STATIONS.length - 1, Math.round(smoothP * (STATIONS.length - 1)));
      if (stationIdx !== lastStation) { lastStation = stationIdx; stationRef.current(stationIdx, smoothP); }
      else stationRef.current(stationIdx, smoothP);

      if (!reduced) {
        shaderMats.forEach((m) => { if (m.uniforms.uTime) m.uniforms.uTime.value = t; });
        animated.forEach(({ obj, speed }) => {
          obj.rotation.y += speed * dt * 3;
          const orbit = obj.userData.orbit;
          if (orbit) {
            const a = orbit.phase + t * orbit.speed;
            obj.position.set(
              orbit.center.x + Math.cos(a) * orbit.r,
              orbit.center.y + Math.sin(a * 2) * 0.5,
              orbit.center.z + Math.sin(a) * orbit.r * 0.42
            );
          }
        });
        rings.rotation.z = t * 0.01;
        if (Math.random() < dt * 0.22) spawnMeteor();
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life += dt;
          m.line.position.addScaledVector(m.vel, dt);
          (m.line.material as THREE.LineBasicMaterial).opacity = Math.max(0, 0.9 - m.life * 1.1);
          if (m.life > 0.9) { scene.remove(m.line); m.line.geometry.dispose(); meteors.splice(i, 1); }
        }
      }
      if (composer) composer.render();
      else renderer.render(scene, camera);
    }
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line) {
          o.geometry.dispose();
          const m = o.material as THREE.Material | THREE.Material[];
          (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose());
        }
        if (o instanceof THREE.Sprite) { o.material.map?.dispose(); o.material.dispose(); }
      });
      composer?.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [onFallback]);

  return <div ref={mountRef} className="universe" aria-hidden="true" />;
}
