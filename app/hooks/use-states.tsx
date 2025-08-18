import { create } from "zustand";

interface $useStatesList {
    openPaintPanel: boolean;
}

interface $useStates extends $useStatesList {
    setState: (field: keyof $useStatesList, newvalue: boolean) => void;
};

export const useStates = create<$useStates>((set) => ({
    openPaintPanel: false,
    setState: (field: keyof $useStatesList, newvalue: boolean) => {
        set((old) => ({
            ...old,
            [field]: newvalue
        }))
    }
}))