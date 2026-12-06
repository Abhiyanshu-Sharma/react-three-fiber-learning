import { Canvas } from "@react-three/fiber"
import Lesson02aGeometries from "./lessons/02a-Geometries"
import Lesson02bMaterials from "./lessons/02b-Materials"
import Lesson03Transforms from "./lessons/03-Transforms"

function App() {
  return (
    <div id="canvas-container">
      <Canvas>
        <Lesson02aGeometries />
        <Lesson02bMaterials />
        <Lesson03Transforms />
      </Canvas>
    </div>
  )
}

export default App
