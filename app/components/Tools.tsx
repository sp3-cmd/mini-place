import { Github, Minus, Plus, ZoomIn } from "lucide-react";
import { JSX, useId, useRef, useState } from "react";
import { useCanvas } from "../hooks/use-canvas";
import { Modal } from "./Modal";

interface $$Tools {
    icon: JSX.Element,
    label: string;
    handle: () => void;
}
export const Tools = () => {

    const [ModalInfo, setModalInfo] = useState(false);

    const inputId = useId();
    // Referencia del centro del Canvas
    const CenterRef = useRef<HTMLDivElement>(null);

    const { scale, updateCanvas, canvas, doZoom, zoomSpeed } = useCanvas((canvas) => canvas)

    // IN = Aumentar zoom
    // OUT = Reducír zoom
    // SET_DEFAULT_ZOOM = Ubicar el zoom en 7% (> 5)
    const handleZoom = (type: 'in' | 'out' | 'set_default_zoom') => {
        if (!canvas || !CenterRef.current) return;

        const rect = canvas.getBoundingClientRect();
        const client = CenterRef.current?.getBoundingClientRect();
        const clientX = client.left;
        const clientY = client.top;
        const mouseX = clientX - rect.left;
        const mouseY = clientY - rect.top;

        //deltaY = -100 | 100
        const deltaY = type === 'in' ? -100 : 100
        const zoomFactor = deltaY < 0 ? 1 + zoomSpeed : 1 - zoomSpeed;
        const zoomFactorDefaultZoom = 6 - zoomSpeed;
        const newScale = (type === 'set_default_zoom' ? zoomFactorDefaultZoom : scale) * zoomFactor;

        doZoom(newScale, mouseX, mouseY);
    };

    const $Tools: $$Tools[] = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" className=""><path d="M480-680q-33 0-56.5-23.5T400-760q0-33 23.5-56.5T480-840q33 0 56.5 23.5T560-760q0 33-23.5 56.5T480-680Zm-60 560v-480h120v480H420Z"></path></svg>,
            label: 'Info',
            handle: () => { setModalInfo(!ModalInfo) },
        },
        {
            icon: <Plus size={18} />,
            label: 'Zoom In',
            handle: () => { handleZoom('in') },
        },
        {
            icon: <Minus size={18} />,
            label: 'Zoom Out',
            handle: () => { handleZoom('out') },
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" className="size-4.5"><path d="M240-120q-45 0-89-22t-71-58q26 0 53-20.5t27-59.5q0-50 35-85t85-35q50 0 85 35t35 85q0 66-47 113t-113 47Zm230-240L360-470l358-358q11-11 27.5-11.5T774-828l54 54q12 12 12 28t-12 28L470-360Z"></path></svg>,
            label: 'Color Palette',
            handle: () => {
                const inpit = document.getElementById(inputId);
                inpit?.click()
            },
        }
    ]

    return (
        <div className="cursor-auto z-50 fixed left-0 top-0 p-2 h-fit">
      
            <Modal
                onClose={() => { setModalInfo(false) }}
                open={ModalInfo}
            />
            <div onClick={() => {
                handleZoom('set_default_zoom')
            }} data-zoom={Math.round(scale) >= 5 ? 'true' : 'false'} className="select-none ease transition-all z-[500] data-[zoom=true]:opacity-0 cursor-pointer hover:opacity-90 opacity-[100] fixed flex items-center justify-center gap-0 px-4 ring-2 ring-primary-300 py-2 translate-x-[-50%] left-[50%] rounded-full bg-primary-200 text-white">
                <div className="flex mr-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" className="size-5"><path d="M380-720v-98L142-580h98v60H40v-200h60v98l238-238h-98v-60h200v200h-60ZM593-40q-24 0-46-9t-39-26L304-280l30-31q16-16 37.5-21.5t42.5.5l66 19v-327q0-17 11.5-28.5T520-680q17 0 28.5 11.5T560-640v433l-97-27 102 102q5 5 12.5 8.5T593-120h167q33 0 56.5-23.5T840-200v-160q0-17 11.5-28.5T880-400q17 0 28.5 11.5T920-360v160q0 66-47 113T760-40H593Zm7-280v-160q0-17 11.5-28.5T640-520q17 0 28.5 11.5T680-480v160h-80Zm120 0v-120q0-17 11.5-28.5T760-480q17 0 28.5 11.5T800-440v120h-80Zm-20 80Z"></path></svg>
                </div>
                <div className="text-base font-medium">Ampliar para ver los píxeles</div>
            </div>

            {/* Referencia del centro del canvas */}
            <div ref={CenterRef} className="bg-red-500 fixed left-1/2 top-1/2" style={{ transform: 'translate(-50%, -50%)' }}>

            </div>

            <div className="flex flex-col gap-2">
                {$Tools.map((i, index) => (
                    <div className=" bg-primary-200 hover:bg-primary-300 ease transition-all cursor-pointer p-2 rounded-full hover:shadow-lg shadow-sm text-white" onClick={i.handle} title={i.label} key={index}>
                        {i.icon}
                    </div>
                ))}
                <input onChange={(e) => { updateCanvas('color', e.target.value) }} hidden id={inputId} type="color" />
            </div>

            <div className="fixed flex items-center justify-center gap-2 right-0 p-2 top-0">
                <div className="flex items-center gap-2 justify-center bg-primary-200 hover:bg-primary-300 ease transition-all cursor-pointer p-2 rounded-full hover:shadow-lg shadow-sm text-white" title="">
                    <span className="text-sm">{Math.round(Math.round(scale) * 100 / 75)}%</span> <ZoomIn size={18} />
                </div>

                <a href="https://github.com/sp3-cmd/mini-place" target="_blank" className="flex items-center gap-2 justify-center bg-primary-200 hover:bg-primary-300 ease transition-all cursor-pointer p-2 rounded-full hover:shadow-lg shadow-sm text-white" title="">
                   <Github size={18} />
                </a>
            </div>
        </div>
    )
}