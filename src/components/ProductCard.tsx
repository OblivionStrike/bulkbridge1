import { Snowflake } from 'lucide-react'
import { useOrders } from '../context/OrdersContext'
import { findGroupForProduct } from '../data/groupOrders'
import { unitPrice } from '../lib/format'
import { viewGroup } from '../lib/purchasing'
import type { Product } from '../types'
import { Badge } from './Badge'
import { ButtonLink } from './Button'
import { ProductImage } from './ProductImage'

export function ProductCard({ product }: { product: Product }) {
  const { orders } = useOrders()
  const group = findGroupForProduct(product.id)
  const view = group && viewGroup(group, orders)
  const status = !view ? <Badge tone="grey">No open group</Badge>
    : view.filled ? <Badge tone="amber">Group filled</Badge>
    : view.myOrder ? <Badge tone="navy">You joined</Badge>
    : <Badge tone="teal">Group open</Badge>

  return (
    <article className="card flex flex-col p-4 transition-shadow hover:shadow-raised">
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
        {status}
        {product.coldChain && <span className="inline-flex items-center gap-1 text-xs text-slate"><Snowflake className="size-3.5" aria-hidden /> Chilled</span>}
      </div>
      <ProductImage product={product} className="mx-auto my-4 h-36 w-full" />
      <p className="text-xs font-medium text-slate">{product.brand}</p>
      <h3 className="mt-1 text-[15px] font-semibold leading-snug">{product.name}</h3>
      <p className="mt-1 text-[13px] text-slate">{product.variant} · <span className="font-medium text-ink">{product.packSize}</span></p>

      <dl className="mb-4 mt-4 space-y-1.5 border-t border-line pt-3 text-[13px]">
        <div className="flex items-baseline justify-between">
          <dt className="text-slate">Group price (est.)</dt>
          <dd className="text-base font-bold text-navy">{view ? unitPrice(view.price) : <span className="text-[13px] font-normal text-slate">None yet</span>}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate">Regular price (est.)</dt>
          <dd>{product.regularPrice !== null ? unitPrice(product.regularPrice) : 'Not available'}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate">Stores joined</dt>
          <dd>{view ? `${view.stores} (${view.pct}% filled)` : 'None'}</dd>
        </div>
      </dl>
      {view
        ? <ButtonLink to={`/group-buying/${view.group.id}`} className="mt-auto w-full">View Group Order</ButtonLink>
        : <ButtonLink to={`/products/${product.id}`} variant="secondary" className="mt-auto w-full">View Product</ButtonLink>}
    </article>
  )
}
