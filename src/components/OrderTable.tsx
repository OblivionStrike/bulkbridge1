import { useOrders } from '../context/OrdersContext'
import { getProduct } from '../data/products'
import { formatDate, number, rupees, unitPrice } from '../lib/format'
import { isPriceFinal, orderTotal, orderUnitPrice } from '../lib/purchasing'
import type { Order } from '../types'
import { StatusBadge } from './Badge'
import { ButtonLink } from './Button'
import { DataTable, type Column } from './DataTable'
import { ProductLine } from './ProductImage'

export function OrderTable({ rows }: { rows: Order[] }) {
  const { orders } = useOrders()
  const estimate = (o: Order) => !isPriceFinal(o) && <span className="block text-xs text-slate">estimate</span>
  const columns: Column<Order>[] = [
    { label: 'Product', wide: true, render: (o) => <ProductLine product={getProduct(o.productId)} /> },
    { label: 'Order ID', render: (o) => <span className="font-medium">{o.id}</span> },
    { label: 'Quantity', right: true, render: (o) => `${number(o.qty)} packs` },
    { label: 'Price per unit', right: true, render: (o) => <>{unitPrice(orderUnitPrice(o, orders))}{estimate(o)}</> },
    { label: 'Total', right: true, render: (o) => <><span className="font-semibold text-navy">{rupees(orderTotal(o, orders))}</span>{estimate(o)}</> },
    { label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
    { label: 'Delivery', render: (o) => o.status === 'cancelled' ? 'Not applicable' : <>{formatDate(o.expectedAt)}{o.status !== 'delivered' && <span className="block text-xs text-slate">expected</span>}</> },
    { label: 'Supplier', render: (o) => o.supplier ? <span className="block whitespace-normal @4xl:w-20 @5xl:w-32">{o.supplier}</span> : <span className="text-slate">Not assigned</span> },
    { label: 'Details', wide: true, right: true, render: (o) => <ButtonLink to={`/orders/${o.id}`} variant="secondary" size="sm" aria-label={`View order ${o.id}`}>View</ButtonLink> },
  ]
  return <DataTable caption="Orders" columns={columns} rows={rows} rowKey={(o) => o.id} />
}
