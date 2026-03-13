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
      <Card className="p-6">
        <h1 className="mb-4 text-2xl font-semibold">{isRegister ? 'Create account' : 'Login'}</h1>
        <form className="space-y-3" onSubmit={onSubmit}>
          {isRegister && (
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Name"
              required
            />
          )}
          <Input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="Email"
            required
          />
          <Input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            placeholder="Password"
            required
          />
          {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
          </Button>
        </form>
        <Button className="mt-3 w-full" variant="ghost" onClick={() => setIsRegister((prev) => !prev)}>
          {isRegister ? 'Have an account? Login' : 'Need an account? Register'}
        </Button>
      </Card>
    </div>
  )
}