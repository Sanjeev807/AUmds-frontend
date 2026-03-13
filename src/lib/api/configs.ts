import { apiClient } from '@/lib/api/client'
import type { ConfigPayload, SavedConfig } from '@/types/api'

export async function fetchConfigs() {
  const { data } = await apiClient.get<SavedConfig[]>('/configs')
  return data
}

export async function createConfig(payload: ConfigPayload) {
  const { data } = await apiClient.post<SavedConfig>('/configs', payload)
  return data
}

export async function updateConfig(id: string, payload: ConfigPayload) {
  const { data } = await apiClient.put<SavedConfig>(`/configs/${id}`, payload)
  return data
}

export async function deleteConfig(id: string) {
  await apiClient.delete(`/configs/${id}`)
}