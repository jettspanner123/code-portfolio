import {create} from "zustand";

interface useNavbarStoreType {
    textColor: string;
    isNavbarOpen: boolean;
    toggleNavbarOpen: () => void;
    setNavbarOpen: (open: boolean) => void;
    setTextColor: (color: string) => void;
}


const useNavbarStore = create<useNavbarStoreType>((set, get) => ({
    textColor: "#000000",
    isNavbarOpen: false,
    toggleNavbarOpen: () => set({isNavbarOpen: !get().isNavbarOpen}),
    setNavbarOpen: (open: boolean) => set({isNavbarOpen: open}),
    setTextColor: (color: string) => set({textColor: color})
}));

export default useNavbarStore;



