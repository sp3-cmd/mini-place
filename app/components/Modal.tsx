import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface listFeatures {
    label: string;
    done: boolean;
}

interface $Modal {
    open: boolean;
    onClose: () => void;
}
export const Modal = (p: $Modal) => {

    const $listofFeatures: listFeatures[] = [
        {
            label: 'Dibujar en el lienzo-pixel',
            done: true
        },
        {
            label: 'Ralizar zoom en el lienzo-pixel',
            done: true,
        },
        {
            label: 'Guardar información (prisma.db)',
            done: true,
        },
        {
            label: 'Compartír información',
            done: true,
        },
    ]

    const listaContribudores = [
        {
            username: "Sp3-cmd",
            source_picture: "https://avatars.githubusercontent.com/u/222516851?v=4"
        }
    ]

    return (
        <>
            <AnimatePresence>
                {p.open &&
                    <motion.div
                        key={Math.random()}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: .90 }}
                        className="flex fixed items-start overflow-y-auto lg:overflow-hidden lg:items-center justify-center w-full h-full z-[3500] left-0 top-0 bg-transparent">

                        <div className="mt-10 lg:mt-0 overflow-y-auto w-[95%] lg:w-[calc(64rem)] bg-[#18181c] border border-[#28282c] p-4 rounded-xl flex items-center justify-center flex-col">
                            <div className="text-white w-full flex items-center justify-end">
                                <button onClick={() => { p.onClose() }} className="text-white hover:bg-[#a09fa4]/20 p-1 rounded-lg cursor-pointer">
                                    <X size={15} />
                                </button>
                            </div>
                            <div className="text-lg"><h3 className="text-white text-[30px]">Mini Place v0.0.3-alpha</h3></div>
                            <div className="text-sm flex items-center mb-4 gap-2 justify-center">
                                <div className="text-[#a09fa4]">Repo: <a href="https://github.com/sp3-cmd/mini-place" className="underline text-blue-500">/mini-place</a></div>
                                <div className="text-[#a09fa4]">-</div>
                                <div className="text-[#a09fa4]">Reference: <a href="https://wplace.live" className="underline text-blue-500">wplace.live</a></div>
                            </div>

                            <div role="separator" className="bg-[#28282c] w-full my-1 h-[1px]"></div>

                            <section className="gap-4 flex flex-col w-full text-white mt-4">
                                <div>
                                    <div className="pl-2 pb-1 text-lg">Información</div>
                                    <div className="w-full flex items-center justify-start flex-wrap gap-2 pl-2">
                                        <span className="text-[#a09fa4] text-sm">Este proyecto está inspirado en sitios como <a href="https://wplace.live" className="text-blue-500 underline">wplace</a> y <a href="https://es.wikipedia.org/wiki/Place_(Reddit)" className="text-blue-500 underline">r/place</a>, con el único objetivo de divertir y practicar programación. Este repositorio, código y sitio no tienen fines de lucro, sino que se ofrecen como un proyecto <a href="https://en.wikipedia.org/wiki/Open_source" className="text-blue-500 underline">open source</a> para la comunidad.</span>
                                    </div>
                                </div>

                                <div>
                                    <div className="pl-2 pb-1 text-lg">Desarrolladores</div>
                                    <div className="w-full flex items-center justify-start flex-wrap gap-2 pl-2">
                                        {listaContribudores.map((i, index) => (
                                            <a href={"https://github.com/" + i.username} key={Math.random() + '_' + index + i.username} className="flex text-sm items-center hover:text-white/80 hover:underline cursor-pointer rounded-lg text-[#a09fa4] justify-center gap-2 w-fit">
                                                <div className="bg-cover bg-center w-[26px] rounded-full h-[26px] bg-no-repeat" style={{
                                                    backgroundImage: `url(${i.source_picture})`
                                                }} />
                                                <span>{i.username}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div className="pl-2 pb-1 text-lg">Features</div>
                                    <div className="w-full flex items-start flex-col justify-start flex-wrap gap-1 pl-2">
                                        {$listofFeatures.map((item, index) => (
                                        <span key={index + item.label} className="text-[#a09fa4] flex text-sm"><span className="flex w-[13px]">{index+1}.</span> {item.label} {!item.done ? '❌' : '✔️'}</span>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        </div>
                    </motion.div>}

                {p.open && <div onClick={() => { p.onClose() }} className="fixed left-0 top-0 z-[2500] bg-black/50 w-full h-full" />}

            </AnimatePresence>
        </>
    )
}