import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, GizmoHelper, GizmoViewport } from "@react-three/drei";
import { useControls } from "leva";

export default function Lesson07LevaControls() {
  const boxRef = useRef();

  const { speed, color, wireframe } = useControls({
    speed: {
      value: 0.005,
      min: 0.0,
      max: 0.03,
      step: 0.001,
    },
    color: "#00bfff",
    wireframe: false,
  });

  useFrame(() => {
    if (!boxRef.current) return;
    boxRef.current.rotation.x += speed;
    boxRef.current.rotation.y += speed;
    boxRef.current.rotation.z += speed;
  });

  return (
    <>
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport />
      </GizmoHelper>

      <gridHelper args={[20, 20, 0xff22aa, 0x55ccff]} />
      <axesHelper args={[10]} />
      <OrbitControls />

      <directionalLight position={[2, 5, 1]} />
      <mesh ref={boxRef}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={color} wireframe={wireframe} />
      </mesh>
    </>
  );
}