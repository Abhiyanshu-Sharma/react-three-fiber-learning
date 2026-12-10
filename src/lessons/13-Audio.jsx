import { Suspense, useRef, useState } from "react";
import {
  OrbitControls,
  GizmoHelper,
  GizmoViewport,
  PositionalAudio,
  useCursor,
} from "@react-three/drei";

function SoundSpeaker() {
  const soundRef = useRef();
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useCursor(hovered);

  const toggleAudio = (e) => {
    e.stopPropagation();
    if (!soundRef.current) return;

    if (playing) {
      soundRef.current.pause();
      setPlaying(false);
    } else {
      soundRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <mesh
      position={[0, 1, 0]}
      scale={playing ? 1.15 : 1}
      onClick={toggleAudio}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={playing ? "#22c55e" : "#00bfff"} />

      {/* 3D Spatial Audio attached directly to this mesh */}
      <PositionalAudio
        ref={soundRef}
        url="/audio/sound.mp3"
        distance={3}
        loop
      />
    </mesh>
  );
}

export default function Lesson13Audio() {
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

      <Suspense fallback={null}>
        <SoundSpeaker />
      </Suspense>
    </>
  );
}