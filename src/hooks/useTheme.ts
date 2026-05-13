import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeStore {
  isDark: boolean
  toggle: () => void
}

export const useTheme = create<ThemeStore>()(
  persist(
    (set) => ({
      isDark: true,
      toggle: () =>
        set((state) => {
          const next = !state.isDark
          if (next) {
            document.documentElement.classList.add('dark')
            document.body.classList.remove('light')
          } else {
            document.documentElement.classList.remove('dark')
            document.body.classList.add('light')
          }
          return { isDark: next }
        }),
    }),
    { name: 'nexus-theme' }
  )
)
