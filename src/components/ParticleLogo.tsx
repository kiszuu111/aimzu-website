// Hero animation: many small 3D spheres slowly assemble into the AIMZU monogram.
// Ported from the desktop app (same geometry). Loaded lazily so Three.js never blocks the first paint.
//  • gentle floating, spheres move away from the cursor
//  • fewer, simpler spheres on weaker / touch devices
//  • renders only while visible; static logo without WebGL or with prefers-reduced-motion

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { LOGO_HEIGHT, LOGO_POLYGONS, LOGO_WIDTH } from '../lib/logo';
import { StaticHeroLogo } from './LogoMark';
import { t } from '../content';

function sampleLogo(target: number): { points: Float32Array; width: number; height: number } {
  const pad = 20;
  const scaleL = 4;
  const W = Math.ceil(LOGO_WIDTH * scaleL) + pad * 2;
  const H = Math.ceil(LOGO_HEIGHT * scaleL) + pad * 2;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = '#fff';
  for (const poly of LOGO_POLYGONS) {
    ctx.beginPath();
    poly.forEach(([x, y], i) => (i ? ctx.lineTo(pad + x * scaleL, pad + y * scaleL) : ctx.moveTo(pad + x * scaleL, pad + y * scaleL)));
    ctx.closePath();
    ctx.fill();
  }
  const data = ctx.getImageData(0, 0, W, H).data;
  let minX = W, maxX = 0, minY = H, maxY = 0, filled = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (data[(y * W + x) * 4 + 3] > 128) {
        filled++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
  const step = Math.max(2, Math.sqrt(filled / target));
  const pts: number[] = [];
  const scale = 10 / (maxX - minX || 1);
  for (let y = minY; y <= maxY; y += step) {
    for (let x = minX; x <= maxX; x += step) {
      const ox = x + ((Math.round((y - minY) / step) % 2) * step) / 2;
      const ix = Math.round(ox);
      const iy = Math.round(y);
      if (ix > maxX) continue;
      if (data[(iy * W + ix) * 4 + 3] > 128) pts.push((ox - (minX + maxX) / 2) * scale, -(y - (minY + maxY) / 2) * scale);
    }
  }
  return { points: new Float32Array(pts), width: (maxX - minX) * scale, height: (maxY - minY) * scale };
}

function canUseWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function isLowEnd(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
}

export default function ParticleLogo({ height }: { height: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mode] = useState<'3d' | 'static'>(() => (canUseWebGL() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? '3d' : 'static'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || mode !== '3d') return;
    const low = isLowEnd();

    const renderer = new THREE.WebGLRenderer({ antialias: !low, alpha: true, powerPreference: low ? 'low-power' : 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, low ? 1.25 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    const { points, width: logoW, height: logoH } = sampleLogo(low ? 750 : 1900);
    const n = points.length / 2;
    const radius = (logoW / Math.sqrt(n)) * 0.36;
    const geo = new THREE.SphereGeometry(radius, low ? 8 : 14, low ? 6 : 10);
    const mat = new THREE.MeshStandardMaterial({ metalness: 0.45, roughness: 0.3 });
    const mesh = new THREE.InstancedMesh(geo, mat, n);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);

    const c1 = new THREE.Color('#397BFF');
    const c2 = new THREE.Color('#55C8FF');
    scene.add(new THREE.AmbientLight(0x6a7cb0, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(-4, 6, 8);
    const accent = new THREE.PointLight(c1, 60, 30, 1.6);
    accent.position.set(0, 0, 5);
    const rim = new THREE.PointLight(c2, 42, 30, 1.6);
    rim.position.set(6, -3, -3);
    scene.add(key, accent, rim);

    const pos = new Float32Array(n * 3);
    const vel = new Float32Array(n * 3);
    const tgt = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const tmp = new THREE.Color();
    const white = new THREE.Color('#ffffff');
    for (let i = 0; i < n; i++) {
      tgt[i * 3] = points[i * 2];
      tgt[i * 3 + 1] = points[i * 2 + 1];
      tgt[i * 3 + 2] = (Math.random() - 0.5) * radius * 3;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      const r = 7 + Math.random() * 9;
      pos[i * 3] = r * Math.sin(b) * Math.cos(a);
      pos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a) * 0.6;
      pos[i * 3 + 2] = r * Math.cos(b) - 5;
      size[i] = 0.75 + Math.random() * 0.5;
      phase[i] = Math.random() * Math.PI * 2;
      tmp.copy(c1).lerp(c2, (tgt[i * 3] + logoW / 2) / logoW);
      if (Math.random() < 0.06) tmp.lerp(white, 0.55);
      mesh.setColorAt(i, tmp);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    const fit = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = `${w}px`;
      renderer.domElement.style.height = `${h}px`;
      camera.aspect = w / Math.max(1, h);
      const vfov = (camera.fov * Math.PI) / 180;
      const distH = (logoH * 1.5) / (2 * Math.tan(vfov / 2));
      const distW = (logoW * 1.3) / (2 * Math.tan(vfov / 2) * camera.aspect);
      camera.position.set(0, 0, Math.max(distH, distW));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(host);

    // Cursor anywhere over the hero → point on the logo plane
    const mouse = new THREE.Vector3();
    let mouseActive = false;
    let mouseStrength = 0;
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const ndc = new THREE.Vector2();
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = host.getBoundingClientRect();
      const inside = e.clientX > rect.left - 80 && e.clientX < rect.right + 80 && e.clientY > rect.top - 80 && e.clientY < rect.bottom + 80;
      if (!inside) {
        mouseActive = false;
        return;
      }
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      mouseActive = !!ray.ray.intersectPlane(plane, mouse);
    };
    const onLeave = () => (mouseActive = false);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let raf = 0;
    let visible = true;
    const start = performance.now();
    let last = start;
    const m = mesh.instanceMatrix.array as Float32Array;
    const repelR = logoH * 0.55;
    let firstFrame = true;

    const step = (now: number) => {
      raf = 0;
      const dt = Math.min(2, (now - last) / 16.667);
      last = now;
      const t = (now - start) / 1000;
      const intro = Math.min(1, t / 2.2);
      const k = (0.008 + 0.045 * intro * intro) * dt;
      const damp = Math.pow(0.87, dt);
      mouseStrength += ((mouseActive ? 1 : 0) - mouseStrength) * 0.1 * dt;

      for (let i = 0; i < n; i++) {
        const ix = i * 3;
        let tx = tgt[ix];
        let ty = tgt[ix + 1] + Math.sin(t * 0.9 + phase[i]) * radius * 0.25;
        let tz = tgt[ix + 2] + Math.sin(t * 1.2 + tx * 0.9 + phase[i] * 0.3) * radius * 1.4;
        if (mouseStrength > 0.001) {
          const dx = pos[ix] - mouse.x;
          const dy = pos[ix + 1] - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < repelR * repelR) {
            const d = Math.sqrt(d2) + 1e-4;
            const f = (1 - d / repelR) ** 2 * mouseStrength;
            tx += (dx / d) * f * repelR * 0.9;
            ty += (dy / d) * f * repelR * 0.9;
            tz += f * repelR * 1.4;
          }
        }
        vel[ix] = (vel[ix] + (tx - pos[ix]) * k) * damp;
        vel[ix + 1] = (vel[ix + 1] + (ty - pos[ix + 1]) * k) * damp;
        vel[ix + 2] = (vel[ix + 2] + (tz - pos[ix + 2]) * k) * damp;
        pos[ix] += vel[ix] * dt;
        pos[ix + 1] += vel[ix + 1] * dt;
        pos[ix + 2] += vel[ix + 2] * dt;
        const s = size[i];
        const o = i * 16;
        m[o] = s; m[o + 1] = 0; m[o + 2] = 0; m[o + 3] = 0;
        m[o + 4] = 0; m[o + 5] = s; m[o + 6] = 0; m[o + 7] = 0;
        m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = s; m[o + 11] = 0;
        m[o + 12] = pos[ix]; m[o + 13] = pos[ix + 1]; m[o + 14] = pos[ix + 2]; m[o + 15] = 1;
      }
      mesh.instanceMatrix.needsUpdate = true;
      accent.position.x = Math.sin(t * 0.4) * logoW * 0.45 + (mouseActive ? mouse.x * 0.3 : 0);
      accent.position.y = Math.cos(t * 0.5) * logoH * 0.6;
      mesh.rotation.y = Math.sin(t * 0.25) * 0.07;
      mesh.rotation.x = Math.cos(t * 0.2) * 0.035;
      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        setReady(true);
      }
      if (visible) raf = requestAnimationFrame(step);
    };
    const resume = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      resume();
    });
    io.observe(host);
    const onVis = () => {
      visible = !document.hidden;
      resume();
    };
    document.addEventListener('visibilitychange', onVis);

    fit();
    resume();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      geo.dispose();
      mat.dispose();
      mesh.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [mode]);

  if (mode === 'static') return <StaticHeroLogo height={height} />;
  // The logo forms from the spheres – the canvas fades in with the first rendered frame
  return (
    <div className="relative w-full" style={{ height }} role="img" aria-label={t.meta.logoLabel}>
      <div ref={hostRef} className={`absolute inset-0 transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  );
}
