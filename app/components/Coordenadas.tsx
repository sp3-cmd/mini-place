import { EllipsisVertical, MapPin } from "lucide-react"
import { AnimatePresence, motion } from "motion/react";

interface $Coordenadas {
    lastSquareX: number | boolean;
    lastSquareY: number | boolean;
}
export const Coordenadas = ( p : $Coordenadas ) => {

    return (
        <AnimatePresence>
            {(p.lastSquareX && p.lastSquareY) && 
                    <motion.div
        initial={{ bottom: '-440px', opacity: 0 }}
        animate={{ bottom: '40px', opacity: 1 }}
        exit={{ bottom: '-440px', opacity: 0 }}
        className="p-4 py-5 duration-200 transition-all ease-in-out z-[3333] w-[520px] rounded-box shadow-lg bg-primary-200 bottom-10 fixed left-1/2 translate-x-[-50%]">
            <div className="w-full flex items-center justify-between">
                <div className="flex-col items-center w-full">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center justify-center gap-0">
                            <div className="w-fit p-2 rounded-full bg-primary-300"><MapPin color="white" /></div>
                            <div className="ml-2 gap-0 text-lg text-white flex flex-col items-start justify-start">
                                <span className="">Pixel: {p.lastSquareX}, {p.lastSquareY}</span>
                            </div>
                        </div>

                        <div className="w-fit h-fit">
                            <button className="p-1 cursor-pointer text-white hover:bg-[#a09fa4]/20 rounded-full flex items-center justify-center"><EllipsisVertical size={15} /></button>
                        </div>
                    </div>

                    <span className="ml-2 text-sm text-[#a09fa4]">Puedes compartir tu posición.</span>

                </div>
            </div>
        </motion.div>}
        </AnimatePresence>

    )
}