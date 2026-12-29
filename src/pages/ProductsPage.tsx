import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'
import { ProductCard } from '../components/ProductCard'
import { useOrders } from '../context/OrdersContext'
import { findGroupForProduct } from '../data/groupOrders'
import { brands, categories, products } from '../data/products'
import { viewGroup } from '../lib/purchasing'

const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '')

export function ProductsPage() {
  const { orders } = useOrders()
  // Filters live in the URL so a search from the top bar, back and refresh all work.
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const brand = params.get('brand') ?? ''
  const sort = params.get('sort') ?? 'popular'
  const openOnly = params.get('open') === '1'

  const set = (key: string, value: string) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })

  const view = (id: string) => {
    const group = findGroupForProduct(id)
    return group && viewGroup(group, orders)
  }
  const price = (id: string, regular: number | null) => view(id)?.price ?? regular ?? Infinity
  const terms = q.split(/\s+/).map(normalise).filter(Boolean)

  const results = products
    .filter((p) => {
      const text = normalise([p.brand, p.name, p.variant, p.packSize, p.category].join(' '))
      const v = view(p.id)
      return terms.every((t) => text.includes(t)) && (!category || p.category === category) && (!brand || p.brand === brand) && (!openOnly || (v && !v.filled))
    })
    .sort((a, b) => {
      if (sort === 'popular') return b.popularity - a.popularity
      const diff = price(a.id, a.regularPrice) - price(b.id, b.regularPrice)
      return sort === 'price-asc' ? diff : -diff
    })

  const filtered = q || category || brand || openOnly
  const chip = (on: boolean) => `h-10 shrink-0 rounded-control border px-3.5 text-[13px] font-medium transition-colors ${on ? 'border-teal bg-teal-soft text-navy' : 'border-line bg-white text-ink hover:border-slate/50'}`

  return (
    <>
      <PageHeader title="Browse Products">Find everyday products and join group purchases to access better wholesale prices.</PageHeader>

      <section className="card mb-5 grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-[1fr_180px_210px_auto]" aria-label="Filters">
        <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Filter by name, variant or pack size" aria-label="Filter products" className="field" />
        <select value={brand} onChange={(e) => set('brand', e.target.value)} aria-label="Brand" className="field">
          <option value="">All brands</option>
          {brands.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort by" className="field">
          <option value="popular">Most popular</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
        <label className="flex h-11 cursor-pointer items-center gap-2.5 whitespace-nowrap px-1 font-medium">
          <input type="checkbox" checked={openOnly} onChange={(e) => set('open', e.target.checked ? '1' : '')} className="size-4 accent-teal" />Open groups only
        </label>
      </section>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible" role="group" aria-label="Category">
        <button className={chip(!category)} aria-pressed={!category} onClick={() => set('category', '')}>All</button>
        {categories.map((c) => <button key={c} className={chip(category === c)} aria-pressed={category === c} onClick={() => set('category', category === c ? '' : c)}>{c}</button>)}
      </div>

      <div className="mb-4 flex min-h-9 items-center justify-between text-[13px] text-slate">
        <p role="status">{results.length} {results.length === 1 ? 'product' : 'products'}. Each pack size is listed and grouped separately.</p>
        {filtered && <Button variant="ghost" size="sm" onClick={() => setParams({}, { replace: true })}>Clear filters</Button>}
      </div>
      {results.length
        ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        : <EmptyState title="No products match">Try a different spelling, or clear the filters to see the full catalogue.</EmptyState>}
    </>
  )
}
