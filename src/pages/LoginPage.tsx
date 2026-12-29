import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { Button } from '../components/Button'
import { Field } from '../components/Field'
import { Notice } from '../components/Notice'
import { PasswordField } from '../components/PasswordField'
import { DEMO_PROFILE, useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { signedIn, signIn } = useAuth()
  const { state } = useLocation()
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({})

  if (signedIn) return <Navigate to={(state as { from?: string } | null)?.from ?? '/dashboard'} replace />

  return (
    <AuthShell title="Welcome back" subtitle="Log in to manage your store's purchasing.">
      <form noValidate className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const identifier = String(data.get('identifier')).trim()
          const next: typeof errors = {}
          if (!identifier) next.identifier = 'Enter your email or mobile number'
          if (!data.get('password')) next.password = 'Enter your password'
          if (!next.identifier && !next.password && !signIn(identifier)) next.identifier = 'No demo store on this device uses this email or number. Create an account or use the demo account.'
          setErrors(next)
        }}>
        <Field label="Email or mobile number" name="identifier" autoComplete="username" error={errors.identifier} />
        <PasswordField error={errors.password} autoComplete="current-password" />
        <Button type="submit" className="w-full">Log In</Button>
      </form>
      <Button variant="secondary" className="mt-3 w-full" onClick={() => signIn(DEMO_PROFILE.email)}>Use Demo Account</Button>
      <Notice className="mt-5">This login is simulated. Passwords are not checked, stored or sent anywhere, so please don't use a real one.</Notice>
      <p className="mt-5 text-center text-slate">New to BulkBridge? <Link to="/signup" state={state} className="rounded font-semibold text-teal hover:underline">Create account</Link></p>
    </AuthShell>
  )
}
