import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { WorkTableModel } from './WorkTableModel';
import { CncLaserModel } from './CncLaserModel';
import { RefrigeratedCounterModel } from './RefrigeratedCounterModel';
import { CookingRangeModel } from './CookingRangeModel';
import { BarCounterModel } from './BarCounterModel';
import { getKitchenMaterials } from './steelTextures';

export class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * Calibrated industrial turntable pedestal rings inlaid flush on the reflective floor.
 */
function PedestalRings() {
  const outerRingRef = useRef();
  useFrame((_, dt) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += Math.min(dt, 0.05) * 0.08;
    }
  });

  return (
    <group position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[1.92, 1.945, 72]} />
        <meshBasicMaterial color="#208088" transparent opacity={0.52} />
      </mesh>
      <mesh ref={outerRingRef}>
        <ringGeometry args={[2.22, 2.238, 64, 1, 0, Math.PI * 1.65]} />
        <meshBasicMaterial color="#808080" transparent opacity={0.38} />
      </mesh>
      <mesh>
        <ringGeometry args={[2.58, 2.592, 72]} />
        <meshBasicMaterial color="#285050" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function AnimatedEquipmentRig({
  scrollProgressRef,
  mouseRef,
  dragOffsetRef,
  forcedStage = null,
  exploded = false,
  heroLayout = false,
}) {
  const rootRef = useRef();
  const modelRefs = [useRef(), useRef(), useRef(), useRef(), useRef()];
  const { camera, size } = useThree();
  const materials = useMemo(() => getKitchenMaterials(), []);

  const targetCamPos = useMemo(() => new THREE.Vector3(), []);
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0.72, 0), []);
  const smoothedProgress = useRef(forcedStage !== null ? forcedStage : 0);
  const autoYaw = useRef(0);

  // Cinematic camera orbit waypoints for all 5 meaningful stages
  const camWaypoints = useMemo(
    () => [
      [2.45, 2.05, 4.15],  // 0: Static Prep Work Table & Live Water Sink
      [2.65, 2.45, 3.85],  // 1: Power Tech Laser CNC Cutting Bed (elevated view of sparks + beam!)
      [-2.65, 1.85, 4.15], // 2: 3-Door Refrigerated Counter (left door opens + spinning fan)
      [2.45, 2.1, 3.95],   // 3: 6-Burner Cooking Range (flickering flames + simmering steam)
      [-2.45, 1.92, 4.3],  // 4: Coffee & Bar Line (espresso extraction + copper PVD slats)
    ],
    []
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const maxStage = 4;
    const targetP = forcedStage !== null ? forcedStage : scrollProgressRef?.current ?? 0;

    smoothedProgress.current = THREE.MathUtils.lerp(smoothedProgress.current, targetP, delta * 4.5);
    const p = Math.max(0, Math.min(maxStage, smoothedProgress.current));

    autoYaw.current += delta * 0.14;
    const mx = mouseRef?.current?.x ?? 0;
    const my = mouseRef?.current?.y ?? 0;
    const dragYaw = dragOffsetRef?.current?.yaw ?? 0;
    const dragPitch = dragOffsetRef?.current?.pitch ?? 0;

    if (rootRef.current) {
      const baseYaw = Math.sin(autoYaw.current * 0.65) * 0.22;
      const targetRotY = baseYaw + mx * 0.22 + dragYaw;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, delta * 4.5);
      const targetRotX = THREE.MathUtils.clamp(my * 0.05 + dragPitch, -0.25, 0.35);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, delta * 4.2);
    }

    // Offset stage cleanly to the right on widescreen hero so it shines unobstructed beside text
    const isWideHero = heroLayout && size.width >= 1024;
    const lookX = isWideHero ? -1.05 : 0;
    const lookY = exploded && p < 0.6 ? 0.92 : 0.72;
    targetLookAt.set(lookX, lookY, 0);

    const segIdx = Math.min(maxStage - 1, Math.floor(p));
    const segT = Math.max(0, Math.min(1, p - segIdx));
    const smoothT = segT * segT * (3 - 2 * segT);

    const a = camWaypoints[segIdx];
    const b = camWaypoints[segIdx + 1];
    const zoomOut = isWideHero ? 1.12 : 1.05;
    const explodeZoom = exploded && p < 0.6 ? 1.18 : 1.0;

    targetCamPos.set(
      THREE.MathUtils.lerp(a[0], b[0], smoothT) * zoomOut * explodeZoom + mx * 0.25 + lookX * 0.35,
      THREE.MathUtils.lerp(a[1], b[1], smoothT) * explodeZoom + my * 0.16,
      THREE.MathUtils.lerp(a[2], b[2], smoothT) * zoomOut * explodeZoom
    );

    camera.position.lerp(targetCamPos, delta * 3.4);
    camera.lookAt(targetLookAt);

    // Smooth cross-transition between the 5 animated models
    for (let i = 0; i <= maxStage; i++) {
      const grp = modelRefs[i].current;
      if (!grp) continue;
      const dist = Math.abs(p - i);
      const active = Math.max(0, 1 - dist * 1.45);
      const eased = active * active * (3 - 2 * active);

      grp.visible = eased > 0.01;
      const s = 0.72 + eased * 0.28;
      grp.scale.set(s, s, s);
      grp.position.y = (1 - eased) * -0.42;
      grp.rotation.y = (p - i) * 0.5;
    }
  });

  return (
    <>
      <color attach="background" args={['#0D1C1C']} />
      <fog attach="fog" args={['#0D1C1C', 9.5, 22]} />

      {/* Photography-Grade Studio Softboxes for Gleaming Brushed Stainless Reflections */}
      <Environment resolution={256} frames={1} environmentIntensity={1.4}>
        {/* Overhead cool main softbox */}
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#f7faff"
          position={[0, 7, 1.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 5, 1]}
        />
        {/* Vertical white studio edge strip right (classic stainless highlight!) */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#ffffff"
          position={[7, 3.2, 4]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[2.2, 9, 1]}
        />
        {/* Vertical official Artikel teal accent strip rear-right */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#4bc3c8"
          position={[6, 3.2, -5]}
          rotation={[0, -Math.PI / 1.6, 0]}
          scale={[4.5, 6, 1]}
        />
        {/* Cool architectural fill left */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#c2d6f0"
          position={[-7, 3.0, 2]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[8, 4.5, 1]}
        />
        {/* Overhead halo ring */}
        <Lightformer
          form="ring"
          intensity={2.0}
          color="#ffffff"
          position={[0, 3.5, 8]}
          scale={6}
        />
      </Environment>

      {/* Dramatic Three-Point Studio Light Rig */}
      <ambientLight intensity={0.34} color="#dfe7f2" />
      <directionalLight
        position={[4.5, 7.5, 5.5]}
        intensity={2.6}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5.5, 3.2, -4]} intensity={1.65} color="#2fa1a6" />
      <pointLight position={[1.5, 2.8, 3.6]} intensity={1.3} distance={10} color="#cfeff0" />

      {/* Center Stage Pedestal & Animated 3D Equipment Assembly */}
      <PedestalRings />

      <group ref={rootRef} position={[0, 0, 0]}>
        <group ref={modelRefs[0]}>
          <WorkTableModel exploded={exploded} />
        </group>
        <group ref={modelRefs[1]}>
          <CncLaserModel />
        </group>
        <group ref={modelRefs[2]}>
          <RefrigeratedCounterModel />
        </group>
        <group ref={modelRefs[3]}>
          <CookingRangeModel />
        </group>
        <group ref={modelRefs[4]}>
          <BarCounterModel />
        </group>
      </group>

      {/* Real-Time Reflective Architectural Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[240, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={1.35}
          roughness={0.42}
          depthScale={0.6}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#132727"
          metalness={0.55}
          map={materials.floorPattern}
        />
      </mesh>

      <ContactShadows
        position={[0, 0.006, 0]}
        opacity={0.62}
        scale={11}
        blur={2.0}
        far={3.8}
        color="#030406"
      />
    </>
  );
}

export function StaticEquipmentFallback({ stageLabel = 'AISI 304 Work Table & Sink' }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-charcoal-950 bg-steel-grid bg-[size:44px_44px]">
      <div className="pointer-events-none absolute inset-0 bg-radial-copper opacity-70" />
      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <svg viewBox="0 0 420 230" className="w-full max-w-[440px]" fill="none">
          <defs>
            <linearGradient id="steelBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E4E9F0" />
              <stop offset="48%" stopColor="#89929E" />
              <stop offset="100%" stopColor="#C8D0DA" />
            </linearGradient>
          </defs>
          <rect x="64" y="96" width="12" height="106" fill="url(#steelBody)" />
          <rect x="344" y="96" width="12" height="106" fill="url(#steelBody)" />
          <rect x="64" y="158" width="292" height="10" rx="2" fill="url(#steelBody)" />
          <rect x="46" y="54" width="328" height="24" rx="2" fill="#9CA5B1" />
          <rect x="42" y="76" width="336" height="22" rx="4" fill="url(#steelBody)" />
          <rect x="52" y="92" width="316" height="2.5" fill="#2FA1A6" />
          <rect x="262" y="98" width="76" height="36" rx="4" fill="#3B424D" stroke="#9AA3AE" strokeWidth="2" />
          <path d="M300 76 V42 C300 22 326 22 326 42 V50" stroke="#E2E6EC" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-steel-400">
          2D Blueprint Mode · {stageLabel}
        </p>
      </div>
    </div>
  );
}

export function EquipmentStage({
  scrollProgressRef,
  mouseRef,
  dragOffsetRef,
  forcedStage = null,
  exploded = false,
  heroLayout = false,
  onReady,
  className = '',
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onReady) onReady();
    }, 350);
    return () => clearTimeout(timer);
  }, [onReady]);

  return (
    <SceneErrorBoundary fallback={<StaticEquipmentFallback />}>
      <div className={`h-full w-full ${className}`}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [2.45, 2.05, 4.4], fov: 36, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            powerPreference: 'high-performance',
          }}
          onCreated={() => {
            if (onReady) onReady();
          }}
        >
          <AnimatedEquipmentRig
            scrollProgressRef={scrollProgressRef}
            mouseRef={mouseRef}
            dragOffsetRef={dragOffsetRef}
            forcedStage={forcedStage}
            exploded={exploded}
            heroLayout={heroLayout}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
