import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { Button } from '../components/Button'
import { Notice } from '../components/Notice'
import { PasswordField } from '../components/PasswordField'
import { ProfileFields, readProfile, validateProfile, type ProfileErrors } from '../components/ProfileFields'
import { DEMO_PROFILE, useAuth } from '../context/AuthContext'

export function SignUpPage() {
  const { signedIn, signUp } = useAuth()
  const { state } = useLocation()
  const [errors, setErrors] = useState<ProfileErrors>({})

  if (signedIn) return <Navigate to={(state as { from?: string } | null)?.from ?? '/dashboard'} replace />

  return (
    <AuthShell wide title="Create your store account" subtitle="Tell us about your store so groups near you can be matched.">
      <form noValidate className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          const form = e.currentTarget
          const data = new FormData(form)
          const details = readProfile(data)
          const found = validateProfile(details)
          if (String(data.get('password')).length < 6) found.password = 'Use at least 6 characters'
          setErrors(found)
          const first = Object.keys(found)[0]
          if (first) (form.elements.namedItem(first) as HTMLInputElement | null)?.focus()
          else signUp({ ...details, notifications: DEMO_PROFILE.notifications })
        }}>
        <ProfileFields errors={errors} />
        <PasswordField error={errors.password} autoComplete="new-password" />
        <Notice>This is a demo. Your store details are saved only in this browser, no real account is created, and the password is not stored.</Notice>
        <Button type="submit" className="w-full">Create Demo Account</Button>
      </form>
      <p className="mt-5 text-center text-slate">Already have an account? <Link to="/login" state={state} className="rounded font-semibold text-teal hover:underline">Log in</Link></p>
    </AuthShell>
  )
}
