import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * GalaxyBackground — "Neural Nebula"
 * A cinematic, fully-3D WebGL backdrop for SotuvchiAI.
 *
 *  · Deep-space depth fog + far starfield
 *  · A glowing wireframe "AI core" (icosahedron) that breathes and rotates
 *  · A soft-sprite particle nebula that drifts and swirls around the core
 *  · Live neural network — nodes that float and wire themselves together
 *  · Mouse parallax + gentle scroll dolly
 *
 * Brand palette: deep black → electric cyan (#00c8ff / #00e5ff) → white.
 */

const CYAN = 0x00c8ff;
const CYAN_BRIGHT = 0x00e5ff;

/** Build a soft radial-gradient sprite so points glow instead of showing as squares. */
function makeGlowTexture(inner: string, outer: string): THREE.Texture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, outer);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const GalaxyBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // ─── SCENE / CAMERA / RENDERER ──────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02040c, 0.045);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const glowTex = makeGlowTexture('rgba(255,255,255,1)', 'rgba(0,200,255,0.9)');
    const disposables: { dispose: () => void }[] = [glowTex];

    // ─── FAR STARFIELD ──────────────────────────────────────────────────────
    const STAR_COUNT = isMobile ? 1400 : 3200;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      // distribute on a large sphere shell so parallax feels deep
      const r = 30 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xbfe8ff, size: 0.13, transparent: true, opacity: 0.65,
      sizeAttenuation: true, depthWrite: false, fog: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    disposables.push(starGeo, starMat);

    // ─── NEBULA PARTICLE CLOUD ──────────────────────────────────────────────
    // A flattened, swirling ellipsoid of soft glowing motes around the core.
    const NEBULA_COUNT = isMobile ? 2600 : 6000;
    const nebGeo = new THREE.BufferGeometry();
    const nebPos = new Float32Array(NEBULA_COUNT * 3);
    const nebCol = new Float32Array(NEBULA_COUNT * 3);
    const nebSeed = new Float32Array(NEBULA_COUNT); // per-particle swirl radius
    const cInner = new THREE.Color(CYAN_BRIGHT);
    const cOuter = new THREE.Color(0x0033aa);
    const cWhite = new THREE.Color(0xffffff);
    for (let i = 0; i < NEBULA_COUNT; i++) {
      const radius = Math.pow(Math.random(), 0.7) * 11;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * (2.2 + radius * 0.35);
      nebPos[i * 3] = Math.cos(angle) * radius;
      nebPos[i * 3 + 1] = y;
      nebPos[i * 3 + 2] = Math.sin(angle) * radius;
      nebSeed[i] = radius;

      const t = radius / 11;
      const col = cInner.clone().lerp(cOuter, t);
      if (Math.random() < 0.08) col.lerp(cWhite, 0.7); // a few white sparkles
      nebCol[i * 3] = col.r;
      nebCol[i * 3 + 1] = col.g;
      nebCol[i * 3 + 2] = col.b;
    }
    nebGeo.setAttribute('position', new THREE.BufferAttribute(nebPos, 3));
    nebGeo.setAttribute('color', new THREE.BufferAttribute(nebCol, 3));
    const nebMat = new THREE.PointsMaterial({
      size: 0.16, map: glowTex, vertexColors: true, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    });
    const nebula = new THREE.Points(nebGeo, nebMat);
    nebula.rotation.x = 0.35;
    scene.add(nebula);
    disposables.push(nebGeo, nebMat);

    // ─── AI CORE (glowing wireframe icosahedron) ────────────────────────────
    const coreGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: CYAN_BRIGHT, wireframe: true, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const core = new THREE.Mesh(icoGeo, wireMat);
    coreGroup.add(core);
    disposables.push(icoGeo, wireMat);

    // inner solid glow shell
    const shellGeo = new THREE.IcosahedronGeometry(1.6, 2);
    const shellMat = new THREE.MeshBasicMaterial({
      color: CYAN, transparent: true, opacity: 0.08,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    coreGroup.add(shell);
    disposables.push(shellGeo, shellMat);

    // bright vertex points on the core
    const coreDots = new THREE.Points(
      icoGeo,
      new THREE.PointsMaterial({
        color: 0xffffff, size: 0.22, map: glowTex, transparent: true, opacity: 0.95,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }),
    );
    coreGroup.add(coreDots);
    disposables.push(coreDots.material as THREE.Material);

    // soft halo sprite behind the core
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowTexture('rgba(0,220,255,0.55)', 'rgba(0,120,255,0.2)'),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    halo.scale.set(9, 9, 1);
    coreGroup.add(halo);
    disposables.push(halo.material.map as THREE.Texture, halo.material);

    scene.add(coreGroup);

    // ─── ORBITING RINGS ─────────────────────────────────────────────────────
    const makeRing = (radius: number, tube: number, opacity: number, color: number) => {
      const g = new THREE.TorusGeometry(radius, tube, 10, 160);
      const m = new THREE.MeshBasicMaterial({
        color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      disposables.push(g, m);
      return new THREE.Mesh(g, m);
    };
    const ring1 = makeRing(3.4, 0.015, 0.5, CYAN_BRIGHT);
    ring1.rotation.x = Math.PI * 0.5;
    coreGroup.add(ring1);
    const ring2 = makeRing(4.3, 0.01, 0.3, CYAN);
    ring2.rotation.x = Math.PI * 0.32;
    ring2.rotation.y = Math.PI * 0.15;
    coreGroup.add(ring2);

    // ─── NEURAL NETWORK NODES + LIVE CONNECTIONS ────────────────────────────
    const NODE_COUNT = isMobile ? 26 : 44;
    const BOUND = new THREE.Vector3(9, 5, 5);
    const CONNECT_DIST = 3.2;
    const nodePos: THREE.Vector3[] = [];
    const nodeVel: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodePos.push(new THREE.Vector3(
        (Math.random() - 0.5) * BOUND.x * 2,
        (Math.random() - 0.5) * BOUND.y * 2,
        (Math.random() - 0.5) * BOUND.z * 2,
      ));
      nodeVel.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.012,
        (Math.random() - 0.5) * 0.012,
        (Math.random() - 0.5) * 0.012,
      ));
    }

    // node glow points
    const nodeGeo = new THREE.BufferGeometry();
    const nodeArr = new Float32Array(NODE_COUNT * 3);
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodeArr, 3));
    const nodePoints = new THREE.Points(nodeGeo, new THREE.PointsMaterial({
      color: CYAN_BRIGHT, size: 0.3, map: glowTex, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(nodePoints);
    disposables.push(nodeGeo, nodePoints.material as THREE.Material);

    // dynamic connection lines (fixed max buffer, draw-range updated per frame)
    const MAX_SEG = NODE_COUNT * 6;
    const lineGeo = new THREE.BufferGeometry();
    const linePos = new Float32Array(MAX_SEG * 2 * 3);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3).setUsage(THREE.DynamicDrawUsage));
    const lineMat = new THREE.LineBasicMaterial({
      color: CYAN, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);
    disposables.push(lineGeo, lineMat);

    // ─── INTERACTION STATE ──────────────────────────────────────────────────
    const target = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5);
      target.y = (e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMouseMove);

    let scrollY = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // pause when tab hidden (perf + battery)
    let running = true;
    const onVisibility = () => { running = !document.hidden; if (running) animate(); };
    document.addEventListener('visibilitychange', onVisibility);

    // ─── ANIMATION LOOP ─────────────────────────────────────────────────────
    let frameId = 0;
    let t = 0;
    const nodePosAttr = nodeGeo.attributes.position as THREE.BufferAttribute;
    const linePosAttr = lineGeo.attributes.position as THREE.BufferAttribute;

    const animate = () => {
      if (!running) return;
      frameId = requestAnimationFrame(animate);
      t += prefersReduced ? 0.0015 : 0.006;

      // core breathing + rotation
      coreGroup.rotation.y = t * 0.3;
      coreGroup.rotation.x = Math.sin(t * 0.4) * 0.15;
      const breathe = 1 + Math.sin(t * 1.6) * 0.04;
      core.scale.setScalar(breathe);
      shellMat.opacity = 0.06 + Math.sin(t * 1.6) * 0.03;
      halo.material.opacity = 0.55 + Math.sin(t * 1.2) * 0.12;
      ring1.rotation.z = t * 0.4;
      ring2.rotation.z = -t * 0.28;

      // nebula slow swirl
      nebula.rotation.y = t * 0.05;
      stars.rotation.y = t * 0.01;

      // update neural nodes (drift + bounce)
      for (let i = 0; i < NODE_COUNT; i++) {
        const p = nodePos[i], v = nodeVel[i];
        p.addScaledVector(v, prefersReduced ? 0.3 : 1);
        if (p.x > BOUND.x || p.x < -BOUND.x) v.x *= -1;
        if (p.y > BOUND.y || p.y < -BOUND.y) v.y *= -1;
        if (p.z > BOUND.z || p.z < -BOUND.z) v.z *= -1;
        nodeArr[i * 3] = p.x; nodeArr[i * 3 + 1] = p.y; nodeArr[i * 3 + 2] = p.z;
      }
      nodePosAttr.needsUpdate = true;

      // rebuild connections
      let seg = 0;
      for (let i = 0; i < NODE_COUNT && seg < MAX_SEG; i++) {
        for (let j = i + 1; j < NODE_COUNT && seg < MAX_SEG; j++) {
          const a = nodePos[i], b = nodePos[j];
          const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
          if (dx * dx + dy * dy + dz * dz < CONNECT_DIST * CONNECT_DIST) {
            const o = seg * 6;
            linePos[o] = a.x; linePos[o + 1] = a.y; linePos[o + 2] = a.z;
            linePos[o + 3] = b.x; linePos[o + 4] = b.y; linePos[o + 5] = b.z;
            seg++;
          }
        }
      }
      lineGeo.setDrawRange(0, seg * 2);
      linePosAttr.needsUpdate = true;

      // camera parallax (mouse) + subtle scroll dolly
      const scrollFactor = scrollY / Math.max(window.innerHeight, 1);
      camera.position.x += (target.x * 3 - camera.position.x) * 0.04;
      camera.position.y += (-target.y * 2 + scrollFactor * 1.5 - camera.position.y) * 0.04;
      camera.position.z = 12 + scrollFactor * 2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    // ─── CLEANUP ────────────────────────────────────────────────────────────
    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        background:
          'radial-gradient(ellipse 120% 90% at 50% 22%, #061633 0%, #030b1c 42%, #01050f 72%, #000208 100%)',
      }}
    />
  );
};
