import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface listFeatures {
    label: string;
    done: boolean;
}
interface listBugs {
    label: string;
}

interface $Modal {
    open: boolean;
    onClose: () => void;
}
export const Modal = (p: $Modal) => {

    const $listofFeatures: listFeatures[] = [
        {
            label: 'Draw pixel style',
            done: true
        },
        {
            label: 'Do zoom',
            done: true,
        },
        {
            label: 'Save data',
            done: false,
        },
        {
            label: 'Share data',
            done: false,
        },
    ]

    const $listofBugs: listBugs[] = [
        {
            label: 'The zoom is stuck'
        },
        {
            label: "The application is very slow if you don't have a good device."
        },
    ]

    return (
        <>
            <AnimatePresence>
                {p.open &&
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: .90 }}
                        className="flex fixed items-start overflow-y-auto lg:overflow-hidden lg:items-center justify-center w-full h-full z-[3500] left-0 top-0 bg-transparent">

                        <div className="mt-10 lg:mt-0 overflow-y-auto w-[95%] lg:w-[calc(64rem)] bg-white p-4 rounded-xl flex items-center justify-center flex-col">
                            <div className="w-full flex items-center justify-end">
                                <button onClick={() => { p.onClose() }} className="cursor-pointer">
                                    <X size={15} />
                                </button>
                            </div>
                            <div className="text-lg"><h3 className="text-primary text-[30px]">Mini Place v0.0.1</h3></div>
                            <div className="text-sm flex items-center gap-2 justify-center">
                                <div className="text-slate-900">powered by: <a href="https://github.com/sp3-cmd" className="underline text-blue-900">sp3-cmd</a></div>
                                <div className="text-slate-900">reference: <a href="https://wplace.live" className="underline text-blue-900">wplace.live</a></div>
                            </div>

                            <section className="w-full mt-4">
                                <div className="pb-2 font-medium text-[20px]">Features</div>

                                <div className="w-full flex flex-col items-center justify-start gap-3">
                                    {$listofFeatures.map((i, index) => (
                                        <div
                                            key={`feature_${index}_${i.label}` + Math.random()}
                                            className="flex items-center justify-start w-full bg-[#f2f7fe] ring-2 ring-[#e0e6ef] p-2 rounded-sm">
                                            <span>{i.done ? '✅' : '❌'}</span>
                                            <span className="ml-1">{i.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="w-full mt-4">
                                <div className="pb-2 font-medium text-[20px]">Bugs</div>

                                <div className="w-full flex flex-col items-center justify-start gap-3">
                                    {$listofBugs.map((i, index) => (
                                        <div
                                        key={`bug_${index}_` + Math.random()}
                                        className="flex items-center justify-start w-full bg-[#f2f7fe] ring-2 ring-[#e0e6ef] p-2 rounded-sm">
                                            <span>🐞</span>
                                            <span className="ml-1">{i.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </motion.div>}

                {p.open && <div onClick={() => {p.onClose()}} className="fixed left-0 top-0 z-[2500] bg-black/50 w-full h-full" />}

            </AnimatePresence>
        </>
    )
}