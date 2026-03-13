import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function HomePage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="p-6">
        <h1 className="mb-2 text-3xl font-semibold">React + R3F Frontend Ready</h1>
        <p className="mb-5 text-slate-300">
          Includes routing, Zustand, API integration layer, and a working 3D configurator scene.
        </p>
        <Button asChild>
          <Link to="/configurator" className="gap-2">
            Open Configurator <ArrowRight size={16} />
          </Link>
        </Button>
      </Card>
      <Card className="p-6">
        <h2 className="mb-2 text-xl font-semibold">Backend Contract</h2>
        <ul className="space-y-1 text-sm text-slate-300">
          <li>POST /auth/login</li>
          <li>POST /auth/register</li>
          <li>GET /configs</li>
          <li>POST /configs</li>
          <li>PUT /configs/:id</li>
          <li>DELETE /configs/:id</li>
        </ul>
      </Card>
    </div>
  )
}