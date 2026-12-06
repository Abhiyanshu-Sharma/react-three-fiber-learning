export default function Lesson02aGeometries() {
  return (
    <mesh>
      {/* <boxGeometry args={[2, 3, 2]} /> */}
      {/* <sphereGeometry args={[3, 8, 8]} /> */}
      <torusKnotGeometry args={[1.7, 0.3, 256, 256]} />

      <meshBasicMaterial color={0x00bfff} wireframe />
    </mesh>
  );
}