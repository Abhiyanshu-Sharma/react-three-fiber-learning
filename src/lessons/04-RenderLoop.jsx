import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Lesson04RenderLoop() {
  const boxRef = useRef();

  useFrame((state, delta) => {
    if (!boxRef.current) return;
    boxRef.current.rotation.x += delta * 0.5;
    boxRef.current.rotation.y += delta * 0.5;
    boxRef.current.rotation.z += delta * 0.5;
  });

  return (
    <>
      <directionalLight position={[2, 5, 1]} />
      <mesh ref={boxRef}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}