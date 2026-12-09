import { Suspense } from "react";
import { OrbitControls, GizmoHelper, GizmoViewport, useGLTF } from "@react-three/drei";

function Model() {
  const result = useGLTF("/cute.glb");
  return <primitive object={result.scene} position={[0, 0, 0]} scale={5} />;
}

export default function Lesson10LoadingModels() {
  return (
    <>
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport />
      </GizmoHelper>

      <gridHelper args={[20, 20, 0xff22aa, 0x55ccff]} />
      <axesHelper args={[10]} />
      <OrbitControls />

      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={2} />

      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </>
  );
}