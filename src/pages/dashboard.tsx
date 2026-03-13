import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { deleteConfig, fetchConfigs } from '@/lib/api/configs'
import { useConfigStore } from '@/stores/config-store'
import type { SavedConfig } from '@/types/api'

function ConfigCard({
  config,
  onOpen,
  onDelete,
  deleting,
}: {
  config: SavedConfig
  onOpen: () => void
  onDelete: () => void
  deleting: boolean
}) {
  return (
    <Card className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-5 gap-4 hover:border-slate-600 transition">
      <div className="flex-1">
        <h3 className="font-semibold text-indigo-100 text-lg">{config.name}</h3>
        <p className="text-sm text-slate-400 mt-1">Updated: {new Date(config.updatedAt).toLocaleString()}</p>
      </div>
      <div className="flex gap-2 sm:flex-shrink-0">
        <Button variant="default" onClick={onOpen} className="flex-1 sm:flex-none">
          Open
        </Button>
        <Button variant="outline" onClick={onDelete} disabled={deleting} className="flex-1 sm:flex-none">
          Delete
        </Button>
      </div>
    </Card>
  )
}

export function DashboardPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const loadConfig = useConfigStore((state) => state.loadConfig)

  const configsQuery = useQuery({
    queryKey: ['configs'],
    queryFn: fetchConfigs,
  })
  const configs = configsQuery.data ?? []

  const deleteMutation = useMutation({
    mutationFn: deleteConfig,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configs'] })
    },
  })

  if (configsQuery.isLoading) {
    return <p className="text-slate-200 text-lg">Loading configurations...</p>
  }

  if (configsQuery.isError) {
    return <p className="text-red-400 text-lg bg-red-900/20 rounded px-4 py-3">Failed to load configurations. Check backend and auth token.</p>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-indigo-300">Saved Configurations</h1>
        <Button onClick={() => navigate('/configurator')} size="lg">
          Create New
        </Button>
      </div>
      {configs.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-slate-300 text-lg">No configurations yet.</p>
          <p className="text-slate-400 mt-2">Create your first configuration in the configurator.</p>
          <Button onClick={() => navigate('/configurator')} className="mt-6">
            Start Configuring
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {configs.map((config) => (
            <ConfigCard
              key={config.id}
              config={config}
              deleting={deleteMutation.isPending}
              onOpen={() => {
                loadConfig(config)
                navigate('/configurator')
              }}
              onDelete={() => deleteMutation.mutate(config.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}