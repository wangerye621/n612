import { create } from "zustand"
import { persist } from "zustand/middleware"

interface User {
  username: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
}

const VALID_USERNAME = "wanger"
const VALID_PASSWORD = "wanger90"

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (username, password) => {
        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
          set({ user: { username }, isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
    }),
    {
      name: "auth-storage",
    }
  )
)
