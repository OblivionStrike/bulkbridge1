import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Field } from './Field'

export function PasswordField({ error, autoComplete }: { error?: string; autoComplete: string }) {
  const [show, setShow] = useState(false)
  const Icon = show ? EyeOff : Eye
  return (
    <Field label="Password" name="password" type={show ? 'text' : 'password'} autoComplete={autoComplete} error={error}
      trailing={<button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-0 top-0 flex size-11 items-center justify-center rounded text-slate"><Icon className="size-4" /></button>} />
  )
}
