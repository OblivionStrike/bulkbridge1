import type { ReactNode } from 'react'
import type { Product } from '../types'
import { ProductImage } from './ProductImage'

/** Photo and exact product identity, shared by the product and group order pages. */
export function ProductSummary({ product, badge, children }: { product: Product; badge?: ReactNode; children?: ReactNode }) {
  const facts = [['Brand', product.brand], ['Variant', product.variant], ['Pack size', product.packSize], ['Category', product.category]]
  return (
    <section className="card grid gap-6 p-5 sm:grid-cols-[220px_1fr] sm:p-6">
      <div>
        <ProductImage product={product} className="mx-auto h-52 w-full" />
        {!product.photoMatchesSize && <p className="mt-3 text-center text-xs text-slate">Photo shows the product. The pack size may look different.</p>}
      </div>
      <div>
        {badge}
        <h1 className="mt-3 text-[26px] font-bold">{product.name}</h1>
        <p className="mt-1.5 text-slate">{product.description}</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
          {facts.map(([k, v]) => <div key={k}><dt className="text-xs text-slate">{k}</dt><dd className="mt-0.5 font-medium">{v}</dd></div>)}
        </dl>
        {children}
      </div>
    </section>
  )
}
