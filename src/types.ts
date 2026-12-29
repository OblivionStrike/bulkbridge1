export type Category =
  | 'Biscuits' | 'Instant Noodles' | 'Cooking Oil' | 'Salt' | 'Wheat Flour'
  | 'Personal Care' | 'Tea' | 'Detergent' | 'Dairy' | 'Coffee'

/** One exact variant in one exact pack size. A different size is a different Product. */
export interface Product {
  id: string
  brand: string
  name: string
  variant: string
  packSize: string
  category: Category
  description: string
  /** Sample price a shop would usually pay per pack; null when there is nothing comparable. */
  regularPrice: number | null
  /** Demo ranking used by "sort by popularity" (higher is more popular). */
  popularity: number
  /** False when the photo shows the right product but its pack size is not confirmed. */
  photoMatchesSize: boolean
  coldChain?: string
}

export interface PriceSlab {
  minQty: number
  price: number
}

export interface GroupOrder {
  id: string
  /** Exactly one product, so variants and pack sizes can never be mixed. */
  productId: string
  targetQty: number
  /** Quantity and shop count from other (sample) stores, excluding the signed-in shop. */
  othersQty: number
  otherStores: number
  slabs: PriceSlab[]
  minQty: number
  step: number
  deliveryFee: number
  closesInDays: number
}

export type OrderStatus = 'open' | 'filled' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  productId: string
  groupId: string | null
  qty: number
  /** Null while the group is open: the price still follows the group's slabs. */
  unitPrice: number | null
  /** What the shop paid per pack before; null means no savings can be calculated. */
  previousPrice: number | null
  deliveryFee: number
  status: OrderStatus
  createdAt: string
  expectedAt: string
  supplier: string | null
  cancelReason?: string
}

export type OrderingMethod = 'Online' | 'WhatsApp' | 'Phone call'

export interface StoreProfile {
  storeName: string
  ownerName: string
  mobile: string
  email: string
  address: string
  locality: string
  pinCode: string
  orderingMethod: OrderingMethod
  notifications: { groupUpdates: boolean; deliveryAlerts: boolean; newGroups: boolean }
}
