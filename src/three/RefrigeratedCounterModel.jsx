import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { getKitchenMaterials } from './steelTextures';

const MIST_COUNT = 16;

/**
 * Upgraded 3-Door Refrigerated Prep Counter with chamfered RoundedBox geometry,
 * smooth animated door peek revealing cold interior LED shelves,
 * spinning condenser fan behind louvers, and drifting cool mist wisps.
 */
export function RefrigeratedCounterModel({ visible = true }) {
  const m = useMemo(() => getKitchenMaterials(), []);

  const leftDoorRef = useRef();
  const fanRef = useRef();
  const mistRefs = useRef([]);

  const W = 2.76;
  const D = 1.04;
  const bodyH = 0.88;
  const legH = 0.24;
  const topY = legH + bodyH;

  const doorPositions = [-0.94, -0.26, 0.42];
  const doorW = 0.64;
  const louverRows = Array.from({ length: 10 }, (_, i) => legH + 0.14 + i * 0.06);

  const mistSeeds = useMemo(
    () =>
      Array.from({ length: MIST_COUNT }, (_, i) => ({
        x: -1.16 + (i % 4) * 0.16,
        y: legH + 0.2 + (i % 5) * 0.12,
        phase: (i * 0.37) % 1,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Gentle periodic door swing on left bay to reveal lit cold interior
    if (leftDoorRef.current) {
      const wave = Math.max(0, Math.sin(t * 0.55 - 0.6));
      leftDoorRef.current.rotation.y = -wave * 0.78;
    }

    // Continuous spinning condenser fan blades inside right grille
    if (fanRef.current) {
      fanRef.current.rotation.z = t * 8.5;
    }

    // Subtle cool mist particles drifting softly out when door opens
    const doorOpen = leftDoorRef.current ? Math.min(1, -leftDoorRef.current.rotation.y * 1.4) : 0;
    for (let i = 0; i < MIST_COUNT; i++) {
      const sp = mistRefs.current[i];
      if (!sp) continue;
      const seed = mistSeeds[i];
      const age = (t * 0.45 + seed.phase) % 1;
      sp.position.set(
        seed.x + Math.sin(t * 1.4 + i) * 0.05,
        seed.y - age * 0.22,
        D / 2 + 0.05 + age * 0.34
      );
      sp.material.opacity = doorOpen * (1 - age) * 0.26;
      const sc = 0.16 + age * 0.28;
      sp.scale.set(sc, sc, 1);
      sp.visible = doorOpen > 0.05;
    }
  });

  return (
    <group visible={visible} position={[0, 0.02, 0]}>
      {/* Adjustable stainless legs */}
      {[
        [-W / 2 + 0.14, -D / 2 + 0.14],
        [W / 2 - 0.14, -D / 2 + 0.14],
        [-W / 2 + 0.14, D / 2 - 0.14],
        [W / 2 - 0.14, D / 2 - 0.14],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.016, 0]} material={m.rubberGasket} castShadow>
            <cylinderGeometry args={[0.044, 0.048, 0.032, 22]} />
          </mesh>
          <mesh position={[0, legH / 2 + 0.015, 0]} material={m.brightSteel} castShadow>
            <cylinderGeometry args={[0.036, 0.032, legH - 0.02, 22]} />
          </mesh>
          <mesh position={[0, 0.06, 0]} material={m.copperAccent}>
            <cylinderGeometry args={[0.039, 0.039, 0.012, 20]} />
          </mesh>
        </group>
      ))}

      {/* Main insulated cabinet body */}
      <RoundedBox
        args={[W, bodyH, D - 0.06]}
        radius={0.02}
        smoothness={3}
        position={[0, legH + bodyH / 2, -0.02]}
        material={m.brushedSteel}
        castShadow
        receiveShadow
      />

      {/* Cold recessed cavity visible when left door opens */}
      <group position={[-0.94, legH + bodyH / 2, D / 2 - 0.06]}>
        <mesh material={m.castIron}>
          <boxGeometry args={[0.56, bodyH - 0.16, 0.08]} />
        </mesh>
        {/* Glowing interior cool LED strip */}
        <mesh position={[0, bodyH / 2 - 0.12, 0.025]} material={m.ledCool}>
          <boxGeometry args={[0.48, 0.022, 0.018]} />
        </mesh>
        <pointLight position={[0, 0.1, 0.18]} color="#7ec8ff" intensity={1.8} distance={2.2} />
        {/* Interior stainless wire shelves */}
        {[-0.12, 0.12].map((sy, i) => (
          <mesh key={i} position={[0, sy, 0.01]} material={m.brightSteel}>
            <boxGeometry args={[0.5, 0.018, 0.08]} />
          </mesh>
        ))}
      </group>

      {/* Door 1 (hinged on left edge for smooth animated swing!) */}
      <group position={[-0.94 - doorW / 2, legH + bodyH / 2, D / 2 - 0.015]} ref={leftDoorRef}>
        <group position={[doorW / 2, 0, 0]}>
          <mesh position={[0, 0, -0.022]} material={m.rubberGasket}>
            <boxGeometry args={[doorW + 0.008, bodyH - 0.09, 0.024]} />
          </mesh>
          <RoundedBox args={[doorW - 0.01, bodyH - 0.11, 0.044]} radius={0.012} smoothness={3} material={m.brushedSteel} castShadow receiveShadow />
          <RoundedBox args={[doorW - 0.12, 0.026, 0.024]} radius={0.006} position={[0, (bodyH - 0.11) / 2 - 0.045, 0.028]} material={m.brightSteel} castShadow />
          <mesh position={[0, (bodyH - 0.11) / 2 - 0.072, 0.02]} material={m.castIron}>
            <boxGeometry args={[doorW - 0.13, 0.03, 0.012]} />
          </mesh>
          <mesh position={[0, -(bodyH - 0.11) / 2 + 0.06, 0.023]} material={m.copperAccent}>
            <boxGeometry args={[doorW - 0.18, 0.008, 0.006]} />
          </mesh>
        </group>
      </group>

      {/* Doors 2 & 3 */}
      {doorPositions.slice(1).map((dx, idx) => (
        <group key={idx} position={[dx, legH + bodyH / 2, D / 2 - 0.015]}>
          <mesh position={[0, 0, -0.022]} material={m.rubberGasket}>
            <boxGeometry args={[doorW + 0.008, bodyH - 0.09, 0.024]} />
          </mesh>
          <RoundedBox args={[doorW - 0.01, bodyH - 0.11, 0.044]} radius={0.012} smoothness={3} material={m.brushedSteel} castShadow receiveShadow />
          <RoundedBox args={[doorW - 0.12, 0.026, 0.024]} radius={0.006} position={[0, (bodyH - 0.11) / 2 - 0.045, 0.028]} material={m.brightSteel} castShadow />
          <mesh position={[0, (bodyH - 0.11) / 2 - 0.072, 0.02]} material={m.castIron}>
            <boxGeometry args={[doorW - 0.13, 0.03, 0.012]} />
          </mesh>
          <mesh position={[0, -(bodyH - 0.11) / 2 + 0.06, 0.023]} material={m.copperAccent}>
            <boxGeometry args={[doorW - 0.18, 0.008, 0.006]} />
          </mesh>
        </group>
      ))}

      {/* Cool drifting mist sprites */}
      {mistSeeds.map((_, i) => (
        <sprite
          key={i}
          ref={(el) => {
            mistRefs.current[i] = el;
          }}
        >
          <spriteMaterial map={m.softGlowTex} color="#a8ddff" transparent opacity={0} depthWrite={false} />
        </sprite>
      ))}

      {/* Right-side compressor housing + spinning fan behind louvers */}
      <group position={[1.07, 0, D / 2 - 0.015]}>
        <mesh position={[0, legH + bodyH / 2 - 0.05, -0.016]} material={m.castIron}>
          <boxGeometry args={[0.48, bodyH - 0.18, 0.028]} />
        </mesh>

        {/* Spinning condenser fan wheel behind louvers */}
        <group ref={fanRef} position={[0, legH + 0.38, -0.006]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={m.copperAccent}>
            <cylinderGeometry args={[0.036, 0.036, 0.012, 16]} />
          </mesh>
          {[0, 1, 2, 3, 4].map((bi) => (
            <mesh key={bi} rotation={[0, 0, (bi * Math.PI * 2) / 5]} material={m.darkSteel}>
              <boxGeometry args={[0.048, 0.32, 0.008]} />
            </mesh>
          ))}
        </group>

        {/* Slatted louvers */}
        {louverRows.map((ly, i) => (
          <mesh key={i} position={[0, ly, 0.012]} rotation={[0.48, 0, 0]} material={m.brushedSteel} castShadow>
            <boxGeometry args={[0.44, 0.022, 0.014]} />
          </mesh>
        ))}

        {/* Digital LED Microprocessor Display */}
        <group position={[0, legH + bodyH - 0.1, 0.014]}>
          <RoundedBox args={[0.34, 0.15, 0.03]} radius={0.01} material={m.castIron} />
          <mesh position={[0, 0, 0.016]} material={m.controllerScreen}>
            <planeGeometry args={[0.28, 0.115]} />
          </mesh>
        </group>
      </group>

      {/* Beveled Overhanging Worktop */}
      <RoundedBox
        args={[W + 0.04, 0.062, D + 0.04]}
        radius={0.016}
        smoothness={4}
        position={[0, topY + 0.03, 0]}
        material={m.brushedSteel}
        castShadow
        receiveShadow
      />
      <mesh position={[0, topY + 0.026, D / 2 + 0.02]} rotation={[0, 0, Math.PI / 2]} material={m.brightSteel} castShadow>
        <cylinderGeometry args={[0.031, 0.031, W + 0.02, 24]} />
      </mesh>

      {/* Backsplash */}
      <RoundedBox
        args={[W + 0.04, 0.22, 0.05]}
        radius={0.012}
        position={[0, topY + 0.155, -D / 2 + 0.012]}
        material={m.brushedSteel}
        castShadow
        receiveShadow
      />

      {/* Top GN pan rail (Pizza Range / Pan Cooler preview) */}
      <group position={[-0.3, topY + 0.075, -0.18]}>
        {[-0.78, -0.39, 0, 0.39, 0.78].map((px, i) => (
          <group key={i} position={[px, 0, 0]}>
            <RoundedBox args={[0.35, 0.045, 0.42]} radius={0.01} material={m.brightSteel} castShadow />
            <mesh position={[0, 0.025, 0]} material={m.darkSteel}>
              <boxGeometry args={[0.31, 0.012, 0.38]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Low-profile glass sneeze guard canopy */}
      <RoundedBox args={[2.06, 0.02, 0.48]} radius={0.008} position={[-0.3, topY + 0.245, -0.22]} material={m.glassDark} />
      <mesh position={[-1.3, topY + 0.15, -0.44]} material={m.brightSteel}>
        <cylinderGeometry args={[0.013, 0.013, 0.19, 14]} />
      </mesh>
      <mesh position={[0.7, topY + 0.15, -0.44]} material={m.brightSteel}>
        <cylinderGeometry args={[0.013, 0.013, 0.19, 14]} />
      </mesh>
    </group>
  );
}
