import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { ProductScene } from '@/components/three/product-scene'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { createConfig } from '@/lib/api/configs'
import { useAuthStore } from '@/stores/auth-store'
import { useConfigStore } from '@/stores/config-store'

export function ConfiguratorPage() {
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const config = useConfigStore((state) => state.currentConfig)
  const setConfig = useConfigStore((state) => state.setConfig)

  const mutation = useMutation({
    mutationFn: createConfig,
    onSuccess: () => navigate('/dashboard'),
  })

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <Card className="space-y-4 p-4">
        <h2 className="text-xl font-semibold">Configuration</h2>
        <label className="block space-y-2 text-sm">
          <span>Name</span>
          <Input
            value={config.name}
            onChange={(event) => setConfig({ name: event.target.value })}
            placeholder="Config name"
          />
        </label>
        <label className="block space-y-2 text-sm">
          <span>Color</span>
          <Input
            type="color"
            value={config.color}
            onChange={(event) => setConfig({ color: event.target.value })}
          />
        </label>
        <label className="block space-y-2 text-sm">
          <span>Roughness ({config.roughness.toFixed(2)})</span>
          <Input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={config.roughness}
            onChange={(event) => setConfig({ roughness: Number(event.target.value) })}
          />
        </label>
        <label className="block space-y-2 text-sm">
          <span>Metalness ({config.metalness.toFixed(2)})</span>
          <Input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={config.metalness}
            onChange={(event) => setConfig({ metalness: Number(event.target.value) })}
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            checked={config.autoRotate}
            onChange={(event) => setConfig({ autoRotate: event.target.checked })}
            type="checkbox"
          />
          Auto rotate
        </label>

        <Button
          className="w-full"
          onClick={() => mutation.mutate(config)}
          disabled={!token || mutation.isPending}
        >
          {mutation.isPending ? 'Saving...' : token ? 'Save configuration' : 'Login to save'}
        </Button>
      </Card>

      <ProductScene config={config} />
    </div>
  )
}