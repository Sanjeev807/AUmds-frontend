import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function HomePage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-full p-8 bg-gradient-to-r from-indigo-900/40 to-blue-900/40">
        <h1 className="mb-3 text-4xl font-bold text-indigo-100">React + R3F Frontend Ready</h1>
        <p className="text-slate-100 text-lg leading-relaxed">
          Includes routing, Zustand, API integration layer, and a working 3D configurator scene.
        </p>
      </Card>
      <Card className="p-6">
        <h2 className="mb-4 text-2xl font-bold text-indigo-300">Configurator</h2>
        <p className="mb-6 text-slate-200 text-sm">
          Build and customize your 3D model with our interactive configurator.
        </p>
        <Button asChild>
          <Link to="/configurator" className="gap-2">
            Open Configurator <ArrowRight size={16} />
          </Link>
        </Button>
      </Card>
      <Card className="p-6">
        <h2 className="mb-4 text-2xl font-bold text-indigo-300">Dashboard</h2>
        <p className="mb-6 text-slate-200 text-sm">
          View and manage all your configurations in one place.
        </p>
        <Button asChild>
          <Link to="/dashboard" className="gap-2">
            View Dashboard <ArrowRight size={16} />
          </Link>
        </Button>
      </Card>
      <Card className="p-6">
        <h2 className="mb-4 text-2xl font-bold text-indigo-300">Backend Contract</h2>
        <ul className="space-y-2 text-sm text-slate-200">
          <li className="border-l-2 border-indigo-500 pl-3">POST /auth/login</li>
          <li className="border-l-2 border-indigo-500 pl-3">POST /auth/register</li>
          <li className="border-l-2 border-indigo-500 pl-3">GET /configs</li>
          <li className="border-l-2 border-indigo-500 pl-3">POST /configs</li>
          <li className="border-l-2 border-indigo-500 pl-3">PUT /configs/:id</li>
          <li className="border-l-2 border-indigo-500 pl-3">DELETE /configs/:id</li>
        </ul>
      </Card>
    </div>
  )
}