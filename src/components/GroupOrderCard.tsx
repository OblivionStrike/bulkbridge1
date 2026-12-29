import { CalendarDays, Snowflake, Store } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProduct } from '../data/products'
import { formatDate, number, unitPrice } from '../lib/format'
import type { GroupView } from '../lib/purchasing'
import { Badge } from './Badge'
import { Button, ButtonLink } from './Button'
import { ProductImage } from './ProductImage'
import { ProgressBar } from './ProgressBar'

export function GroupOrderCard({ view, onJoin }: { view: GroupView; onJoin: (view: GroupView) => void }) {
  const { group, myOrder, filled } = view
  const product = getProduct(group.productId)
  const saving = product.regularPrice !== null ? product.regularPrice - view.price : null
  const url = `/group-buying/${group.id}`

  return (
    <article className="card flex flex-col p-5 transition-shadow hover:shadow-raised">
      <div className="flex gap-4">
        <ProductImage product={product} className="size-20 shrink-0" />
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold leading-snug"><Link to={url} className="hover:text-teal">{product.name}</Link></h3>
          <p className="mt-1 text-[13px] text-slate">{product.variant}</p>
          <p className="text-[13px] font-medium">{product.packSize}</p>
          {(filled || myOrder || product.coldChain) && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {filled ? <Badge tone="amber">Group filled</Badge> : myOrder && <Badge tone="navy">You ordered {number(myOrder.qty)}</Badge>}
              {product.coldChain && <span className="inline-flex items-center gap-1 text-xs text-slate"><Snowflake className="size-3.5" aria-hidden /> Chilled</span>}
            </div>
          )}
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex justify-between text-[13px]">
          <span><b className="font-semibold text-navy">{number(view.combined)}</b> <span className="text-slate">of {number(group.targetQty)} packs</span></span>
          <span className="font-medium">{view.pct}%</span>
        </div>
        <ProgressBar pct={view.pct} label={`${product.name} group progress`} />
      </div>

      <div className="mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-slate">
        <span className="inline-flex items-center gap-1.5"><Store className="size-3.5" aria-hidden />{view.stores} stores</span>
        <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden />{filled ? 'Closed' : `Closes ${formatDate(view.closesAt)}`}</span>
      </div>

      <div className="mb-5 mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
        <div>
          <p className="text-xs text-slate">Estimated price per pack</p>
          <p className="mt-0.5 text-xl font-bold text-navy">{unitPrice(view.price)}</p>
        </div>
        <p className="text-right text-xs text-slate">
          {saving !== null && saving > 0
            ? <><span className="block text-[13px] font-semibold text-success">{unitPrice(saving)} less</span>than sample regular price</>
            : 'No comparison price'}
        </p>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-2.5">
        <ButtonLink to={url} variant="secondary" className="px-3!">Details</ButtonLink>
        {filled
          ? <Button disabled className="px-3!">Filled</Button>
          : <Button onClick={() => onJoin(view)} className="px-3!">{myOrder ? 'Edit Quantity' : 'Join Group'}</Button>}
      </div>
    </article>
  )
}
