import { useRef } from "react";
import { OrbitControls, GizmoHelper, GizmoViewport, useHelper } from "@react-three/drei";
import { DirectionalLightHelper, SpotLightHelper, PointLightHelper } from "three";
import { useControls } from "leva";

function LightWithHelper({ type }) {
  const dirLightRef = useRef();
  const spotLightRef = useRef();
  const pointLightRef = useRef();

  useHelper(type === "directional" && dirLightRef, DirectionalLightHelper, 1, "yellow");
  useHelper(type === "spot" && spotLightRef, SpotLightHelper, "cyan");
  useHelper(type === "point" && pointLightRef, PointLightHelper, 0.5, "orange");

  return (
    <>
      {type === "ambient" && <ambientLight intensity={0.8} />}

      {type === "directional" && (
        <directionalLight ref={dirLightRef} position={[2, 5, 1]} intensity={1.5} />
      )}

      {type === "spot" && (
        <spotLight
          ref={spotLightRef}
          position={[2, 5, 2]}
          angle={0.4}
          penumbra={0.5}
          intensity={30}
        />
      )}

      {type === "point" && (
        <pointLight ref={pointLightRef} position={[2, 3, 2]} intensity={15} />
      )}
    </>
  );
}

export default function Lesson08Lights() {
  const { lightType } = useControls({
    lightType: {
      value: "directional",
      options: ["ambient", "directional", "spot", "point"],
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

      <LightWithHelper type={lightType} />

      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}