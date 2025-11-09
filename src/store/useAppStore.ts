import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type Theme = 'light' | 'dark'
interface UIState {
  theme: Theme
  filter: string
  setFilter: (s: string) => void
  toggleTheme: () => void
}

export const useAppStore = create<UIState>()(
  devtools(
    persist(
      immer((set) => ({
        theme: 'light' as Theme,
        filter: '',
        setFilter: (filter) =>
          set((s) => {
            s.filter = filter
          }),
        toggleTheme: () =>
          set((s) => {
            s.theme = s.theme === 'light' ? 'dark' : 'light'
          }),
      })),
      {
        name: 'app-ui',
        partialize: (s) => ({ theme: s.theme }),
        version: 1,
      },
    ),
    { name: 'AppStore' },
  ),
)
