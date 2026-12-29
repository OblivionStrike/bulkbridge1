import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { SectionLink } from './Navbar'

export function Footer() {
  const link = 'rounded text-white/75 transition-colors hover:text-white'
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <Logo tone="light" tagline />
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3">
            <SectionLink section="about" className={link}>About</SectionLink>
            <SectionLink section="how-it-works" className={link}>How It Works</SectionLink>
            <SectionLink section="products" className={link}>Products</SectionLink>
            <Link to="/contact" className={link}>Contact</Link>
            <Link to="/privacy" className={link}>Privacy Policy</Link>
            <Link to="/terms" className={link}>Terms and Conditions</Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/65">
          BulkBridge is a demonstration prototype. Prices, stores and orders are sample data. Brand names belong to their owners, who are not affiliated with BulkBridge.
          Product photos are adapted from <a className="underline hover:text-white" href="https://world.openfoodfacts.org" target="_blank" rel="noreferrer">Open Food Facts</a> contributors, <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>.
        </p>
      </div>
    </footer>
  )
}
