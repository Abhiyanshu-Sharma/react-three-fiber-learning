import { Canvas } from "@react-three/fiber";
// import Lesson02aGeometries from "./lessons/02a-Geometries";
// import Lesson02bMaterials from "./lessons/02b-Materials";
// import Lesson03Transforms from "./lessons/03-Transforms";
import Lesson04RenderLoop from "./lessons/04-RenderLoop";
import Lesson05CameraControls from "./lessons/05-CameraControls";

function App() {
  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [4, 4, 4] }}>
        {/* <Lesson02aGeometries /> */}
        {/* <Lesson02bMaterials /> */}
        {/* <Lesson03Transforms /> */}
        {/* <Lesson04RenderLoop /> */}
        <Lesson05CameraControls />
      </Canvas>
    </div>
  );
}

export default App;