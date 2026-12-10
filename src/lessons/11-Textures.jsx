import { Suspense } from "react";
import { OrbitControls, GizmoHelper, GizmoViewport, useTexture } from "@react-three/drei";
import { useControls } from "leva";

function MultiFaceBox() {
  const textures = useTexture([
    "/textures/texture.jpg",
    "/textures/texture2.jpg",
    "/textures/texture3.jpg",
    "/textures/texture4.jpg",
    "/textures/texture5.jpg",
    "/textures/texture6.jpg",
  ]);

  return (
    <mesh position={[0, 1, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      {textures.map((tex, index) => (
        <meshStandardMaterial key={index} attach={`material-${index}`} map={tex} />
      ))}
    </mesh>
  );
}

function StarsSphere() {
  const starsMap = useTexture("/textures/stars.jpg");

  return (
    <mesh position={[0, 1.5, 0]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial map={starsMap} />
    </mesh>
  );
}

export default function Lesson11Textures() {
  const { mode } = useControls({
    mode: {
      value: "cube",
      options: ["cube", "stars"],
    },
  });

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
        {mode === "cube" ? <MultiFaceBox /> : <StarsSphere />}
      </Suspense>
    </>
  );
}