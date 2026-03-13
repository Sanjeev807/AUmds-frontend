import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth-store'

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm ${isActive ? 'text-indigo-300' : 'text-slate-300 hover:text-white'}`
      }
    >
      {label}
    </NavLink>
  )
}

export function AppShell() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-3 md:px-6">
      <header className="mb-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
        <Link to="/" className="text-lg font-semibold text-white">
          3D Configurator
        </Link>
        <nav className="flex items-center gap-4">
          <NavItem to="/" label="Home" />
          <NavItem to="/configurator" label="Configurator" />
          <NavItem to="/dashboard" label="Dashboard" />
          {user ? (
            <Button size="sm" variant="outline" onClick={onLogout}>
              Logout
            </Button>
          ) : (
            <Button size="sm" asChild>
              <Link to="/login">Login</Link>
            </Button>
          )}
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}