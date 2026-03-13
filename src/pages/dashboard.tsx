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
    <Card className="flex items-center justify-between p-4">
      <div>
        <h3 className="font-medium text-white">{config.name}</h3>
        <p className="text-sm text-slate-300">Updated: {new Date(config.updatedAt).toLocaleString()}</p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onOpen}>
          Open
        </Button>
        <Button variant="outline" onClick={onDelete} disabled={deleting}>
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
    return <p className="text-slate-300">Loading configurations...</p>
  }

  if (configsQuery.isError) {
    return <p className="text-rose-400">Failed to load configurations. Check backend and auth token.</p>
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Saved configurations</h1>
        <Button onClick={() => navigate('/configurator')}>New config</Button>
      </div>
      {configs.length === 0 ? (
        <Card className="p-5 text-slate-300">No configurations yet. Create one in configurator.</Card>
      ) : (
        configs.map((config) => (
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
        ))
      )}
    </div>
  )
}