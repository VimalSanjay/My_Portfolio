"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
function Rings() {
  const group = useRef<Group>(null);
  useFrame((s, delta) => {
    if (group.current) {
      group.current.rotation.y += Math.min(delta, 0.07) * 0.14;
      group.current.rotation.x = 0.42 + s.pointer.y * 0.13;
      group.current.position.x = s.pointer.x * 0.08;
    }
  });
  return (
    <group ref={group} rotation={[0.42, 0.2, -0.24]}>
      {["#2454ff", "#8254ef", "#00b5a5"].map((c, i) => (
        <mesh key={c} rotation={[i * 0.91, i * 0.75, i * 0.45]}>
          <torusGeometry args={[1, 0.048, 10, 80]} />
          <meshStandardMaterial color={c} metalness={0.45} roughness={0.27} />
        </mesh>
      ))}
    </group>
  );
}
export default function ThreeScene() {
  return (
    <Canvas
      dpr={[1, 1.45]}
      camera={{ position: [0, 0, 3.3], fov: 46 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.9} />
      <directionalLight position={[3, 4, 4]} intensity={3.5} />
      <Rings />
    </Canvas>
  );
}
