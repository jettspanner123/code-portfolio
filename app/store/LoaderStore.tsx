import {create} from "zustand";

interface LoaderStore {
    isLoading: boolean;
    setLoading: (isLoading: boolean) => void;
    toggleLoading: () => void;
}

export const useLoaderStore = create<LoaderStore>((set, get) => ({
    isLoading: true,
    setLoading: (isLoading: boolean) => set({isLoading}),
    toggleLoading: () => set((state: LoaderStore) => ({
        isLoading: !state.isLoading
    }))
}));