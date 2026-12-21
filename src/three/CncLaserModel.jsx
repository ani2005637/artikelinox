import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getKitchenMaterials } from './steelTextures';

const SPARK_COUNT = 36;

/**
 * Stage 02 — Animated CNC Fiber Laser Cutting Bed honoring Power Tech Laser!
 * Features moving dual-axis steel gantry, live blazing laser beam tracing a
 * rounded-rectangle sink cutout in an AISI 304 sheet, glowing molten kerf,
 * and dynamic flying spark particles.
 */
export function CncLaserModel({ visible = true }) {
  const m = useMemo(() => getKitchenMaterials(), []);

  const gantryRef = useRef();
  const headRef = useRef();
  const beamRef = useRef();
  const glowRef = useRef();
  const sparkRefs = useRef([]);

  // Seed deterministic spark velocities
  const sparks = useMemo(
    () =>
      Array.from({ length: SPARK_COUNT }, (_, i) => {
        const angle = (i / SPARK_COUNT) * Math.PI * 2 + (i % 5) * 0.21;
        const speed = 0.45 + (i % 7) * 0.16;
        return {
          vx: Math.cos(angle) * speed,
          vz: Math.sin(angle) * speed,
          vy: 0.55 + (i % 4) * 0.25,
          phase: (i * 0.27) % 1,
        };
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Trace a sleek rectangular sink-cutout path smoothly
    const loop = (t * 0.22) % 1;
    let hx = 0;
    let hz = 0;
    const rx = 0.62;
    const rz = 0.3;

    if (loop < 0.25) {
      const f = loop / 0.25;
      hx = THREE.MathUtils.lerp(-rx, rx, f);
      hz = -rz;
    } else if (loop < 0.5) {
      const f = (loop - 0.25) / 0.25;
      hx = rx;
      hz = THREE.MathUtils.lerp(-rz, rz, f);
    } else if (loop < 0.75) {
      const f = (loop - 0.5) / 0.25;
      hx = THREE.MathUtils.lerp(rx, -rx, f);
      hz = rz;
    } else {
      const f = (loop - 0.75) / 0.25;
      hx = -rx;
      hz = THREE.MathUtils.lerp(rz, -rz, f);
    }

    if (gantryRef.current) gantryRef.current.position.x = hx;
    if (headRef.current) headRef.current.position.z = hz;
    if (beamRef.current) {
      const flicker = 0.85 + Math.sin(t * 58) * 0.25;
      beamRef.current.scale.set(flicker, 1, flicker);
    }
    if (glowRef.current) {
      glowRef.current.position.set(hx, 0.74, hz);
      const pulse = 1 + Math.sin(t * 42) * 0.22;
      glowRef.current.scale.setScalar(pulse);
    }

    // Animate molten sparks flying outward from the laser cut point
    for (let i = 0; i < SPARK_COUNT; i++) {
      const mesh = sparkRefs.current[i];
      if (!mesh) continue;
      const sp = sparks[i];
      const age = (t * 2.1 + sp.phase) % 1;
      const sx = hx + sp.vx * age * 0.55;
      const sy = 0.74 + sp.vy * age * 0.36 - age * age * 0.55;
      const sz = hz + sp.vz * age * 0.55;
      mesh.position.set(sx, Math.max(0.71, sy), sz);
      mesh.scale.setScalar((1 - age) * 1.15);
      mesh.visible = sy > 0.68;
    }
  });

  return (
    <group visible={visible} position={[0, 0.02, 0]}>
      {/* Heavy industrial CNC machine bed chassis */}
      <RoundedBox
        args={[2.95, 0.58, 1.56]}
        radius={0.024}
        smoothness={3}
        position={[0, 0.35, 0]}
        material={m.castIron}
        castShadow
        receiveShadow
      />
      {/* Steel side skirt trim & copper accent band */}
      <RoundedBox
        args={[2.98, 0.14, 1.59]}
        radius={0.015}
        position={[0, 0.14, 0]}
        material={m.darkSteel}
      />
      <mesh position={[0, 0.56, 0.785]} material={m.copperAccent}>
        <boxGeometry args={[2.8, 0.02, 0.012]} />
      </mesh>
      <mesh position={[0, 0.56, -0.785]} material={m.copperAccent}>
        <boxGeometry args={[2.8, 0.02, 0.012]} />
      </mesh>

      {/* Leveling pads */}
      {[
        [-1.32, -0.62],
        [1.32, -0.62],
        [-1.32, 0.62],
        [1.32, 0.62],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.035, z]} material={m.brightSteel} castShadow>
          <cylinderGeometry args={[0.07, 0.082, 0.07, 20]} />
        </mesh>
      ))}

      {/* Steel slat cutting grate */}
      {Array.from({ length: 15 }, (_, i) => -1.26 + i * 0.18).map((sx, i) => (
        <mesh key={i} position={[sx, 0.66, 0]} material={m.darkSteel}>
          <boxGeometry args={[0.022, 0.06, 1.32]} />
        </mesh>
      ))}

      {/* Gleaming AISI 304 steel sheet being laser-cut */}
      <RoundedBox
        args={[2.32, 0.03, 1.12]}
        radius={0.008}
        position={[0, 0.71, 0]}
        material={m.brushedSteel}
        castShadow
        receiveShadow
      />

      {/* Glowing traced cutout path on the sheet surface */}
      <mesh position={[0, 0.728, -0.3]} material={m.ledWarm}>
        <boxGeometry args={[1.26, 0.006, 0.014]} />
      </mesh>
      <mesh position={[0, 0.728, 0.3]} material={m.ledWarm}>
        <boxGeometry args={[1.26, 0.006, 0.014]} />
      </mesh>
      <mesh position={[-0.62, 0.728, 0]} material={m.ledWarm}>
        <boxGeometry args={[0.014, 0.006, 0.62]} />
      </mesh>
      <mesh position={[0.62, 0.728, 0]} material={m.ledWarm}>
        <boxGeometry args={[0.014, 0.006, 0.62]} />
      </mesh>

      {/* Side linear guide rails */}
      <mesh position={[0, 0.72, 0.75]} material={m.brightSteel} castShadow>
        <boxGeometry args={[2.86, 0.045, 0.06]} />
      </mesh>
      <mesh position={[0, 0.72, -0.75]} material={m.brightSteel} castShadow>
        <boxGeometry args={[2.86, 0.045, 0.06]} />
      </mesh>

      {/* Moving X-axis Dual-Column CNC Gantry */}
      <group ref={gantryRef} position={[0, 0, 0]}>
        {/* Front & back carriages */}
        <RoundedBox args={[0.24, 0.34, 0.14]} radius={0.018} position={[0, 0.88, 0.75]} material={m.brushedSteel} castShadow />
        <RoundedBox args={[0.24, 0.34, 0.14]} radius={0.018} position={[0, 0.88, -0.75]} material={m.brushedSteel} castShadow />
        {/* Overhead horizontal steel bridge */}
        <RoundedBox args={[0.2, 0.18, 1.62]} radius={0.02} position={[0, 1.12, 0]} material={m.brushedSteel} castShadow />
        <mesh position={[0.102, 1.12, 0]} material={m.copperAccent}>
          <boxGeometry args={[0.012, 0.032, 1.38]} />
        </mesh>
        <mesh position={[-0.102, 1.12, 0]} material={m.copperAccent}>
          <boxGeometry args={[0.012, 0.032, 1.38]} />
        </mesh>

        {/* Moving Z-axis Fiber Laser Cutting Head */}
        <group ref={headRef} position={[0, 0, 0]}>
          <RoundedBox args={[0.18, 0.28, 0.18]} radius={0.016} position={[0, 1.04, 0]} material={m.darkSteel} castShadow />
          <mesh position={[0, 0.88, 0]} material={m.brightSteel} castShadow>
            <cylinderGeometry args={[0.046, 0.022, 0.15, 20]} />
          </mesh>
          <mesh position={[0, 0.81, 0]} material={m.copperAccent}>
            <cylinderGeometry args={[0.022, 0.012, 0.04, 18]} />
          </mesh>
          {/* Blazing active fiber-laser beam */}
          <mesh ref={beamRef} position={[0, 0.765, 0]} material={m.laserBeam}>
            <cylinderGeometry args={[0.008, 0.016, 0.085, 12]} />
          </mesh>
        </group>
      </group>

      {/* Molten orange ignition glow point & local dynamic point light */}
      <group ref={glowRef} position={[0, 0.74, 0]}>
        <mesh material={m.laserBeam}>
          <sphereGeometry args={[0.042, 14, 14]} />
        </mesh>
        <pointLight color="#4dd4d9" intensity={4.0} distance={3.8} decay={2} />
      </group>

      {/* Animated molten CNC laser sparks */}
      {sparks.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            sparkRefs.current[i] = el;
          }}
        >
          <octahedronGeometry args={[0.018, 0]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#ffffff' : '#4ce0e6'} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
