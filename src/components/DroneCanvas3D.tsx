import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Zap, Eye, Compass } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { useTheme } from '../context/ThemeContext';

export const DroneCanvas3D: React.FC = () => {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [wireframe, setWireframe] = useState(false);
  const [isBoosting, setIsBoosting] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [telemetry, setTelemetry] = useState({ pitch: '0.0°', roll: '0.0°', rpm: 4200 });

  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    droneGroup: THREE.Group;
    rotors: THREE.Mesh[];
    rotorDiscs: THREE.Mesh[];
    strobeLights: THREE.PointLight[];
    particles: THREE.Points;
    ambientLight: THREE.AmbientLight;
    mainKeyLight: THREE.DirectionalLight;
    softFillLight: THREE.DirectionalLight;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.05, 3.3);
    camera.lookAt(0, 0, 0);

    // Renderer (High-precision studio rendering)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Studio Lights for Light Mode
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    mainKeyLight.position.set(6, 10, 6);
    scene.add(mainKeyLight);

    const softFillLight = new THREE.DirectionalLight(0xe0f2fe, 1.8);
    softFillLight.position.set(-6, 4, -4);
    scene.add(softFillLight);

    const bottomBounceLight = new THREE.DirectionalLight(0xffedd5, 1.2);
    bottomBounceLight.position.set(0, -6, 2);
    scene.add(bottomBounceLight);

    // Drone Master Group
    const droneGroup = new THREE.Group();
    scene.add(droneGroup);

    // High-End Materials
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x181a20,
      roughness: 0.3,
      metalness: 0.8,
    });

    const matteDarkMat = new THREE.MeshStandardMaterial({
      color: 0x242832,
      roughness: 0.4,
      metalness: 0.6,
    });

    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.25,
      metalness: 0.95,
    });

    const glowCyanMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
    });

    const glowAmberMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
    });

    // 1. Central Body Chassis (Futuristic stealth angular body)
    const bodyGeo = new THREE.CylinderGeometry(0.55, 0.45, 0.22, 6);
    const bodyMesh = new THREE.Mesh(bodyGeo, carbonMat);
    bodyMesh.rotation.y = Math.PI / 6;
    droneGroup.add(bodyMesh);

    // Top canopy
    const canopyGeo = new THREE.ConeGeometry(0.38, 0.25, 6);
    const canopyMesh = new THREE.Mesh(canopyGeo, matteDarkMat);
    canopyMesh.position.y = 0.18;
    canopyMesh.rotation.y = Math.PI / 6;
    droneGroup.add(canopyMesh);

    // Camera Gimbal at front
    const gimbalGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const gimbalMesh = new THREE.Mesh(gimbalGeo, matteDarkMat);
    gimbalMesh.position.set(0, -0.05, 0.55);
    droneGroup.add(gimbalMesh);

    const lensGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16);
    const lensMesh = new THREE.Mesh(lensGeo, glowCyanMat);
    lensMesh.rotation.x = Math.PI / 2;
    lensMesh.position.set(0, -0.05, 0.65);
    droneGroup.add(lensMesh);

    // 2. Diagonal Carbon Arms
    const armLength = 1.35;
    const armGeo = new THREE.BoxGeometry(0.08, 0.05, armLength);
    const armAngle = Math.PI / 4;

    const arm1 = new THREE.Mesh(armGeo, carbonMat);
    arm1.rotation.y = armAngle;
    droneGroup.add(arm1);

    const arm2 = new THREE.Mesh(armGeo, carbonMat);
    arm2.rotation.y = -armAngle;
    droneGroup.add(arm2);

    // 3. Motors, Propellers & Rotor Discs
    const motorPositions = [
      { x: (armLength / 2) * Math.sin(armAngle), z: (armLength / 2) * Math.cos(armAngle), isCW: true },
      { x: -(armLength / 2) * Math.sin(armAngle), z: (armLength / 2) * Math.cos(armAngle), isCW: false },
      { x: (armLength / 2) * Math.sin(armAngle), z: -(armLength / 2) * Math.cos(armAngle), isCW: false },
      { x: -(armLength / 2) * Math.sin(armAngle), z: -(armLength / 2) * Math.cos(armAngle), isCW: true },
    ];

    const rotors: THREE.Mesh[] = [];
    const rotorDiscs: THREE.Mesh[] = [];
    const strobeLights: THREE.PointLight[] = [];

    motorPositions.forEach((pos, idx) => {
      // Motor Bell
      const motorGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.14, 16);
      const motorMesh = new THREE.Mesh(motorGeo, goldAccentMat);
      motorMesh.position.set(pos.x, 0.08, pos.z);
      droneGroup.add(motorMesh);

      // Motor Base
      const motorBaseGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.06, 16);
      const motorBase = new THREE.Mesh(motorBaseGeo, carbonMat);
      motorBase.position.set(pos.x, 0.01, pos.z);
      droneGroup.add(motorBase);

      // Propeller (3 blades)
      const propGroup = new THREE.Group();
      propGroup.position.set(pos.x, 0.16, pos.z);

      const bladeGeo = new THREE.BoxGeometry(0.65, 0.015, 0.07);
      const blade1 = new THREE.Mesh(bladeGeo, matteDarkMat);
      propGroup.add(blade1);

      const blade2 = new THREE.Mesh(bladeGeo, matteDarkMat);
      blade2.rotation.y = (2 * Math.PI) / 3;
      propGroup.add(blade2);

      const blade3 = new THREE.Mesh(bladeGeo, matteDarkMat);
      blade3.rotation.y = (4 * Math.PI) / 3;
      propGroup.add(blade3);

      droneGroup.add(propGroup);
      rotors.push(propGroup as unknown as THREE.Mesh);

      // Spinning translucent blur disc
      const discGeo = new THREE.CircleGeometry(0.36, 24);
      const discMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0xf59e0b : 0x0284c7,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      });
      const discMesh = new THREE.Mesh(discGeo, discMat);
      discMesh.position.set(pos.x, 0.17, pos.z);
      discMesh.rotation.x = -Math.PI / 2;
      droneGroup.add(discMesh);
      rotorDiscs.push(discMesh);

      // Navigation Strobe LED under each arm
      const ledColor = idx < 2 ? 0x16a34a : 0xdc2626;
      const strobe = new THREE.PointLight(ledColor, 1.8, 1.2);
      strobe.position.set(pos.x, -0.06, pos.z);
      droneGroup.add(strobe);
      strobeLights.push(strobe);

      const ledMesh = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), idx < 2 ? glowCyanMat : glowAmberMat);
      ledMesh.position.set(pos.x, -0.05, pos.z);
      droneGroup.add(ledMesh);
    });

    // 4. Holographic Ring / Orbit HUD around drone (in refined amber/slate)
    const ringGeo = new THREE.TorusGeometry(1.6, 0.008, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      transparent: true,
      opacity: 0.45,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    droneGroup.add(ringMesh);

    // Compass tick markers on ring
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const tickGeo = new THREE.BoxGeometry(0.02, 0.02, 0.1);
      const tick = new THREE.Mesh(tickGeo, ringMat);
      tick.position.set(Math.cos(angle) * 1.6, 0, Math.sin(angle) * 1.6);
      tick.lookAt(0, 0, 0);
      droneGroup.add(tick);
    }

    // 5. Subtle Ambient Particles
    const particleCount = 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd97706,
      size: 0.035,
      transparent: true,
      opacity: 0.4,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    sceneRef.current = {
      scene,
      camera,
      renderer,
      droneGroup,
      rotors,
      rotorDiscs,
      strobeLights,
      particles,
      ambientLight,
      mainKeyLight,
      softFillLight,
    };

    // Mouse Interaction
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) {
        const rect = container.getBoundingClientRect();
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        if (droneGroup && !autoRotate) {
          droneGroup.rotation.z = -normX * 0.25;
          droneGroup.rotation.x = -normY * 0.25;
        }
        return;
      }

      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      if (droneGroup) {
        droneGroup.rotation.y += deltaX * 0.01;
        droneGroup.rotation.x += deltaY * 0.01;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId: number;
    let startTime = performance.now() * 0.001;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = performance.now() * 0.001 - startTime;

      // Rotor Spin Speed
      const currentSpeed = isBoosting ? 1.6 : 0.8;
      rotors.forEach((rotor, i) => {
        const dir = motorPositions[i].isCW ? 1 : -1;
        rotor.rotation.y += currentSpeed * dir;
      });

      // Disc pulse
      rotorDiscs.forEach((disc) => {
        (disc.material as THREE.MeshBasicMaterial).opacity = isBoosting ? 0.35 : 0.22;
      });

      // Natural drone flight hover
      if (droneGroup) {
        droneGroup.position.y = Math.sin(elapsed * 2.2) * 0.08 + (isBoosting ? 0.25 : 0);
        if (autoRotate && !isDragging) {
          droneGroup.rotation.y += isBoosting ? 0.018 : 0.007;
          droneGroup.rotation.z = Math.sin(elapsed * 1.5) * 0.05;
          droneGroup.rotation.x = Math.cos(elapsed * 1.2) * 0.04;
        }

        setTelemetry({
          pitch: `${(droneGroup.rotation.x * (180 / Math.PI)).toFixed(1)}°`,
          roll: `${(droneGroup.rotation.z * (180 / Math.PI)).toFixed(1)}°`,
          rpm: isBoosting ? 9800 : 4200 + Math.floor(Math.sin(elapsed * 4) * 150),
        });
      }

      // Strobe LED blinking
      strobeLights.forEach((light) => {
        light.intensity = Math.sin(elapsed * 8) > 0.3 ? 2.5 : 0.2;
      });

      // Particle downdraft
      const positions = particles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] -= isBoosting ? 0.04 : 0.012;
        if (positions[i * 3 + 1] < -2) {
          positions[i * 3 + 1] = 2;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [autoRotate, isBoosting]);

  // Theme responsive lights
  useEffect(() => {
    if (!sceneRef.current) return;
    const { ambientLight, mainKeyLight, softFillLight, renderer } = sceneRef.current;
    if (theme === 'dark') {
      ambientLight.color.setHex(0x1e2433);
      ambientLight.intensity = 1.4;
      mainKeyLight.intensity = 3.0;
      softFillLight.color.setHex(0xf59e0b);
      softFillLight.intensity = 2.4;
      renderer.toneMappingExposure = 1.45;
    } else {
      ambientLight.color.setHex(0xffffff);
      ambientLight.intensity = 1.6;
      mainKeyLight.intensity = 2.8;
      softFillLight.color.setHex(0xe0f2fe);
      softFillLight.intensity = 1.8;
      renderer.toneMappingExposure = 1.35;
    }
  }, [theme]);

  // Wireframe toggle
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.droneGroup.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => (m.wireframe = wireframe));
        } else if (child.material) {
          child.material.wireframe = wireframe;
        }
      }
    });
  }, [wireframe]);

  const handleThrottleBoost = () => {
    sounds.playThrottle();
    setIsBoosting((prev) => !prev);
  };

  const handleWireframeToggle = () => {
    sounds.playBlip(750, 0.05);
    setWireframe((prev) => !prev);
  };

  const handleRotateToggle = () => {
    sounds.playBlip(600, 0.05);
    setAutoRotate((prev) => !prev);
  };

  return (
    <div className="relative w-full h-[520px] lg:h-[620px] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-[#0a0a0a] dark:via-[#111111] dark:to-amber-950/20 border border-slate-200/90 dark:border-slate-800 shadow-xl transition-colors">
      {/* 3D Canvas Mount */}
      <div ref={containerRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

      {/* Subtle Studio Grid & Lighting */}
      <div className="pointer-events-none absolute inset-0 bg-tactical-grid opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-radial-vignette opacity-50" />

      {/* Top Left HUD Telemetry Readout (Light theme) */}
      <div className="absolute top-5 left-5 z-20 flex flex-col gap-1.5 font-mono text-[11px] text-slate-700 glass-panel px-4 py-3 rounded-xl border border-slate-200/90 shadow-sm">
        <div className="flex items-center gap-2 text-amber-700 font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>SYS_TELEMETRY: LIVE</span>
        </div>
        <div className="flex justify-between gap-6">
          <span className="text-slate-500">PROP_RPM:</span>
          <span className="text-amber-600 font-bold">{telemetry.rpm} RPM</span>
        </div>
        <div className="flex justify-between gap-6">
          <span className="text-slate-500">GYRO_PITCH:</span>
          <span className="text-slate-800 font-semibold">{telemetry.pitch}</span>
        </div>
        <div className="flex justify-between gap-6">
          <span className="text-slate-500">GYRO_ROLL:</span>
          <span className="text-slate-800 font-semibold">{telemetry.roll}</span>
        </div>
        <div className="flex justify-between gap-6">
          <span className="text-slate-500">LINK:</span>
          <span className="text-cyan-700 font-semibold">900MHz CROSSFIRE</span>
        </div>
      </div>

      {/* Top Right Brand Stamp */}
      <div className="absolute top-5 right-5 z-20 hidden sm:flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border border-amber-300 text-xs font-mono text-amber-800 font-semibold shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
        <span>BAMBOO-COPTER 3D STUDIO</span>
      </div>

      {/* Center Targeting Reticle (Light Subtle) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-amber-600/15 border-dashed animate-spin [animation-duration:40s]" />
        <div className="absolute w-3 h-3 border-t-2 border-l-2 border-amber-500 -translate-x-12 -translate-y-12" />
        <div className="absolute w-3 h-3 border-t-2 border-r-2 border-amber-500 translate-x-12 -translate-y-12" />
        <div className="absolute w-3 h-3 border-b-2 border-l-2 border-amber-500 -translate-x-12 translate-y-12" />
        <div className="absolute w-3 h-3 border-b-2 border-r-2 border-amber-500 translate-x-12 translate-y-12" />
      </div>

      {/* Bottom Interactive HUD Control Bar */}
      <div className="absolute bottom-5 inset-x-5 z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {/* Throttle Boost Button */}
          <button
            onClick={handleThrottleBoost}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all duration-300 ${
              isBoosting
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105'
                : 'bg-white text-amber-800 border border-amber-400 hover:bg-amber-50 shadow-sm'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isBoosting ? 'animate-bounce' : ''}`} />
            <span>{isBoosting ? 'THROTTLE: 100% (BOOST)' : 'THROTTLE BOOST'}</span>
          </button>

          {/* Wireframe View */}
          <button
            onClick={handleWireframeToggle}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-mono text-xs transition-all duration-200 ${
              wireframe
                ? 'bg-cyan-100 text-cyan-800 border border-cyan-400 font-semibold'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400 shadow-sm'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{wireframe ? 'CAD WIREFRAME' : 'SURFACE MESH'}</span>
          </button>

          {/* Orbit Toggle */}
          <button
            onClick={handleRotateToggle}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-mono text-xs transition-all duration-200 ${
              autoRotate
                ? 'bg-slate-100 text-slate-900 border border-slate-300 font-semibold'
                : 'bg-white text-slate-500 border border-slate-200 shadow-sm'
            }`}
          >
            <Rotate3d className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{autoRotate ? 'AUTO-ORBIT: ON' : 'MANUAL DRAG'}</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-600 glass-panel px-3 py-1.5 rounded-lg border border-slate-200">
          <Compass className="w-3.5 h-3.5 text-amber-600" />
          <span>DRAG TO ROTATE 360°</span>
        </div>
      </div>
    </div>
  );
};
