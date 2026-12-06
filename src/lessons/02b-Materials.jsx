export default function Lesson02bMaterials() {
  return (
    <>
      <directionalLight position={[2, 5, 1]} />
      <mesh>
        <torusKnotGeometry args={[1.7, 0.3, 256, 256]} />

        {/* <meshBasicMaterial wireframe /> */}
        {/* <meshBasicMaterial color={0x00bfff} /> */}
        {/* <meshPhongMaterial color={0x00bfff} /> */}
        <meshToonMaterial color={0x00bfff} />
      </mesh>
    </>
  );
}