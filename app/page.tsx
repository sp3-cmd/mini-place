"use client"
import { Tools } from "./components/Tools";
import { Canvas } from "./components/Canvas";
import { useEffect } from "react";
// we use pusher to manage streaming channels
import { pusherClient } from "@/libs/pusher";
import { $DataPost } from "./api/pixel/route";
import { getAllPixels } from "@/server/actions/pixels";
import { useCanvas } from "./hooks/use-canvas";

const Draw = () => {

  const { addSquare } = useCanvas((c) => c);

  useEffect(() => {
    const channel = pusherClient.subscribe('px-channel'); // abrv: pixel-channel

    channel.bind('new-pixel', (d: $DataPost) => {
      // @ts-expect-error The .pixel is n't include in the 
      // Interface.$DataPost (review /api/pixel/route.ts) => line:60
      const $prepareItem = {items: d.pixel.squares};
      addSquare(0, 0, $prepareItem);
    })

    return () => {
      pusherClient.unsubscribe('px-channel');
    }
  }, []);


  useEffect(() => {
    async function $getAllPixels() {
      const $responseAllPixels = await getAllPixels();
      if($responseAllPixels.items.length > 0 ) {
        addSquare(0, 0, $responseAllPixels);
      }
      
    }

    $getAllPixels();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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