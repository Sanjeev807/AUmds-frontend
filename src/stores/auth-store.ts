import { create } from 'zustand'
import type { User } from '@/types/api'

type AuthState = {
  token: string | null
  user: User | null
  setSession: (token: string, user: User) => void
  logout: () => void
}

const initialToken = localStorage.getItem('auth_token')
const initialUser = localStorage.getItem('auth_user')

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  user: initialUser ? (JSON.parse(initialUser) as User) : null,
  setSession: (token, user) => {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('auth_user', JSON.stringify(user))
    set({ token, user })
  },
  logout: () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    set({ token: null, user: null })
  },
}))