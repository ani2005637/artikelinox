import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getKitchenMaterials } from './steelTextures';

/**
 * Upgraded SS-304 18/10 Work Table On Legs with Integrated Sink,
 * chamfered RoundedBox edges, live flowing faucet water + ripples,
 * and smooth Exploded Assembly animation!
 */
export function WorkTableModel({ visible = true, exploded = false }) {
  const m = useMemo(() => getKitchenMaterials(), []);

  // Refs for exploded-assembly animation
  const topGroupRef = useRef();
  const splashRef = useRef();
  const sinkGroupRef = useRef();
  const faucetGroupRef = useRef();
  const shelfRef = useRef();
  const legsRef = useRef();
  const propsRef = useRef();
  const waterRef = useRef();
  const ripple1Ref = useRef();
  const ripple2Ref = useRef();
  const explodeVal = useRef(0);

  const W = 2.68;
  const D = 1.08;
  const H = 1.18;
  const legX = W / 2 - 0.13;
  const legZ = D / 2 - 0.13;

  const legs = [
    [-legX, -legZ],
    [legX, -legZ],
    [-legX, legZ],
    [legX, legZ],
  ];

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // Smoothly interpolate explode factor (0 = assembled, 1 = exploded engineering view)
    explodeVal.current = THREE.MathUtils.lerp(explodeVal.current, exploded ? 1 : 0, dt * 4.2);
    const e = explodeVal.current;

    if (topGroupRef.current) topGroupRef.current.position.y = e * 0.42;
    if (splashRef.current) {
      splashRef.current.position.y = e * 0.62;
      splashRef.current.position.z = -e * 0.28;
    }
    if (sinkGroupRef.current) sinkGroupRef.current.position.y = -e * 0.12;
    if (faucetGroupRef.current) {
      faucetGroupRef.current.position.y = e * 0.72;
      faucetGroupRef.current.position.z = -e * 0.08;
    }
    if (shelfRef.current) shelfRef.current.position.y = -e * 0.18;
    if (legsRef.current) legsRef.current.position.y = -e * 0.34;
    if (propsRef.current) propsRef.current.position.y = e * 0.78;

    // Animated flowing water stream (visible when mostly assembled)
    if (waterRef.current) {
      const pulse = 1 + Math.sin(t * 14) * 0.08 + Math.sin(t * 23) * 0.04;
      waterRef.current.scale.set(pulse, 1, pulse);
      waterRef.current.visible = e < 0.25;
    }

    // Concentric expanding water ripples inside sink basin
    if (ripple1Ref.current) {
      const r1 = (t * 0.9) % 1;
      ripple1Ref.current.scale.setScalar(0.35 + r1 * 2.1);
      ripple1Ref.current.material.opacity = (1 - r1) * 0.65 * (1 - Math.min(1, e * 3));
    }
    if (ripple2Ref.current) {
      const r2 = ((t * 0.9) + 0.5) % 1;
      ripple2Ref.current.scale.setScalar(0.35 + r2 * 2.1);
      ripple2Ref.current.material.opacity = (1 - r2) * 0.65 * (1 - Math.min(1, e * 3));
    }
  });

  return (
    <group visible={visible} position={[0, 0.02, 0]}>
      {/* Legs + adjustable bullet feet */}
      <group ref={legsRef}>
        {legs.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 0.018, 0]} material={m.rubberGasket} castShadow>
              <cylinderGeometry args={[0.045, 0.05, 0.036, 24]} />
            </mesh>
            <mesh position={[0, 0.068, 0]} material={m.brightSteel} castShadow>
              <cylinderGeometry args={[0.036, 0.026, 0.072, 24]} />
            </mesh>
            <mesh position={[0, H / 2 - 0.02, 0]} material={m.brushedSteel} castShadow receiveShadow>
              <cylinderGeometry args={[0.035, 0.035, H - 0.1, 28]} />
            </mesh>
            {/* Copper collar detail */}
            <mesh position={[0, 0.11, 0]} material={m.copperAccent}>
              <cylinderGeometry args={[0.038, 0.038, 0.014, 24]} />
            </mesh>
            {/* Undershelf gusset */}
            <mesh position={[0, 0.3, 0]} material={m.darkSteel}>
              <cylinderGeometry args={[0.044, 0.044, 0.058, 24]} />
            </mesh>
            {/* Top welded socket */}
            <mesh position={[0, H - 0.125, 0]} material={m.darkSteel}>
              <cylinderGeometry args={[0.052, 0.04, 0.08, 24]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Beveled Lower Undershelf */}
      <group ref={shelfRef}>
        <RoundedBox
          args={[W - 0.16, 0.05, D - 0.16]}
          radius={0.012}
          smoothness={3}
          position={[0, 0.3, 0]}
          material={m.brushedSteel}
          castShadow
          receiveShadow
        />
        <mesh position={[0, 0.278, (D - 0.16) / 2 - 0.008]} material={m.copperAccent}>
          <boxGeometry args={[W - 0.28, 0.008, 0.008]} />
        </mesh>
        {/* Cross reinforcement hat-channel ribs (revealed in explode view!) */}
        {[-0.65, 0, 0.65].map((rx, i) => (
          <mesh key={i} position={[rx, H - 0.1, 0]} material={m.darkSteel}>
            <boxGeometry args={[0.06, 0.045, D - 0.22]} />
          </mesh>
        ))}
      </group>

      {/* Main chamfered apron frame & split tabletop */}
      <group ref={topGroupRef}>
        <RoundedBox
          args={[W - 0.1, 0.092, D - 0.1]}
          radius={0.012}
          smoothness={3}
          position={[0, H - 0.095, 0]}
          material={m.darkSteel}
          castShadow
          receiveShadow
        />

        {/* Left main prep deck */}
        <RoundedBox
          args={[1.76, 0.06, D]}
          radius={0.014}
          smoothness={4}
          position={[-0.46, H, 0]}
          material={m.brushedSteel}
          castShadow
          receiveShadow
        />
        {/* Front rail across sink */}
        <RoundedBox
          args={[0.96, 0.06, 0.18]}
          radius={0.012}
          smoothness={3}
          position={[0.86, H, D / 2 - 0.09]}
          material={m.brushedSteel}
          castShadow
          receiveShadow
        />
        {/* Back rail behind sink */}
        <RoundedBox
          args={[0.96, 0.06, 0.22]}
          radius={0.012}
          smoothness={3}
          position={[0.86, H, -D / 2 + 0.11]}
          material={m.brushedSteel}
          castShadow
          receiveShadow
        />
        {/* Right end rail */}
        <RoundedBox
          args={[0.16, 0.06, D - 0.36]}
          radius={0.012}
          smoothness={3}
          position={[W / 2 - 0.08, H, 0.01]}
          material={m.brushedSteel}
          castShadow
          receiveShadow
        />

        {/* Mirror-chrome bullnose front edge */}
        <mesh
          position={[0, H - 0.002, D / 2]}
          rotation={[0, 0, Math.PI / 2]}
          material={m.brightSteel}
          castShadow
        >
          <cylinderGeometry args={[0.03, 0.03, W - 0.02, 24]} />
        </mesh>

        {/* Warm copper signature strip along front apron */}
        <mesh position={[0, H - 0.062, D / 2 - 0.048]} material={m.copperAccent}>
          <boxGeometry args={[W - 0.2, 0.013, 0.01]} />
        </mesh>
        {/* ARTIKEL INOX badge plate */}
        <RoundedBox
          args={[0.3, 0.042, 0.012]}
          radius={0.005}
          smoothness={2}
          position={[-0.96, H - 0.095, D / 2 - 0.046]}
          material={m.copperAccent}
        />
      </group>

      {/* Raised beveled backsplash */}
      <group ref={splashRef}>
        <RoundedBox
          args={[W, 0.24, 0.052]}
          radius={0.012}
          smoothness={3}
          position={[0, H + 0.135, -D / 2 + 0.026]}
          material={m.brushedSteel}
          castShadow
          receiveShadow
        />
        <RoundedBox
          args={[W, 0.026, 0.044]}
          radius={0.008}
          smoothness={2}
          position={[0, H + 0.26, -D / 2 + 0.018]}
          rotation={[0.4, 0, 0]}
          material={m.brightSteel}
        />
      </group>

      {/* Deep welded sink basin with drain strainer + animated ripples */}
      <group ref={sinkGroupRef} position={[0.8, H - 0.18, 0.01]}>
        <RoundedBox args={[0.8, 0.03, 0.7]} radius={0.008} position={[0, -0.17, 0]} material={m.brushedSteel} castShadow receiveShadow />
        <RoundedBox args={[0.8, 0.36, 0.03]} radius={0.008} position={[0, 0, 0.34]} material={m.brushedSteel} castShadow />
        <RoundedBox args={[0.8, 0.36, 0.03]} radius={0.008} position={[0, 0, -0.34]} material={m.brushedSteel} castShadow />
        <RoundedBox args={[0.03, 0.36, 0.7]} radius={0.008} position={[-0.39, 0, 0]} material={m.brushedSteel} castShadow />
        <RoundedBox args={[0.03, 0.36, 0.7]} radius={0.008} position={[0.39, 0, 0]} material={m.brushedSteel} castShadow />

        {/* Shallow glossy water pool inside basin */}
        <mesh position={[0, -0.115, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.waterStream}>
          <planeGeometry args={[0.72, 0.62]} />
        </mesh>

        {/* Expanding water ripple rings */}
        <mesh ref={ripple1Ref} position={[0, -0.11, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.075, 0.092, 32]} />
          <meshBasicMaterial color="#d9f1ff" transparent opacity={0.5} />
        </mesh>
        <mesh ref={ripple2Ref} position={[0, -0.11, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.075, 0.092, 32]} />
          <meshBasicMaterial color="#d9f1ff" transparent opacity={0.5} />
        </mesh>

        {/* Drain bezel & trap */}
        <mesh position={[0, -0.15, 0]} material={m.brightSteel}>
          <cylinderGeometry args={[0.072, 0.072, 0.012, 24]} />
        </mesh>
        <mesh position={[0, -0.144, 0]} material={m.castIron}>
          <cylinderGeometry args={[0.048, 0.048, 0.014, 20]} />
        </mesh>
        <mesh position={[0, -0.275, 0]} material={m.darkSteel}>
          <cylinderGeometry args={[0.038, 0.034, 0.24, 18]} />
        </mesh>
      </group>

      {/* Gooseneck faucet + animated live water stream */}
      <group ref={faucetGroupRef} position={[0.8, H + 0.025, -D / 2 + 0.12]}>
        <RoundedBox args={[0.3, 0.028, 0.078]} radius={0.008} position={[0, 0.014, 0]} material={m.brightSteel} castShadow />
        {[-0.1, 0.1].map((vx, i) => (
          <group key={i} position={[vx, 0.06, 0]}>
            <mesh material={m.brightSteel} castShadow>
              <cylinderGeometry args={[0.02, 0.024, 0.088, 20]} />
            </mesh>
            <RoundedBox
              args={[0.12, 0.014, 0.026]}
              radius={0.005}
              position={[i === 0 ? -0.06 : 0.06, 0.048, 0.01]}
              rotation={[0, i === 0 ? 0.22 : -0.22, 0]}
              material={m.brightSteel}
              castShadow
            />
            <mesh position={[0, 0.052, 0]} material={i === 0 ? m.copperAccent : m.ledCool}>
              <cylinderGeometry args={[0.015, 0.015, 0.008, 16]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.26, 0]} material={m.brightSteel} castShadow>
          <cylinderGeometry args={[0.019, 0.023, 0.48, 22]} />
        </mesh>
        <mesh position={[0, 0.5, 0.12]} rotation={[0, Math.PI / 2, 0]} material={m.brightSteel} castShadow>
          <torusGeometry args={[0.12, 0.017, 18, 34, Math.PI]} />
        </mesh>
        <mesh position={[0, 0.46, 0.24]} material={m.brightSteel} castShadow>
          <cylinderGeometry args={[0.021, 0.016, 0.068, 18]} />
        </mesh>
        <mesh position={[0, 0.425, 0.24]} material={m.copperAccent}>
          <cylinderGeometry args={[0.02, 0.02, 0.012, 18]} />
        </mesh>

        {/* Animated live water column flowing straight into sink pool */}
        <mesh ref={waterRef} position={[0, 0.04, 0.24]} material={m.waterStream}>
          <cylinderGeometry args={[0.011, 0.016, 0.76, 16]} />
        </mesh>
      </group>

      {/* Prep deck props: bevelled cutting board, chef GN pans */}
      <group ref={propsRef} position={[-0.62, H + 0.046, 0.06]}>
        <RoundedBox args={[0.82, 0.032, 0.54]} radius={0.01} material={m.rubberGasket} castShadow receiveShadow />
        {/* Knife resting delicately on board */}
        <mesh position={[-0.12, 0.024, 0.08]} rotation={[0, 0.35, 0]} material={m.brightSteel} castShadow>
          <boxGeometry args={[0.28, 0.006, 0.038]} />
        </mesh>
        <RoundedBox args={[0.12, 0.018, 0.024]} radius={0.006} position={[-0.31, 0.024, 0.14]} rotation={[0, 0.35, 0]} material={m.copperAccent} />

        {/* Nested GN pans */}
        <group position={[0.68, 0.048, -0.06]}>
          <RoundedBox args={[0.38, 0.095, 0.48]} radius={0.014} material={m.brightSteel} castShadow />
          <mesh position={[0, 0.046, 0]} material={m.darkSteel}>
            <boxGeometry args={[0.32, 0.016, 0.42]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
