import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { getKitchenMaterials } from './steelTextures';

const STEAM_COUNT = 18;

/**
 * Upgraded 6-Burner Heavy-Duty Commercial Gas Range with chamfered RoundedBox panels,
 * animated flickering blue-to-amber gas flames, simmering stainless stockpot,
 * rising translucent steam wisps, and glowing convection oven.
 */
export function CookingRangeModel({ visible = true }) {
  const m = useMemo(() => getKitchenMaterials(), []);

  const flameRefs = useRef([]);
  const steamRefs = useRef([]);
  const ovenGlowRef = useRef();

  const W = 2.38;
  const D = 1.08;
  const legH = 0.22;
  const bodyH = 0.92;
  const topY = legH + bodyH;

  const burnerCols = [-0.72, 0, 0.72];
  const burnerRows = [-0.18, 0.24];
  const knobPositions = [-0.92, -0.62, -0.32, 0.02, 0.32, 0.62, 0.92];

  const steamSeeds = useMemo(
    () =>
      Array.from({ length: STEAM_COUNT }, (_, i) => ({
        angle: (i / STEAM_COUNT) * Math.PI * 2,
        radius: 0.04 + (i % 4) * 0.04,
        phase: (i * 0.23) % 1,
        drift: ((i % 5) - 2) * 0.04,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Flicker active burner flames organically
    flameRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      const f = 0.9 + Math.sin(t * 19 + idx * 1.7) * 0.1 + Math.sin(t * 33 + idx) * 0.06;
      grp.scale.set(1 + (f - 1) * 0.35, f * 1.25, 1 + (f - 1) * 0.35);
    });

    // Subtle oven warmth breath
    if (ovenGlowRef.current) {
      ovenGlowRef.current.intensity = 1.25 + Math.sin(t * 2.2) * 0.25;
    }

    // Rising steam wisps from simmering stockpot at center-front burner (0, topY+0.38, 0.24)
    for (let i = 0; i < STEAM_COUNT; i++) {
      const sp = steamRefs.current[i];
      if (!sp) continue;
      const sd = steamSeeds[i];
      const age = (t * 0.42 + sd.phase) % 1;
      sp.position.set(
        Math.cos(sd.angle + t * 0.6) * (sd.radius + age * 0.12) + sd.drift * age,
        topY + 0.36 + age * 0.72,
        0.24 + Math.sin(sd.angle + t * 0.6) * (sd.radius + age * 0.1)
      );
      const scale = 0.18 + age * 0.42;
      sp.scale.set(scale, scale, 1);
      sp.material.opacity = Math.sin(age * Math.PI) * 0.32;
    }
  });

  return (
    <group visible={visible} position={[0, 0.02, 0]}>
      {/* Reinforced tubular legs */}
      {[
        [-W / 2 + 0.14, -D / 2 + 0.15],
        [W / 2 - 0.14, -D / 2 + 0.15],
        [-W / 2 + 0.14, D / 2 - 0.15],
        [W / 2 - 0.14, D / 2 - 0.15],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.016, 0]} material={m.rubberGasket} castShadow>
            <cylinderGeometry args={[0.044, 0.048, 0.032, 22]} />
          </mesh>
          <mesh position={[0, legH / 2 + 0.015, 0]} material={m.brightSteel} castShadow>
            <cylinderGeometry args={[0.038, 0.034, legH - 0.02, 22]} />
          </mesh>
          <mesh position={[0, 0.06, 0]} material={m.copperAccent}>
            <cylinderGeometry args={[0.041, 0.041, 0.012, 20]} />
          </mesh>
        </group>
      ))}

      {/* Main chamfered stainless oven body */}
      <RoundedBox
        args={[W, bodyH - 0.12, D - 0.08]}
        radius={0.02}
        smoothness={3}
        position={[0, legH + bodyH / 2 - 0.06, -0.02]}
        material={m.brushedSteel}
        castShadow
        receiveShadow
      />

      {/* Recessed dark burner deck */}
      <mesh position={[0, topY - 0.048, 0]} material={m.darkSteel} castShadow receiveShadow>
        <boxGeometry args={[W - 0.08, 0.06, D - 0.08]} />
      </mesh>

      {/* Side rim rails */}
      <RoundedBox args={[0.085, 0.092, D]} radius={0.014} position={[-W / 2 + 0.04, topY, 0]} material={m.brushedSteel} castShadow />
      <RoundedBox args={[0.085, 0.092, D]} radius={0.014} position={[W / 2 - 0.04, topY, 0]} material={m.brushedSteel} castShadow />

      {/* 6 cast-iron spider grates + brass burners + animated gas flames */}
      {burnerCols.map((bx, ci) =>
        burnerRows.map((bz, ri) => {
          const idx = ci * 2 + ri;
          const isLit = ri === 1 || ci === 1;
          return (
            <group key={`${ci}-${ri}`} position={[bx, topY + 0.005, bz]}>
              <RoundedBox args={[0.64, 0.044, 0.04]} radius={0.008} position={[0, 0.03, 0.16]} material={m.castIron} castShadow />
              <RoundedBox args={[0.64, 0.044, 0.04]} radius={0.008} position={[0, 0.03, -0.16]} material={m.castIron} castShadow />
              <RoundedBox args={[0.04, 0.044, 0.34]} radius={0.008} position={[-0.3, 0.03, 0]} material={m.castIron} castShadow />
              <RoundedBox args={[0.04, 0.044, 0.34]} radius={0.008} position={[0.3, 0.03, 0]} material={m.castIron} castShadow />
              <mesh position={[0, 0.035, 0]} material={m.castIron} castShadow>
                <boxGeometry args={[0.62, 0.036, 0.028]} />
              </mesh>
              <mesh position={[0, 0.035, 0]} material={m.castIron} castShadow>
                <boxGeometry args={[0.028, 0.036, 0.34]} />
              </mesh>
              <mesh position={[0, 0.035, 0]} rotation={[0, Math.PI / 4, 0]} material={m.castIron}>
                <boxGeometry args={[0.42, 0.032, 0.024]} />
              </mesh>
              <mesh position={[0, 0.035, 0]} rotation={[0, -Math.PI / 4, 0]} material={m.castIron}>
                <boxGeometry args={[0.42, 0.032, 0.024]} />
              </mesh>

              {/* Brass burner crown */}
              <mesh position={[0, 0.012, 0]} material={m.brassBurner}>
                <cylinderGeometry args={[0.108, 0.118, 0.044, 24]} />
              </mesh>
              <mesh position={[0, 0.036, 0]} material={m.castIron}>
                <cylinderGeometry args={[0.068, 0.072, 0.012, 20]} />
              </mesh>

              {/* Animated layered gas flame ring */}
              {isLit && (
                <group
                  ref={(el) => {
                    flameRefs.current[idx] = el;
                  }}
                  position={[0, 0.032, 0]}
                >
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.102, 0.012, 8, 28]} />
                    <meshBasicMaterial color="#3ea6ff" transparent opacity={0.9} toneMapped={false} />
                  </mesh>
                  <mesh position={[0, 0.016, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.098, 0.006, 8, 24]} />
                    <meshBasicMaterial color="#7fe7ec" transparent opacity={0.82} toneMapped={false} />
                  </mesh>
                </group>
              )}
            </group>
          );
        })
      )}

      {/* Gleaming stainless steel stockpot simmering on front-center burner */}
      <group position={[0, topY + 0.06, 0.24]}>
        <mesh position={[0, 0.14, 0]} material={m.brightSteel} castShadow receiveShadow>
          <cylinderGeometry args={[0.21, 0.205, 0.28, 32]} />
        </mesh>
        {/* Copper-clad induction bottom rim */}
        <mesh position={[0, 0.015, 0]} material={m.copperAccent}>
          <cylinderGeometry args={[0.208, 0.208, 0.03, 32]} />
        </mesh>
        {/* Top rolled lip */}
        <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.brightSteel}>
          <torusGeometry args={[0.208, 0.012, 12, 32]} />
        </mesh>
        {/* Twin side handles */}
        {[-0.225, 0.225].map((hx, i) => (
          <mesh key={i} position={[hx, 0.21, 0]} rotation={[0, Math.PI / 2, 0]} material={m.brightSteel}>
            <torusGeometry args={[0.048, 0.01, 10, 18, Math.PI]} />
          </mesh>
        ))}
      </group>

      {/* Rising translucent steam wisps above stockpot */}
      {steamSeeds.map((_, i) => (
        <sprite
          key={i}
          ref={(el) => {
            steamRefs.current[i] = el;
          }}
        >
          <spriteMaterial map={m.softGlowTex} color="#e6eef8" transparent opacity={0} depthWrite={false} />
        </sprite>
      ))}

      {/* Control manifold panel */}
      <group position={[0, topY - 0.11, D / 2 - 0.025]}>
        <RoundedBox args={[W, 0.19, 0.125]} radius={0.016} material={m.brushedSteel} castShadow receiveShadow />
        <RoundedBox args={[W, 0.038, 0.125]} radius={0.01} position={[0, 0.102, 0.086]} material={m.brightSteel} castShadow />
        <mesh position={[0, 0.072, 0.066]} material={m.copperAccent}>
          <boxGeometry args={[W - 0.08, 0.012, 0.008]} />
        </mesh>

        {knobPositions.map((kx, i) => (
          <group key={i} position={[kx, -0.01, 0.072]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={i === 6 ? m.copperAccent : m.darkSteel}>
              <cylinderGeometry args={[0.046, 0.05, 0.02, 22]} />
            </mesh>
            <mesh position={[0, 0, 0.024]} rotation={[Math.PI / 2, 0, 0]} material={m.castIron} castShadow>
              <cylinderGeometry args={[0.038, 0.042, 0.038, 22]} />
            </mesh>
            <mesh position={[0, 0.015, 0.044]} material={m.copperAccent}>
              <boxGeometry args={[0.009, 0.024, 0.008]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Convection oven door with warm pulsing interior glow */}
      <group position={[0, legH + 0.31, D / 2 - 0.04]}>
        <RoundedBox args={[1.66, 0.56, 0.05]} radius={0.014} material={m.brushedSteel} castShadow receiveShadow />
        <RoundedBox args={[1.08, 0.33, 0.02]} radius={0.012} position={[0, -0.02, 0.024]} material={m.castIron} />
        <mesh position={[0, -0.02, 0.035]} material={m.glassDark}>
          <boxGeometry args={[0.98, 0.25, 0.008]} />
        </mesh>
        <mesh position={[0, 0.08, 0.022]} material={m.ledWarm}>
          <boxGeometry args={[0.8, 0.016, 0.01]} />
        </mesh>
        <pointLight ref={ovenGlowRef} position={[0, 0, 0.14]} color="#2fa1a6" intensity={1.35} distance={2.2} />
        <mesh position={[0, 0.2, 0.095]} rotation={[0, 0, Math.PI / 2]} material={m.brightSteel} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 1.4, 20]} />
        </mesh>
        {[-0.58, 0.58].map((hx, i) => (
          <mesh key={i} position={[hx, 0.2, 0.058]} rotation={[Math.PI / 2, 0, 0]} material={m.darkSteel}>
            <cylinderGeometry args={[0.015, 0.019, 0.074, 16]} />
          </mesh>
        ))}
      </group>

      {/* Flanking utility panels */}
      <RoundedBox args={[0.28, 0.56, 0.044]} radius={0.01} position={[0.98, legH + 0.31, D / 2 - 0.04]} material={m.brushedSteel} castShadow />
      <RoundedBox args={[0.28, 0.56, 0.044]} radius={0.01} position={[-0.98, legH + 0.31, D / 2 - 0.04]} material={m.brushedSteel} castShadow />

      {/* High backsplash riser & pot shelf */}
      <RoundedBox args={[W, 0.72, 0.062]} radius={0.016} position={[0, topY + 0.36, -D / 2 + 0.036]} material={m.brushedSteel} castShadow receiveShadow />
      {[-0.65, 0, 0.65].map((vx, i) => (
        <RoundedBox key={i} args={[0.42, 0.046, 0.01]} radius={0.005} position={[vx, topY + 0.42, -D / 2 + 0.068]} material={m.castIron} />
      ))}
      <RoundedBox args={[W, 0.05, 0.42]} radius={0.014} position={[0, topY + 0.72, -D / 2 + 0.2]} material={m.brushedSteel} castShadow receiveShadow />
      <mesh position={[0, topY + 0.72, -D / 2 + 0.41]} rotation={[0, 0, Math.PI / 2]} material={m.brightSteel}>
        <cylinderGeometry args={[0.025, 0.025, W, 18]} />
      </mesh>
    </group>
  );
}
