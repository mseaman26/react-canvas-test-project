
import './App.css'
import { Canvas, Shape } from '@bucky24/react-canvas'

function App() {

  return (
    <>
      <Canvas
        width={300}
        height={300}
      >
        <Shape
          x={40}
          y={0}
          points={[
            { x: 10, y: 10 },
            { x: 100, y: 10 },
            { x: 10, y: 100 }
          ]}
          color="#f00"
          fill={true}
        />
      </Canvas>
    </>
  )
}

export default App
