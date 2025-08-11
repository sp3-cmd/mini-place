"use client"
import "maplibre-gl/dist/maplibre-gl.css";
import { Tools } from "./components/Tools";
import { Canvas } from "./components/Canvas";

const Draw = () => {

  return (
    <div className="css-cursor !text-black h-full w-full fixed left-0 top-0 bg-primary">
      <div className="flex items-center justify-center h-full w-full">
        <Tools />
        <main className="w-full h-full">
          <Canvas
            width={9602}
            height={9602}
          />
        </main>
      </div>
    </div>
  )
};

export default Draw;