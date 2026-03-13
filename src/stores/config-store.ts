import { create } from 'zustand'
import type { ConfigPayload } from '@/types/api'

const defaultConfig: ConfigPayload = {
  name: 'My Config',
  color: '#6366f1',
  roughness: 0.35,
  metalness: 0.2,
  autoRotate: true,
}

type ConfigState = {
  currentConfig: ConfigPayload
  setConfig: (payload: Partial<ConfigPayload>) => void
  loadConfig: (payload: ConfigPayload) => void
  resetConfig: () => void
}

export const useConfigStore = create<ConfigState>((set) => ({
  currentConfig: defaultConfig,
  setConfig: (payload) =>
    set((state) => ({
      currentConfig: {
        ...state.currentConfig,
        ...payload,
      },
    })),
  loadConfig: (payload) => set({ currentConfig: payload }),
  resetConfig: () => set({ currentConfig: defaultConfig }),
}))