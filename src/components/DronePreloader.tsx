'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

export const DronePreloader: React.FC = () => {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [webglOk, setWebglOk] = useState(true);

  const canvasMountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) {
      setVisible(false);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setVisible(false);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const minDuration = 2400;
    const hardCap = 3100;

    const tick = (now: number) => {
      const elapsed = now - start;
      const docReady = document.readyState === 'complete';
      const rawPct = Math.min(100, (elapsed / minDuration) * 100);
      const eased = 100 * (1 - Math.pow(1 - rawPct / 100, 1.35));
      const clamped = Math.min(100, Math.round(eased));
      progressRef.current = clamped;
      setProgress(clamped);

      if ((rawPct >= 100 && docReady) || elapsed >= hardCap) {
        progressRef.current = 100;
        setProgress(100);
        setTimeout(() => setVisible(false), 260);
        return;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isAdmin]);

  // Real-Time Three.js WebGL 3D Exploded-to-Assembled Quadcopter Scene
  useEffect(() => {
    if (!visible || isAdmin) return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglOk(false);
      return;
    }

    const width = mount.clientWidth || 560;
    const height = mount.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.45, 3.85);
    camera.lookAt(0, 0, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Aerospace Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfec44f, 3.2);
    keyLight.position.set(4.5, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
    rimLight.position.set(-5, 3.5, -4);
    scene.add(rimLight);

    const underFill = new THREE.DirectionalLight(0xfef3c7, 0.95);
    underFill.position.set(0, -4, 3);
    scene.add(underFill);

    // Drone Master Assembly Group
    const droneGroup = new THREE.Group();
    scene.add(droneGroup);

    // Shared PBR Materials
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x15171c,
      roughness: 0.28,
      metalness: 0.85,
      transparent: true,
      opacity: 0,
    });
    const chassisPlateMat = new THREE.MeshStandardMaterial({
      color: 0x1e2128,
      roughness: 0.35,
      metalness: 0.72,
      transparent: true,
      opacity: 0,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfec44f,
      roughness: 0.22,
      metalness: 0.92,
      transparent: true,
      opacity: 0,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xfec44f,
      transparent: true,
      opacity: 0.95,
    });
    const cyanGlowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const amberGlowMat = new THREE.MeshBasicMaterial({ color: 0xfec44f });

    // Helper: creates both solid mesh and crisp golden CAD wireframe overlay
    const addCadPart = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material
    ) => {
      const solid = new THREE.Mesh(geo, mat);
      const edges = new THREE.EdgesGeometry(geo, 22);
      const wire = new THREE.LineSegments(edges, wireMat);
      const holder = new THREE.Group();
      holder.add(solid);
      holder.add(wire);
      parent.add(holder);
      return holder;
    };

    // 1. Center Monocoque Core
    const coreGroup = new THREE.Group();
    const bottomPlate = addCadPart(coreGroup, new THREE.CylinderGeometry(0.56, 0.48, 0.14, 8), carbonMat);
    bottomPlate.rotation.y = Math.PI / 8;
    droneGroup.add(coreGroup);

    // 2. Top Avionics Canopy (starts exploded upward along +Y)
    const canopyGroup = new THREE.Group();
    const canopy = addCadPart(canopyGroup, new THREE.CylinderGeometry(0.32, 0.46, 0.18, 6), chassisPlateMat);
    canopy.rotation.y = Math.PI / 6;
    const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.015, 10, 32), goldMat);
    beaconRing.rotation.x = Math.PI / 2;
    beaconRing.position.y = 0.095;
    canopyGroup.add(beaconRing);
    droneGroup.add(canopyGroup);

    // 3. Forward Tactical Optical Pod (starts exploded along +Z)
    const gimbalGroup = new THREE.Group();
    addCadPart(gimbalGroup, new THREE.BoxGeometry(0.24, 0.18, 0.24), carbonMat);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.1, 20), cyanGlowMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.z = 0.13;
    gimbalGroup.add(lens);
    droneGroup.add(gimbalGroup);

    // 4. Four Tapered Diagonal Carbon Arms + 2500KV Stators + Spinning 3-Blade Props
    const armDirs = [
      { dx: 1, dz: 1, angle: Math.PI / 4, cw: true },
      { dx: -1, dz: 1, angle: -Math.PI / 4, cw: false },
      { dx: 1, dz: -1, angle: -Math.PI / 4, cw: false },
      { dx: -1, dz: -1, angle: Math.PI / 4, cw: true },
    ];

    const armUnits: Array<{
      group: THREE.Group;
      baseDirX: number;
      baseDirZ: number;
      rotor: THREE.Group;
      disc: THREE.Mesh;
      cw: boolean;
    }> = [];

    armDirs.forEach((cfg, idx) => {
      const unit = new THREE.Group();
      const armReach = 0.86;
      const mx = cfg.dx * armReach * 0.707;
      const mz = cfg.dz * armReach * 0.707;

      // Carbon truss arm
      const armBar = addCadPart(unit, new THREE.BoxGeometry(0.09, 0.055, armReach), carbonMat);
      armBar.position.set(mx * 0.55, 0, mz * 0.55);
      armBar.rotation.y = Math.atan2(mx, mz);

      // Motor stator housing + gold bell
      const motorBase = addCadPart(unit, new THREE.CylinderGeometry(0.145, 0.16, 0.07, 16), carbonMat);
      motorBase.position.set(mx, 0.02, mz);

      const motorBell = addCadPart(unit, new THREE.CylinderGeometry(0.12, 0.12, 0.12, 16), goldMat);
      motorBell.position.set(mx, 0.11, mz);

      // Protective Duct / Shroud wireframe + carbon lip
      const shroud = addCadPart(unit, new THREE.TorusGeometry(0.37, 0.022, 8, 36), chassisPlateMat);
      shroud.rotation.x = Math.PI / 2;
      shroud.position.set(mx, 0.14, mz);

      // Spinning 3-Blade Propeller
      const rotor = new THREE.Group();
      rotor.position.set(mx, 0.19, mz);
      const bladeGeo = new THREE.BoxGeometry(0.66, 0.014, 0.065);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(bladeGeo, chassisPlateMat);
        blade.rotation.y = (b * Math.PI * 2) / 3;
        rotor.add(blade);
      }
      unit.add(rotor);

      // Rotor glow blur disc
      const discMat = new THREE.MeshBasicMaterial({
        color: idx < 2 ? 0xfec44f : 0x38bdf8,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.35, 28), discMat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(mx, 0.195, mz);
      unit.add(disc);

      // Under-arm navigation strobe
      const strobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 10, 10),
        idx < 2 ? cyanGlowMat : amberGlowMat
      );
      strobe.position.set(mx, -0.04, mz);
      unit.add(strobe);

      droneGroup.add(unit);
      armUnits.push({
        group: unit,
        baseDirX: cfg.dx,
        baseDirZ: cfg.dz,
        rotor,
        disc,
        cw: cfg.cw,
      });
    });

    // 5. Dual Orbital CAD Telemetry Rings beneath the 3D Drone
    const outerOrbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.01, 10, 96),
      new THREE.MeshBasicMaterial({ color: 0xfec44f, transparent: true, opacity: 0.48 })
    );
    outerOrbit.rotation.x = Math.PI / 2;
    outerOrbit.position.y = -0.34;
    scene.add(outerOrbit);

    const innerOrbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.008, 10, 64),
      new THREE.MeshBasicMaterial({ color: 0xfec44f, transparent: true, opacity: 0.28 })
    );
    innerOrbit.rotation.x = Math.PI / 2;
    innerOrbit.position.y = -0.34;
    scene.add(innerOrbit);

    // Resize handling
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 560;
      const h = mount.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      const p = Math.min(1, Math.max(0, progressRef.current / 100));
      // Smooth assembly factor: 0 (exploded CAD wireframe) -> 1 (assembled solid carbon drone)
      const lockFactor = Math.min(1, Math.pow(p * 1.15, 1.35));
      const explodeDist = (1 - lockFactor) * 0.58;

      // Cross-fade wireframe CAD into solid matte-carbon & gold materials
      const solidOpacity = Math.min(1, Math.max(0, (p - 0.14) / 0.58));
      carbonMat.opacity = solidOpacity;
      chassisPlateMat.opacity = solidOpacity;
      goldMat.opacity = solidOpacity;
      wireMat.opacity = Math.max(0.18, 1 - solidOpacity * 0.82);

      // Exploded -> assembled offsets
      canopyGroup.position.y = 0.16 + explodeDist * 0.85;
      gimbalGroup.position.set(0, -0.05 - explodeDist * 0.15, 0.56 + explodeDist * 0.65);

      armUnits.forEach((u) => {
        u.group.position.set(u.baseDirX * explodeDist, 0, u.baseDirZ * explodeDist);
        const rpmBoost = 2 + p * 26;
        u.rotor.rotation.y += (u.cw ? 1 : -1) * rpmBoost * dt;
        const dm = u.disc.material as THREE.MeshBasicMaterial;
        dm.opacity = p > 0.55 ? (p - 0.55) * 0.45 : 0;
      });

      // Smooth 3D turntable + slight pitch banking
      droneGroup.rotation.y = elapsed * 0.95 - (1 - p) * 0.6;
      droneGroup.rotation.x = Math.sin(elapsed * 1.4) * 0.05;
      droneGroup.position.y = Math.sin(elapsed * 2.1) * 0.045;

      outerOrbit.rotation.z = elapsed * 0.4;
      innerOrbit.rotation.z = -elapsed * 0.7;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [visible, isAdmin]);

  if (isAdmin) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="drone-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#000000] text-white select-none overflow-hidden px-5 sm:px-10 py-6 sm:py-8"
          aria-label="Loading Bamboo Copter 3D Drone Systems"
        >
          {/* Workbench Schematic Perspective Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(254, 196, 79, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(254, 196, 79, 0.08) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(254, 196, 79, 0.16) 0%, rgba(0, 0, 0, 0) 64%)',
            }}
          />

          {/* Top Bar: Clean Skip Action */}
          <div className="relative z-10 flex items-start justify-end gap-4">
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="text-[10px] sm:text-[11px] font-btn uppercase tracking-widest text-neutral-400 hover:text-[#FEC44F] transition-colors cursor-pointer px-3.5 py-1.5 rounded-lg border border-neutral-800 hover:border-[#FEC44F]/50 bg-black/60"
            >
              Skip &rarr;
            </button>
          </div>

          {/* Centerpiece: Real-Time Three.js WebGL 3D Exploded Drone Viewport */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-2">
            <div className="relative w-full max-w-[620px] h-[300px] sm:h-[380px] flex items-center justify-center">
              {webglOk ? (
                <div ref={canvasMountRef} className="w-full h-full" />
              ) : (
                <div className="w-40 h-40 rounded-full border-2 border-dashed border-[#FEC44F] animate-spin" />
              )}

              {/* Subtle 3D Viewport Reticle Corners */}
              <div className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#FEC44F]/50" />
              <div className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#FEC44F]/50" />
              <div className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#FEC44F]/50" />
              <div className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#FEC44F]/50" />
            </div>
          </div>

          {/* Bottom 0% -> 100% Telemetry Loader Bar */}
          <div className="relative z-10 max-w-4xl w-full mx-auto pb-2">
            <div className="flex items-center gap-4 sm:gap-6 font-mono">
              <span className="text-xs sm:text-sm font-bold text-[#FEC44F] shrink-0">
                0%
              </span>

              <div className="relative flex-1 h-[3px] bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#b9831a] via-[#FEC44F] to-[#ffe6a3] rounded-full shadow-[0_0_16px_rgba(254,196,79,0.85)]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <span className="text-xs sm:text-sm font-bold text-white min-w-[46px] text-right shrink-0">
                {progress}%
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              <span>BAMBOO COPTER // 3D AUTONOMOUS SYSTEM CHECK</span>
              <span>TARGET // 100%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
