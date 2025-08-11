import React, { RefObject } from "react";
import { create } from "zustand";

interface CanvasProps {
    canvas: HTMLCanvasElement  | null
    width: number,
    height: number,
    offset: offset
    ctx: CanvasRenderingContext2D | null | undefined
    scale: number,
    color: string;
    minScale: number;
    maxScale: number;
    zoomSpeed: number;
}
interface $canvashook extends CanvasProps {
    updateCanvas: (filed: keyof CanvasProps, value: string | number | offset) => void;
    initial: (canvas: HTMLCanvasElement | null) => void;
}

interface $CanvasHooksGeneral extends $canvashook {
   doZoom: (newScale: number, centerX: number, centerY: number) => void;
}

interface offset {
    x: number;
    y: number;
}

export const useCanvas = create<$CanvasHooksGeneral>((set, get) => ({
    canvas: null,
    width: 9602,
    height: 9602, 
    scale: 1,
    offset: {x: 0, y: 0},
    ctx: null,
    color: 'white',
    minScale: 1,
    maxScale: 75,
    zoomSpeed: 0.2,
    updateCanvas: (field, value) => {
        set((old) => ({ ...old, [field]: value }));
    },
    initial: (canvas: HTMLCanvasElement | null ) => {
        set((old) => ({...old, canvas}))
    },
    doZoom: (newScale: number, centerX: number, centerY: number) => {
        const $ = get();
        newScale = Math.min($.maxScale, Math.max($.minScale, newScale));

        const newOffsetX = centerX - ((centerX - $.offset.x) * newScale) / $.scale;
        const newOffsetY = centerY - ((centerY - $.offset.y) * newScale) / $.scale;
        set(() => (
            {
                offset: {x: newOffsetX, y: newOffsetY},
                scale: newScale
            }
        ))
    }
}));