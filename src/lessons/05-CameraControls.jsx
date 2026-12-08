import { OrbitControls } from "@react-three/drei";

export default function Lesson05CameraControls() {
  return (
    <>
      <OrbitControls enableDamping />
      <axesHelper args={[5]} />
      <gridHelper args={[10, 10]} />

      <directionalLight position={[2, 5, 1]} />
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}