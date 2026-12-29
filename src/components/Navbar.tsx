import { Menu, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ButtonLink } from './Button'
import { Logo } from './Logo'

const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView()

/** Scrolls to a landing-page section, going to the landing page first if needed. */
export function SectionLink({ section, className, onClick, children }: { section: string; className?: string; onClick?: () => void; children: ReactNode }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <a
      href={`/#${section}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
        if (pathname === '/') scrollToSection(section)
        else navigate('/', { state: { section } })
      }}
    >
      {children}
    </a>
  )
}

const links = [['how-it-works', 'How It Works'], ['products', 'Products'], ['benefits', 'Benefits'], ['about', 'About Us']]

export function Navbar() {
  const { signedIn } = useAuth()
  const [open, setOpen] = useState(false)
  const actions = signedIn
    ? <ButtonLink to="/dashboard">Go to Dashboard</ButtonLink>
    : <><ButtonLink to="/login" variant="ghost">Log In</ButtonLink><ButtonLink to="/signup">Get Started</ButtonLink></>

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
        <Link to="/" onClick={() => window.scrollTo(0, 0)} aria-label="BulkBridge home" className="rounded"><Logo /></Link>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {links.map(([id, label]) => <SectionLink key={id} section={id} className="rounded text-sm font-medium text-ink transition-colors hover:text-teal">{label}</SectionLink>)}
        </nav>
        <div className="hidden gap-2 md:flex">{actions}</div>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="-mr-2 flex size-11 items-center justify-center rounded-control text-navy md:hidden">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="absolute inset-x-0 border-b border-line bg-white px-5 pb-5 shadow-raised md:hidden">
          {links.map(([id, label]) => <SectionLink key={id} section={id} onClick={() => setOpen(false)} className="flex h-12 items-center border-b border-line text-[15px] font-medium">{label}</SectionLink>)}
          <div className="mt-4 grid gap-2">{actions}</div>
        </nav>
      )}
    </header>
  )
}
