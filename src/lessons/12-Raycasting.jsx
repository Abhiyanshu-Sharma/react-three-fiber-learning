import { useState } from "react";
import { OrbitControls, GizmoHelper, GizmoViewport, useCursor } from "@react-three/drei";

function InteractiveBox({ position, baseColor, hoverColor }) {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  // Changes browser cursor to pointer when hovered
  useCursor(hovered);

  return (
    <mesh
      position={position}
      scale={active ? 1.3 : 1}
      onClick={(e) => {
        e.stopPropagation(); // Prevents click from passing through to objects behind it
        setActive(!active);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={hovered ? hoverColor : baseColor} />
    </mesh>
  );
}

export default function Lesson12Raycasting() {
  return (
    <>
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport />
      </GizmoHelper>

      <gridHelper args={[20, 20, 0xff22aa, 0x55ccff]} />
      <axesHelper args={[10]} />
      <OrbitControls />

      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={2} />

      <InteractiveBox position={[-2, 1, 0]} baseColor="#00bfff" hoverColor="#ff22aa" />
      <InteractiveBox position={[2, 1, 0]} baseColor="#22c55e" hoverColor="#f59e0b" />
    </>
  );
}