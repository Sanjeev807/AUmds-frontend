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
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      <Card className="space-y-5 p-6 h-fit sticky top-4">
        <h2 className="text-2xl font-bold text-indigo-300">Configuration</h2>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-200">Name</span>
          <Input
            value={config.name}
            onChange={(event) => setConfig({ name: event.target.value })}
            placeholder="My Configuration"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-200">Color</span>
          <div className="flex items-center gap-3">
            <Input
              type="color"
              value={config.color}
              onChange={(event) => setConfig({ color: event.target.value })}
              className="h-10 w-16 cursor-pointer"
            />
            <span className="text-sm text-slate-300">{config.color}</span>
          </div>
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-200">Roughness: {config.roughness.toFixed(2)}</span>
          <Input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={config.roughness}
            onChange={(event) => setConfig({ roughness: Number(event.target.value) })}
            className="cursor-pointer"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-200">Metalness: {config.metalness.toFixed(2)}</span>
          <Input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={config.metalness}
            onChange={(event) => setConfig({ metalness: Number(event.target.value) })}
            className="cursor-pointer"
          />
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input
            checked={config.autoRotate}
            onChange={(event) => setConfig({ autoRotate: event.target.checked })}
            type="checkbox"
            className="w-4 h-4 rounded cursor-pointer"
          />
          <span className="text-slate-200">Auto rotate</span>
        </label>

        <Button
          className="w-full mt-6"
          onClick={() => mutation.mutate(config)}
          disabled={!token || mutation.isPending}
          size="lg"
        >
          {mutation.isPending ? 'Saving...' : token ? 'Save configuration' : 'Login to save'}
        </Button>
      </Card>

      <ProductScene config={config} />
    </div>
  )
}