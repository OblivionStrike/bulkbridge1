import { Boxes, Check, Factory, MousePointerClick, PackageCheck, ReceiptIndianRupee, Store, TrendingDown, Users } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ButtonLink } from '../components/Button'
import { Footer } from '../components/Footer'
import { Navbar, SectionLink } from '../components/Navbar'
import { ProductImage } from '../components/ProductImage'
import { getProduct } from '../data/products'

const steps = [
  { icon: Users, title: 'Join a Group Order', text: 'Find nearby stores purchasing the same products and join their collective order.' },
  { icon: TrendingDown, title: 'Unlock Better Prices', text: 'Combined purchasing volume helps negotiate potentially better wholesale rates.' },
  { icon: PackageCheck, title: 'Receive Your Stock', text: 'Pay for your share and receive only the quantity your store ordered.' },
]

const benefits = [
  { icon: TrendingDown, title: 'Better Wholesale Prices', text: 'Access potential savings through combined purchasing.' },
  { icon: Boxes, title: 'No Excess Inventory', text: 'Purchase only the quantity your store requires.' },
  { icon: ReceiptIndianRupee, title: 'Transparent Pricing', text: 'See product prices, group quantities and potential savings before ordering.' },
  { icon: MousePointerClick, title: 'Convenient Ordering', text: 'Manage purchases through a simple online platform.' },
]

const preview = ['parle-g-100g', 'maggi-70g', 'fortune-sunflower-1l', 'tata-salt-1kg', 'aashirvaad-5kg', 'colgate-strong-200g', 'tata-tea-500g', 'surf-excel-1kg']

const shares = [
  { store: 'Store A', qty: 20, colour: 'bg-navy' },
  { store: 'Store B', qty: 30, colour: 'bg-slate' },
  { store: 'Store C', qty: 50, colour: 'bg-teal' },
]

/** Three shops feed one order, which earns one better price. */
function CollectiveOrder() {
  return (
    <figure className="mx-auto w-full max-w-[500px]" aria-label="Example: Store A orders 20 packs, Store B 30 and Store C 50. Together they place one order of 100 packs, and the supplier can offer a lower price per pack.">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {shares.map((s) => (
          <div key={s.store} className="card px-2 py-4 text-center sm:py-5">
            <Store className="mx-auto size-5 text-navy" aria-hidden />
            <p className="mt-2.5 text-xs font-medium text-slate">{s.store}</p>
            <p className="mt-0.5 text-lg font-bold text-navy sm:text-xl">{s.qty} <span className="text-xs font-medium text-slate">packs</span></p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 500 56" preserveAspectRatio="none" className="block h-12 w-full" aria-hidden>
        <path d="M80 0v18q0 10 10 10h320q10 0 10-10V0M250 0v56" fill="none" stroke="#168C83" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="rounded-card bg-navy p-5 text-white shadow-raised sm:p-6">
        <div className="flex items-center gap-4">
          <ProductImage product={getProduct('parle-g-100g')} className="h-14 w-24 shrink-0 rounded-md bg-white p-1.5" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white/70">Combined order</p>
            <p className="mt-0.5 text-2xl font-bold leading-tight sm:text-[28px]">100 packs</p>
          </div>
          <p className="hidden text-right text-xs text-white/70 sm:block">Parle-G<br />100 g only</p>
        </div>
        <div className="mt-5 flex gap-0.5 overflow-hidden rounded-full bg-navy" aria-hidden>
          {shares.map((s) => <span key={s.store} className={`h-2.5 ${s.store === 'Store A' ? 'bg-white' : s.colour}`} style={{ width: `${s.qty}%` }} />)}
        </div>
        <div className="mt-2 flex text-xs text-white/70" aria-hidden>
          {shares.map((s) => <span key={s.store} style={{ width: `${s.qty}%` }}>{s.store.slice(-1)} · {s.qty}</span>)}
        </div>
      </div>
      <div className="mx-auto h-9 w-0.5 bg-teal" aria-hidden />
      <div className="card flex items-center gap-4 p-5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-teal-soft text-teal"><Factory className="size-5" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-navy">Supplier can offer a volume price</p>
          <p className="text-xs text-slate">Illustrative price per pack</p>
        </div>
        <p className="text-right"><span className="block text-xs text-slate line-through">₹9.00</span><span className="text-xl font-bold text-teal">₹8.40</span></p>
      </div>
    </figure>
  )
}

export function LandingPage() {
  const { state } = useLocation()
  useEffect(() => {
    const section = (state as { section?: string } | null)?.section
    if (section) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView())
  }, [state])

  const wrap = 'mx-auto max-w-[1200px] px-5 lg:px-8'
  const heading = 'text-[26px] font-bold sm:text-[32px]'

  return (
    <div className="bg-white">
      <Navbar />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className={`${wrap} grid items-center gap-12 py-12 lg:grid-cols-[1fr_500px] lg:gap-16 lg:py-20`}>
            <div>
              <p className="text-xs font-semibold tracking-[0.06em] text-teal">SMARTER WHOLESALE PURCHASING FOR KIRANA STORES</p>
              <h1 className="mt-5 text-[40px] font-bold leading-[1.08] sm:text-[48px]">Buy Together.<br /><span className="text-teal">Save More.</span></h1>
              <p className="mt-5 max-w-[500px] text-base leading-relaxed text-slate">
                Join nearby grocery stores, combine your orders and unlock better wholesale prices. Get the quantities you need without having to purchase in bulk alone.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/signup" className="px-7!">Get Started</ButtonLink>
                <SectionLink section="how-it-works" className="inline-flex h-11 items-center rounded-control border border-line bg-white px-6 font-semibold text-navy transition-colors hover:border-slate/50">See How It Works</SectionLink>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] font-medium">
                {['Built for independent stores', 'Transparent pricing', 'Flexible order quantities'].map((t) => (
                  <li key={t} className="flex items-center gap-1.5"><Check className="size-4 text-teal" aria-hidden />{t}</li>
                ))}
              </ul>
            </div>
            <CollectiveOrder />
          </div>
        </section>

        <section id="how-it-works" className={`${wrap} py-16 lg:py-20`}>
          <h2 className={heading}>Wholesale purchasing, made simpler.</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
                <Icon className="size-6 text-teal" aria-hidden />
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] text-slate">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="benefits" className="bg-navy">
          <div className={`${wrap} grid gap-10 py-16 lg:grid-cols-[380px_1fr] lg:gap-20 lg:py-20`}>
            <h2 className="text-[26px] font-bold text-white! sm:text-[32px]">Designed around the needs of independent stores.</h2>
            <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {benefits.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon className="size-6 text-teal-soft" aria-hidden />
                  <h3 className="mt-4 text-lg font-semibold text-white!">{title}</h3>
                  <p className="mt-1.5 text-[15px] text-white/75">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="products" className={`${wrap} py-16 lg:py-20`}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className={`${heading} max-w-xl`}>Everyday essentials. Better purchasing opportunities.</h2>
            <ButtonLink to="/products" variant="secondary">Explore Products</ButtonLink>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {preview.map(getProduct).map((p) => (
              <li key={p.id} className="card p-4 sm:p-5">
                <ProductImage product={p} className="mx-auto h-32 w-full sm:h-40" />
                <h3 className="mt-5 text-[15px] font-semibold leading-snug">{p.name}</h3>
                <p className="mt-0.5 text-xs font-medium text-slate">{p.variant} · {p.packSize}</p>
                <p className="mt-2 text-[13px] text-slate max-sm:hidden">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="border-t border-line bg-canvas">
          <div className={`${wrap} grid gap-6 py-16 lg:grid-cols-[380px_1fr] lg:gap-20`}>
            <h2 className={heading}>Small shops deserve bulk-buying power.</h2>
            <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed">
              <p>A single kirana store rarely orders enough of one product to reach the best wholesale rate. Several stores on the same street often do, without knowing it.</p>
              <p>BulkBridge joins those orders. Every group is for one exact product and pack size, every shop pays only for its own share, and every price is marked as an estimate until a supplier confirms it.</p>
            </div>
          </div>
        </section>

        <section className="bg-teal-soft">
          <div className={`${wrap} flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center`}>
            <div>
              <h2 className={heading}>Your next wholesale order could cost less.</h2>
              <p className="mt-2 text-base text-ink">Start purchasing together with independent stores around you.</p>
            </div>
            <ButtonLink to="/signup" className="px-7!">Join BulkBridge</ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
