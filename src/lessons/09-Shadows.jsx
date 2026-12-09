import { useRef } from "react";
import { OrbitControls, GizmoHelper, GizmoViewport, useHelper } from "@react-three/drei";
import { DirectionalLightHelper, CameraHelper } from "three";
import { useControls } from "leva";

function ShadowLight() {
  const dirLightRef = useRef();

  const { intensity, showShadowCamera } = useControls("Shadow Light", {
    intensity: { value: 2, min: 0, max: 5, step: 0.1 },
    showShadowCamera: true,
  });

  useHelper(dirLightRef, DirectionalLightHelper, 1, "yellow");
  useHelper(
    showShadowCamera && dirLightRef.current?.shadow?.camera && { current: dirLightRef.current.shadow.camera },
    CameraHelper
  );

  return (
    <directionalLight
      ref={dirLightRef}
      position={[3, 6, 3]}
      intensity={intensity}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-near={1}
      shadow-camera-far={20}
      shadow-camera-left={-5}
      shadow-camera-right={5}
      shadow-camera-top={5}
      shadow-camera-bottom={-5}
      shadow-bias={-0.0005}
    />
  );
}

export default function Lesson09Shadows() {
  return (
    <>
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport />
      </GizmoHelper>

      <gridHelper args={[20, 20, 0xff22aa, 0x55ccff]} />
      <axesHelper args={[10]} />
      <OrbitControls />

      <ambientLight intensity={0.25} />
      <ShadowLight />

      {/* Shadow-casting cube */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={0x00bfff} />
      </mesh>

      {/* Shadow-receiving ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[15, 15]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
    </>
  );
}