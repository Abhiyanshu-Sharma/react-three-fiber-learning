import { OrbitControls } from "@react-three/drei";

export default function Lesson05CameraControls() {
  return (
    <>
      <OrbitControls />
      <directionalLight position={[2, 5, 1]} />
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}