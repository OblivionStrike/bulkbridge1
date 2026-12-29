import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { productImage } from '../data/products'
import type { Product } from '../types'

export const productTitle = (p: Product) => `${p.name}, ${p.variant}, ${p.packSize}`

export function ProductImage({ product, className = '' }: { product: Product; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span className={`flex items-center justify-center bg-canvas text-slate/50 ${className}`} role="img" aria-label={`${productTitle(product)} (photo unavailable)`}>
        <ImageOff className="size-6" />
      </span>
    )
  }
  return <img src={productImage(product.id)} alt={productTitle(product)} loading="lazy" onError={() => setFailed(true)} className={`object-contain ${className}`} />
}

/** Thumbnail with name and exact variant, used in tables and lists. */
export function ProductLine({ product }: { product: Product }) {
  return (
    <span className="flex min-w-0 items-center gap-3 text-left">
      <ProductImage product={product} className="size-10 shrink-0" />
      <span className="min-w-0 @4xl:min-w-32">
        <span className="block font-medium text-navy">{product.name}</span>
        <span className="block whitespace-normal text-xs text-slate">{product.variant} · <span className="whitespace-nowrap">{product.packSize}</span></span>
      </span>
    </span>
  )
}
