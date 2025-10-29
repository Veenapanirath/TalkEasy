import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("takleasy-theme")||"forest",
  setTheme: (theme) => 
    {
        localStorage.setItem("talkeasy-theme",theme);
        set({theme})
    },
}))