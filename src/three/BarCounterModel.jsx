import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { getKitchenMaterials } from './steelTextures';

/**
 * Upgraded Coffee & Bar Line with chamfered architectural copper PVD slats,
 * illuminated ice chest, cocktail speed rail, animated twin espresso extraction
 * streams, pulsing steam wand wisps, and traveling warm LED bar glow!
 */
export function BarCounterModel({ visible = true }) {
  const m = useMemo(() => getKitchenMaterials(), []);

  const espressoLRef = useRef();
  const espressoRRef = useRef();
  const chaseRef = useRef();
  const wandSteamRef = useRef();

  const W = 2.96;
  const D = 0.98;
  const bodyH = 1.02;
  const legH = 0.14;
  const topY = legH + bodyH;

  const bottles = [-1.05, -0.84, -0.63, -0.42, -0.21];

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Gentle pulse on twin golden espresso extraction streams
    const flow = 0.92 + Math.sin(t * 16) * 0.12;
    if (espressoLRef.current) espressoLRef.current.scale.set(flow, 1, flow);
    if (espressoRRef.current) espressoRRef.current.scale.set(flow, 1, flow);

    // Subtle moving warm copper accent light sweep along bar front
    if (chaseRef.current) {
      chaseRef.current.position.x = Math.sin(t * 0.65) * 1.15;
    }

    // Soft steam puff from espresso steam wand
    if (wandSteamRef.current) {
      const a = (t * 0.85) % 1;
      wandSteamRef.current.position.set(0.5 + a * 0.06, topY + 0.17 + a * 0.24, 0.24);
      wandSteamRef.current.scale.setScalar(0.1 + a * 0.22);
      wandSteamRef.current.material.opacity = Math.sin(a * Math.PI) * 0.34;
    }
  });

  return (
    <group visible={visible} position={[0, 0.02, 0]}>
      {/* Recessed toe-kick */}
      <mesh position={[0, legH / 2, -0.04]} material={m.castIron} castShadow receiveShadow>
        <boxGeometry args={[W - 0.14, legH, D - 0.16]} />
      </mesh>

      {/* Main underbar chassis */}
      <RoundedBox
        args={[W, bodyH, D - 0.08]}
        radius={0.02}
        smoothness={3}
        position={[0, legH + bodyH / 2, -0.03]}
        material={m.darkSteel}
        castShadow
        receiveShadow
      />

      {/* Architectural slatted brushed steel + copper PVD fascia */}
      {Array.from({ length: 14 }, (_, i) => -1.3 + i * 0.2).map((px, i) => (
        <RoundedBox
          key={i}
          args={[0.165, bodyH - 0.1, 0.036]}
          radius={0.008}
          position={[px, legH + bodyH / 2 - 0.02, D / 2 - 0.055]}
          material={i % 4 === 2 ? m.copperAccent : m.brushedSteel}
          castShadow
        />
      ))}

      {/* Warm under-counter LED strip & traveling highlight light */}
      <mesh position={[0, topY - 0.03, D / 2 + 0.01]} material={m.ledWarm}>
        <boxGeometry args={[W - 0.12, 0.02, 0.024]} />
      </mesh>
      <mesh position={[0, legH + 0.02, D / 2 - 0.04]} material={m.ledWarm}>
        <boxGeometry args={[W - 0.2, 0.015, 0.018]} />
      </mesh>
      <pointLight ref={chaseRef} position={[0, topY - 0.1, D / 2 + 0.35]} color="#3cc6cc" intensity={2.4} distance={3.4} />

      {/* Continuous heavy SS-304 bar deck */}
      <RoundedBox
        args={[W + 0.06, 0.058, D + 0.04]}
        radius={0.016}
        smoothness={4}
        position={[0, topY + 0.028, 0]}
        material={m.brushedSteel}
        castShadow
        receiveShadow
      />

      {/* Elevated copper cocktail pass shelf */}
      <RoundedBox
        args={[1.66, 0.038, 0.27]}
        radius={0.01}
        position={[-0.68, topY + 0.125, 0.34]}
        material={m.copperAccent}
        castShadow
      />
      {[-1.35, -0.68, -0.02].map((sx, i) => (
        <mesh key={i} position={[sx, topY + 0.075, 0.34]} material={m.brightSteel}>
          <cylinderGeometry args={[0.019, 0.019, 0.085, 16]} />
        </mesh>
      ))}

      {/* Backlit Insulated Ice Chest with ice bed & sliding cover */}
      <group position={[-0.78, topY + 0.044, -0.08]}>
        <RoundedBox args={[0.94, 0.04, 0.56]} radius={0.01} material={m.castIron} />
        <RoundedBox args={[0.68, 0.046, 0.46]} radius={0.012} position={[-0.08, 0.022, 0]} material={m.iceMaterial} />
        <RoundedBox args={[0.3, 0.018, 0.5]} radius={0.006} position={[0.28, 0.034, 0]} material={m.brightSteel} castShadow />
      </group>

      {/* Speed rail with liquor bottles */}
      <group position={[-0.68, topY - 0.18, D / 2 + 0.095]}>
        <RoundedBox args={[1.26, 0.042, 0.165]} radius={0.01} material={m.brushedSteel} castShadow />
        <mesh position={[0, 0.08, 0.075]} material={m.brightSteel}>
          <boxGeometry args={[1.26, 0.022, 0.018]} />
        </mesh>
        {bottles.map((bx, i) => (
          <group key={i} position={[bx + 0.68, 0.15, 0]}>
            <mesh material={i % 2 === 0 ? m.glassDark : m.copperAccent} castShadow>
              <cylinderGeometry args={[0.042, 0.044, 0.26, 18]} />
            </mesh>
            <mesh position={[0, 0.17, 0]} material={i % 2 === 0 ? m.glassDark : m.copperAccent}>
              <cylinderGeometry args={[0.018, 0.036, 0.11, 16]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Center Cocktail Rinse Sink + Gooseneck */}
      <group position={[0.05, topY + 0.045, -0.06]}>
        <RoundedBox args={[0.42, 0.032, 0.42]} radius={0.008} material={m.castIron} />
        <mesh position={[0, 0.006, 0]} material={m.brightSteel}>
          <cylinderGeometry args={[0.06, 0.06, 0.012, 20]} />
        </mesh>
        <mesh position={[0, 0.18, -0.24]} material={m.brightSteel} castShadow>
          <cylinderGeometry args={[0.015, 0.017, 0.34, 18]} />
        </mesh>
        <mesh position={[0, 0.35, -0.16]} rotation={[0, Math.PI / 2, 0]} material={m.brightSteel}>
          <torusGeometry args={[0.08, 0.013, 14, 24, Math.PI]} />
        </mesh>
      </group>

      {/* Twin-Group Espresso Prep Station + animated golden extraction streams */}
      <group position={[0.88, topY + 0.058, -0.06]}>
        <RoundedBox args={[0.98, 0.46, 0.56]} radius={0.02} position={[0, 0.23, -0.08]} material={m.brushedSteel} castShadow receiveShadow />
        <RoundedBox args={[0.036, 0.48, 0.58]} radius={0.01} position={[-0.495, 0.23, -0.06]} material={m.copperAccent} castShadow />
        <RoundedBox args={[0.036, 0.48, 0.58]} radius={0.01} position={[0.495, 0.23, -0.06]} material={m.copperAccent} castShadow />
        <RoundedBox args={[0.94, 0.028, 0.48]} radius={0.008} position={[0, 0.47, -0.1]} material={m.brightSteel} />
        <RoundedBox args={[0.94, 0.06, 0.24]} radius={0.01} position={[0, 0.03, 0.24]} material={m.darkSteel} castShadow />

        {/* Twin group heads + animated extraction streams + cups */}
        {[-0.24, 0.24].map((gx, i) => (
          <group key={i} position={[gx, 0.24, 0.23]}>
            <mesh material={m.brightSteel} castShadow>
              <cylinderGeometry args={[0.072, 0.072, 0.09, 22]} />
            </mesh>
            <mesh position={[0, -0.06, 0.14]} rotation={[Math.PI / 2 - 0.1, 0, 0]} material={m.rubberGasket} castShadow>
              <cylinderGeometry args={[0.016, 0.022, 0.22, 16]} />
            </mesh>
            <mesh position={[0, 0.045, 0]} material={m.copperAccent}>
              <cylinderGeometry args={[0.074, 0.074, 0.012, 22]} />
            </mesh>

            {/* Animated espresso extraction stream pouring into cup */}
            <mesh
              ref={i === 0 ? espressoLRef : espressoRRef}
              position={[0, -0.095, 0]}
              material={m.espressoStream}
            >
              <cylinderGeometry args={[0.006, 0.009, 0.11, 10]} />
            </mesh>
            {/* Porcelain-style espresso cup on drip tray */}
            <mesh position={[0, -0.148, 0]} material={m.brightSteel} castShadow>
              <cylinderGeometry args={[0.044, 0.034, 0.062, 18]} />
            </mesh>

            {/* Steam wand */}
            <mesh
              position={[i === 0 ? -0.15 : 0.15, -0.05, 0.02]}
              rotation={[0.25, 0, i === 0 ? 0.15 : -0.15]}
              material={m.brightSteel}
            >
              <cylinderGeometry args={[0.009, 0.009, 0.22, 12]} />
            </mesh>
          </group>
        ))}

        {/* Warm cup stacks on top warmer */}
        {[-0.26, 0, 0.26].map((cx, i) => (
          <mesh key={i} position={[cx, 0.525, -0.1]} material={m.brightSteel} castShadow>
            <cylinderGeometry args={[0.052, 0.042, 0.09, 18]} />
          </mesh>
        ))}
      </group>

      {/* Steam puff sprite from left espresso wand */}
      <sprite ref={wandSteamRef}>
        <spriteMaterial map={m.softGlowTex} color="#edf3fa" transparent opacity={0} depthWrite={false} />
      </sprite>
    </group>
  );
}
