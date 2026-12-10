import { Canvas } from "@react-three/fiber";
// import Lesson02aGeometries from "./lessons/02a-Geometries";
// import Lesson02bMaterials from "./lessons/02b-Materials";
// import Lesson03Transforms from "./lessons/03-Transforms";
import Lesson04RenderLoop from "./lessons/04-RenderLoop";
import Lesson05CameraControls from "./lessons/05-CameraControls";
import Lesson06HelpersGizmo from "./lessons/06-HelpersGizmo";
import Lesson07LevaControls from "./lessons/07-LevaControls";
import Lesson08Lights from "./lessons/08-Lights";
import Lesson09Shadows from "./lessons/09-Shadows";
import Lesson10LoadingModels from "./lessons/10-LoadingModels";
import Lesson11Textures from "./lessons/11-Textures";
import Lesson12Raycasting from "./lessons/12-Raycasting";
import Lesson13Audio from "./lessons/13-Audio";

function App() {
  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [4, 4, 4] }}>
        {/* <Lesson02aGeometries /> */}
        {/* <Lesson02bMaterials /> */}
        {/* <Lesson03Transforms /> */}
        {/* <Lesson04RenderLoop /> */}
        {/* <Lesson05CameraControls /> */}
        {/* < Lesson06HelpersGizmo/> */}
        {/* < Lesson07LevaControls/> */}
        {/* < Lesson08Lights/> */}
        {/* < Lesson09Shadows/> */}
        {/* < Lesson10LoadingModels/> */}
        {/* < Lesson11Textures/> */}
        {/* < Lesson12Raycasting/> */}
        < Lesson13Audio/>
      </Canvas>
    </div>
  );
}

export default App;