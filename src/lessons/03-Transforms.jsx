export default function Lesson03Transforms() {
  return (
    <>
      <directionalLight position={[2, 5, 1]} />
      <mesh
        position={[-2, -2, -1]}
        rotation={[0, 0, Math.PI]}
        scale={[2, 0.5, 2]}
      >
        <torusKnotGeometry args={[1.7, 0.3, 256, 256]} />
        <meshToonMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}