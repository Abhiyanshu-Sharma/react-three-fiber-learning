import { OrbitControls, GizmoHelper, GizmoViewport } from "@react-three/drei";

export default function Lesson06HelpersGizmo() {
  return (
    <>
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport />
      </GizmoHelper>

      <gridHelper args={[20, 20, 0xff22aa, 0x55ccff]} />
      <axesHelper args={[10]} />
      <OrbitControls />

      <directionalLight position={[2, 5, 1]} />
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}