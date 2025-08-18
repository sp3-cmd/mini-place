import { create } from "zustand";
import { Square } from "../components/Canvas";

interface CanvasProps {
    canvas: HTMLCanvasElement | null
    width: number,
    height: number,
    offset: offset
    ctx: CanvasRenderingContext2D | null | undefined
    scale: number,
    color: string;
    minScale: number;
    maxScale: number;
    zoomSpeed: number;
    squares: Square[];
    squaresGhost: Square[];
}

interface $canvashook extends CanvasProps {
    updateCanvas: (filed: keyof CanvasProps, value: string | number | offset | Square[]) => void;
    initial: (canvas: HTMLCanvasElement | null) => void;

}

interface $CanvasHooksGeneral extends $canvashook {
    doZoom: (newScale: number, centerX: number, centerY: number) => void;
    addSquare: (x: number, y: number, isevent?: $Event) => void;
    removeSquare: (x: number, y: number) => void;
}

interface offset {
    x: number;
    y: number;
}

interface $Event {
    items: Square[]
}

export const useCanvas = create<$CanvasHooksGeneral>((set, get) => ({
    canvas: null,
    width: 9602,
    height: 9602,
    scale: 1,
    offset: { x: 0, y: 0 },
    ctx: null,
    color: 'white',
    minScale: 1,
    maxScale: 75,
    zoomSpeed: 0.2,
    squares: [],
    squaresGhost: [],

    updateCanvas: (field, value) => {
        if (field === 'color' && typeof value === 'string') {
            set((old) => {
                const oldsSquareGhosts = old.squaresGhost.map((res) => ({
                    ...res,
                    color: value,
                }));
                return { ...old, color: value, squaresGhost: oldsSquareGhosts }
            });
        } else {
            set((old) => ({ ...old, [field]: value }));
        }
    },
    initial: (canvas: HTMLCanvasElement | null) => {
        set((old) => ({ ...old, canvas }))
    },
    doZoom: (newScale: number, centerX: number, centerY: number) => {
        const $ = get();
        newScale = Math.min($.maxScale, Math.max($.minScale, newScale));

        const newOffsetX = centerX - ((centerX - $.offset.x) * newScale) / $.scale;
        const newOffsetY = centerY - ((centerY - $.offset.y) * newScale) / $.scale;
        set(() => (
            {
                offset: { x: newOffsetX, y: newOffsetY },
                scale: newScale
            }
        ))
    },
    addSquare: (x: number, y: number, isevent?: $Event) => {
        const CELL_SIZE = 1;
        const $ = get();

        const snappedX = Math.floor(x / CELL_SIZE) * CELL_SIZE;
        const snappedY = Math.floor(y / CELL_SIZE) * CELL_SIZE;
        const randomPart = Math.random().toString(36).substring(2);
        
        // Review if the position of square already exists
        const reviewExisted = $.squaresGhost.filter((i) => i.x == snappedX && i.y == snappedY)[0];
        if(reviewExisted) return;

        if (!isevent) {
            const newSquareGhost = { id: randomPart, x: snappedX, y: snappedY, color: $.color, tk: '1234' }
            set((prev) => ({
                ...prev,
                squaresGhost: [
                    ...prev.squaresGhost,
                    newSquareGhost
                ]
            }))
        } else {
            set((prev) => {
                const isEventItems = [...prev.squares, ...isevent.items];

                return {
                    ...prev,
                    squaresGhost: [],
                    squares: isEventItems
                }
            });
        }
    },
    removeSquare: (x: number, y: number) => {
        const CELL_SIZE = 1;
        const snappedX = Math.floor(x / CELL_SIZE) * CELL_SIZE;
        const snappedY = Math.floor(y / CELL_SIZE) * CELL_SIZE;

        const filter = get().squaresGhost.filter((i) => !(i.x === snappedX && i.y === snappedY));
        
        set((old) => ({
            ...old,
            squaresGhost: [...filter]
        }))
    }
}));