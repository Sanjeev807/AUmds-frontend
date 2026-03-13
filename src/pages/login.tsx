import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { login, register } from '@/lib/api/auth'
import { useAuthStore } from '@/stores/auth-store'

export function LoginPage() {
  const navigate = useNavigate()
  const setSession = useAuthStore((state) => state.setSession)

  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = isRegister
        ? await register(name || 'User', email, password)
        : await login(email, password)

      setSession(data.token, data.user)
      navigate('/dashboard')
    } catch {
      setError('Authentication failed. Check backend API and credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card className="p-8">
        <h1 className="mb-6 text-3xl font-bold text-indigo-300">{isRegister ? 'Create account' : 'Welcome back'}</h1>
        <form className="space-y-4" onSubmit={onSubmit}>
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">Name</label>
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="John Doe"
                required
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Email</label>
            <Input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Password</label>
            <Input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="••••••••"
              required
            />
          </div>
          {error ? <p className="text-sm text-red-400 bg-red-900/20 rounded px-3 py-2">{error}</p> : null}
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : isRegister ? 'Register' : 'Sign in'}
          </Button>
        </form>
        <Button className="mt-4 w-full" variant="outline" onClick={() => setIsRegister((prev) => !prev)}>
          {isRegister ? 'Have an account? Sign in' : 'Need an account? Register'}
        </Button>
      </Card>
    </div>
  )
}