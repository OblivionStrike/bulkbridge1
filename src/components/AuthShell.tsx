import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'

export function AuthShell({ title, subtitle, wide, children }: { title: string; subtitle: string; wide?: boolean; children: ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className={`card page-enter w-full p-6 sm:p-9 ${wide ? 'max-w-[680px]' : 'max-w-[420px]'}`}>
        <Link to="/" aria-label="BulkBridge home" className="inline-block rounded"><Logo tagline /></Link>
        <h1 className="mt-7 text-2xl font-bold">{title}</h1>
        <p className="mt-1.5 text-slate">{subtitle}</p>
        {children}
      </div>
    </main>
  )
}
