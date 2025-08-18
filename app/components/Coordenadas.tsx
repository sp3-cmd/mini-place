import { MapPin, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react";
import { Square } from "./Canvas";
import { useState } from "react";
import { useCanvas } from "../hooks/use-canvas";
import { useStates } from "../hooks/use-states";
import { createPixel } from "@/server/actions/pixels";

interface $HerramientaColoresCoordenadas {
    lastSquareX: number | boolean;
    lastSquareY: number | boolean;
    squareGhost: Square[]
}
export const HerramientaColoresCoordenadas = (p: $HerramientaColoresCoordenadas) => {

    const { updateCanvas } = useCanvas((c) => c);
    const { openPaintPanel, setState } = useStates((allHooks) => allHooks);

    const [colorSelected, setColorSelected] = useState('');

    const listaColores = [
        "#000000", "#1ABC9C", "#2ECC71", "#3498DB", "#34495E", "#27AE60", "#2980B9", "#2C3E50",
        "#7F8C8D", "#8E44AD", "#9B59B6", "#BDC3C7", "#C0392B", "#D35400", "#E67E22", "#E74C3C",
        "#E91E63", "#F1C40F", "#F39C12", "#F4D03F", "#F5B041", "#F5EEF8", "#FAD7A0", "#FDEBD0",
        "#FF5733", "#FF69B4", "#FF8C00", "#FFB6C1", "#FFCC00", "#FFD700", "#FFFF00", "#FFFFFF"
    ];

    const handlePaint = async () => {
        try {
            if(colorSelected.length > 0) {
                await createPixel(p.squareGhost);
                updateCanvas('squaresGhost', []);
                setState('openPaintPanel', false)            
            }
        }catch(err) {
            console.error({_errmsg: "A ocurrido un error inesperado. Por favor, intenta mas tarde", _err: err, _place: 4214})
        }
    }

    return (
       <>
        <AnimatePresence>
            {(p.squareGhost.length > 0 && !openPaintPanel) &&
                <motion.div
                    initial={{ bottom: '-440px', opacity: 0 }}
                    animate={{ bottom: '40px', opacity: 1 }}
                    exit={{ bottom: '-440px', opacity: 0 }}
                    className="p-4 py-5 duration-200 transition-all ease-in-out z-[3333] w-[520px] rounded-box shadow-lg bg-[#2c3640] primary-200 bottom-10 fixed left-1/2 translate-x-[-50%]">
                    <div className="w-full flex items-center justify-between">
                        <div className="flex-col items-center w-full">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center justify-center gap-0">
                                    <div className="w-fit p-2 rounded-full bg-primary-300"><MapPin color="white" /></div>
                                    <div className="ml-2 gap-0 text-lg text-white flex flex-col items-start justify-start">
                                        <span className="">Pixel: {p.squareGhost[p.squareGhost.length-1].x}, {p.squareGhost[p.squareGhost.length-1].y}</span>
                                    </div>
                                </div>

                                <div className="w-fit h-fit">
                                    <button onClick={() => {updateCanvas('squaresGhost', [])}} className="p-1 cursor-pointer text-white hover:bg-[#a09fa4]/20 rounded-full flex items-center justify-center"><X size={15} /></button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 items-start justify-start">
                                <span className="ml-2 text-sm text-[#a09fa4]">Puedes compartir tu posición.</span>
                                <div className="py-2 w-full flex items-center justify-center">
                                    <button onClick={() => {
                                        setState('openPaintPanel', true);
                                    }} className="w-[100%] hover:bg-slate-50 py-2 cursor-pointer flex items-center justify-center text-lg rounded-full bg-white text-black">
                                        <span className="text-lg">Pintar</span>
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>}

        </AnimatePresence>
        
        <AnimatePresence>

            {(p.squareGhost.length > 0 && openPaintPanel) &&
                <motion.div
                    initial={{ bottom: '-440px', opacity: 0 }}
                    animate={{ bottom: '0px', opacity: 1 }}
                    exit={{ bottom: '-440px', opacity: 0 }}
                    className="p-4 py-5x duration-200 transition-all ease-in-out z-[3333] w-[100%] h-fit rounded-t-box shadow-lg bg-[#2c3640] primary-200 bottom-10 fixed left-1/2 translate-x-[-50%]">
                    <div className="w-full flex items-center justify-between">
                        <div className="flex-col items-center w-full">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center justify-center gap-0">
                                    <div className="ml-2 gap-0 text-lg text-white flex flex-col items-start justify-start">
                                        <span className="">Paint Pixel: {p.squareGhost[p.squareGhost.length-1].x}, {p.squareGhost[p.squareGhost.length-1].y}</span>
                                    </div>
                                </div>

                                <div className="w-fit h-fit">
                                    <button onClick={() => {setState('openPaintPanel', false)}} className="p-1 cursor-pointer text-white hover:bg-[#a09fa4]/20 rounded-full flex items-center justify-center"><X size={15} /></button>
                                </div>
                            </div>

                            <div className="pb-2 md:grid-cols-16 mt-2 min-[100rem]:grid-cols-32 grid grid-cols-8 gap-2">
                                {listaColores.map((i, index) => (
                                    <button onClick={() => { setColorSelected(i); updateCanvas('color', i) }} key={index} className={`cursor-pointer shadow-lg hover:shadow-xl ease transition-all duration-200 ${colorSelected == i ? 'ring-3 ring-blue-500' : 'ring-blue-500/30 ring-0 hover:ring-3'} w-full rounded-xl flex h-10`} style={{ backgroundColor: i, aspectRatio: 1 }}></button>
                                ))}
                            </div>

                            <div className="py-2 w-full flex items-center justify-center">
                                <button onClick={async() => {
                                    await handlePaint();
                                }} disabled={!(colorSelected.length > 0 && p.squareGhost.length > 0)} className="disabled:opacity-90 disabled:cursor-not-allowed w-[100%] hover:bg-slate-50 py-3 cursor-pointer flex items-center justify-center text-lg rounded-full bg-white text-black">
                                    <span className="text-lg">Pintar</span>
                                </button>
                            </div>

                        </div>
                    </div>
                </motion.div>}
        </AnimatePresence>
        </>

    )
}