import { useEffect, useRef, useState } from "react";
import { useCanvas } from "../hooks/use-canvas";

interface $Canvas {
    width: number;
    height: number;
}

export interface Square {
    x: number;
    y: number;
    color: string;
}

export const Canvas = (p: $Canvas) => {
    const { scale, color, updateCanvas, initial, doZoom, zoomSpeed, offset } = useCanvas((canvas) => canvas);
    const CanvasInitial = useRef<HTMLCanvasElement | null>(null);
    const [squares, setSquares] = useState<Square[]>([]);

    const CELL_SIZE = 1;

    // Variables para drag
    const dragging = useRef(false);
    const dragStart = useRef({ x: 0, y: 0 });
    const dragOffsetStart = useRef({ x: 0, y: 0 });

    // Render canvas con offset y scale
    const render = () => {
        const canvas = CanvasInitial.current;
        initial(canvas);

        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.setTransform(1, 0, 0, 1, 0, 0); // reset
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.setTransform(scale, 0, 0, scale, offset.x, offset.y);

        for (const sq of squares) {
            ctx.fillStyle = sq.color;
            ctx.fillRect(sq.x, sq.y, CELL_SIZE, CELL_SIZE);
        }
    };

    // Añade cuadrado ajustado a la grilla
    const addSquare = (x: number, y: number) => {
        const snappedX = Math.floor(x / CELL_SIZE) * CELL_SIZE;
        const snappedY = Math.floor(y / CELL_SIZE) * CELL_SIZE;
        const exists = squares.some(
            (sq) => sq.x === snappedX && sq.y === snappedY
        );
        if (!exists) {
            setSquares((prev) => [...prev, { x: snappedX, y: snappedY, color }]);
        }
    };

    // // Zoom al centro del canvas con animación simple (opcional)
    // const doZoom = (newScale: number, centerX: number, centerY: number) => {
    //     newScale = Math.min(maxScale, Math.max(minScale, newScale));

    //     const newOffsetX = centerX - ((centerX - offset.x) * newScale) / scale;
    //     const newOffsetY = centerY - ((centerY - offset.y) * newScale) / scale;

    //     setOffset({ x: newOffsetX, y: newOffsetY });
    //     updateCanvas("scale", newScale);
    // };

    useEffect(() => {
        const canvas = CanvasInitial.current;
        if (!canvas) return;

        // CLICK para dibujar
        const onClick = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX - rect.left - offset.x) / scale;
            const y = (e.clientY - rect.top - offset.y) / scale;
            addSquare(x, y);
        };

        // WHEEL para zoom con mouse
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            const zoomFactor = e.deltaY < 0 ? 1 + zoomSpeed : 1 - zoomSpeed;
            const newScale = scale * zoomFactor;

            doZoom(newScale, mouseX, mouseY);
        };

        // MOUSE DOWN para iniciar drag
        const onMouseDown = (e: MouseEvent) => {
            dragging.current = true;
            dragStart.current = { x: e.clientX, y: e.clientY };
            dragOffsetStart.current = { ...offset };
        };

        // MOUSE UP para finalizar drag
        const onMouseUp = () => {
            dragging.current = false;
        };

        // MOUSE MOVE para arrastrar
        const onMouseMove = (e: MouseEvent) => {
            if (!dragging.current) return;
            const dx = e.clientX - dragStart.current.x;
            const dy = e.clientY - dragStart.current.y;
            updateCanvas('offset', {
                x: dragOffsetStart.current.x + dx,
                y: dragOffsetStart.current.y + dy,
            })
        };

        canvas.addEventListener("click", onClick);
        canvas.addEventListener("wheel", onWheel, { passive: false });
        canvas.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);
        window.addEventListener("mousemove", onMouseMove);

        return () => {
            canvas.removeEventListener("click", onClick);
            canvas.removeEventListener("wheel", onWheel);
            canvas.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, [scale, offset, squares]);

    // BOTONES para zoom + y -
    const zoomIn = () => {
        const canvas = CanvasInitial.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        doZoom(scale * (1 + zoomSpeed), centerX, centerY);
    };

    const zoomOut = () => {
        const canvas = CanvasInitial.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        doZoom(scale * (1 - zoomSpeed), centerX, centerY);
    };

    useEffect(() => {
        render();
    }, [scale, squares, offset]);

    useEffect(() => {
        const canvas = CanvasInitial.current;
        if (canvas) {
            canvas.width = 9602;
            canvas.height = 9602;
        }
        render();
    }, []);

    return (
        <div
            style={{
                width: p.width + "px",
                height: p.height + "px",
                position: "relative",
            }}
            className="bg-primary z-1"
        >
            <canvas
                className="border"
                ref={CanvasInitial}
                id="canvas"
                style={{ userSelect: "none" }}
            ></canvas>
            <div
                style={{
                    position: "absolute",
                    top: 5,
                    right: 5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    zIndex: 10,
                }}
            >
                <button onClick={zoomIn} style={{ width: 30, height: 30 }}>
                    +
                </button>
                <button onClick={zoomOut} style={{ width: 30, height: 30 }}>
                    -
                </button>
            </div>
        </div>
    );
};
