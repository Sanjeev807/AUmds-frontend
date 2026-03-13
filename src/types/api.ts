export type User = {
  id: string
  name: string
  email: string
}

export type AuthResponse = {
  token: string
  user: User
}

export type ConfigPayload = {
  id?: string
  name: string
  color: string
  roughness: number
  metalness: number
  autoRotate: boolean
}

export type SavedConfig = ConfigPayload & {
  id: string
  createdAt: string
  updatedAt: string
  screenshotUrl?: string
}