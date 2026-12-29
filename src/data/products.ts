import type { Category, Product } from '../types'

// All prices are illustrative sample values, not supplier quotations or MRPs.
export const products: Product[] = [
  { id: 'parle-g-100g', brand: 'Parle', name: 'Parle-G Biscuits', variant: 'Original Gluco', packSize: '100 g', category: 'Biscuits', description: 'Everyday glucose biscuits with steady counter demand.', regularPrice: 9, popularity: 100, photoMatchesSize: true },
  { id: 'parle-g-200g', brand: 'Parle', name: 'Parle-G Biscuits', variant: 'Original Gluco', packSize: '200 g', category: 'Biscuits', description: 'The larger household pack of the original glucose biscuit.', regularPrice: 19, popularity: 82, photoMatchesSize: false },
  { id: 'maggi-70g', brand: 'Maggi', name: 'Maggi 2-Minute Noodles', variant: 'Masala', packSize: '70 g', category: 'Instant Noodles', description: 'Single-serve masala noodles, quick to move off the shelf.', regularPrice: 13, popularity: 98, photoMatchesSize: true },
  { id: 'maggi-280g', brand: 'Maggi', name: 'Maggi 2-Minute Noodles', variant: 'Masala', packSize: '280 g (4-pack)', category: 'Instant Noodles', description: 'Four-cake family pack of masala noodles.', regularPrice: 52, popularity: 74, photoMatchesSize: false },
  { id: 'fortune-sunflower-1l', brand: 'Fortune', name: 'Fortune Sunlite Oil', variant: 'Refined Sunflower', packSize: '1 L pouch', category: 'Cooking Oil', description: 'Light refined sunflower oil for daily cooking.', regularPrice: 148, popularity: 90, photoMatchesSize: false },
  { id: 'fortune-mustard-1l', brand: 'Fortune', name: 'Fortune Kachi Ghani Oil', variant: 'Pure Mustard', packSize: '1 L pouch', category: 'Cooking Oil', description: 'Cold-pressed mustard oil with a strong aroma.', regularPrice: 172, popularity: 71, photoMatchesSize: true },
  { id: 'tata-salt-1kg', brand: 'Tata', name: 'Tata Salt', variant: 'Vacuum Evaporated Iodised', packSize: '1 kg', category: 'Salt', description: 'Iodised table salt, a staple in every basket.', regularPrice: 26.5, popularity: 96, photoMatchesSize: true },
  { id: 'aashirvaad-5kg', brand: 'Aashirvaad', name: 'Aashirvaad Atta', variant: 'Shudh Chakki', packSize: '5 kg', category: 'Wheat Flour', description: 'Whole wheat chakki atta in the most popular household size.', regularPrice: 248, popularity: 93, photoMatchesSize: true },
  { id: 'aashirvaad-10kg', brand: 'Aashirvaad', name: 'Aashirvaad Atta', variant: 'Shudh Chakki', packSize: '10 kg', category: 'Wheat Flour', description: 'Whole wheat chakki atta for larger families.', regularPrice: 478, popularity: 68, photoMatchesSize: false },
  { id: 'colgate-strong-200g', brand: 'Colgate', name: 'Colgate Toothpaste', variant: 'Strong Teeth', packSize: '200 g', category: 'Personal Care', description: 'Anticavity toothpaste in the family size.', regularPrice: 118, popularity: 85, photoMatchesSize: true },
  { id: 'colgate-salt-100g', brand: 'Colgate', name: 'Colgate Toothpaste', variant: 'Active Salt', packSize: '100 g', category: 'Personal Care', description: 'Salt-based toothpaste in the mid-size carton.', regularPrice: 62, popularity: 64, photoMatchesSize: true },
  { id: 'closeup-150g', brand: 'Close-Up', name: 'Close-Up Toothpaste', variant: 'Cool Breeze', packSize: '150 g', category: 'Personal Care', description: 'Fresh gel toothpaste popular with younger shoppers.', regularPrice: 92, popularity: 61, photoMatchesSize: true },
  { id: 'tata-tea-500g', brand: 'Tata', name: 'Tata Tea Premium', variant: 'Desh Ki Chai', packSize: '500 g', category: 'Tea', description: 'Assam leaf blend for a strong daily chai.', regularPrice: 255, popularity: 88, photoMatchesSize: false },
  { id: 'red-label-500g', brand: 'Brooke Bond', name: 'Red Label Tea', variant: 'Classic', packSize: '500 g', category: 'Tea', description: 'Well-known black tea with a balanced taste.', regularPrice: 268, popularity: 80, photoMatchesSize: false },
  { id: 'surf-excel-1kg', brand: 'Surf Excel', name: 'Surf Excel Matic Powder', variant: 'Front Load', packSize: '1 kg', category: 'Detergent', description: 'Detergent powder for front-load washing machines.', regularPrice: 232, popularity: 79, photoMatchesSize: true },
  { id: 'tide-1kg', brand: 'Tide', name: 'Tide Double Power Powder', variant: 'Jasmine & Rose', packSize: '1 kg', category: 'Detergent', description: 'Everyday detergent powder for bucket and machine wash.', regularPrice: 128, popularity: 77, photoMatchesSize: false },
  { id: 'amul-butter-100g', brand: 'Amul', name: 'Amul Butter', variant: 'Pasteurised, Salted', packSize: '100 g', category: 'Dairy', description: 'Salted table butter. Needs refrigerated handling.', regularPrice: 58, popularity: 87, photoMatchesSize: true, coldChain: 'Keep refrigerated. Delivered in insulated boxes, separately from dry goods, so someone must be at the shop to receive it.' },
  { id: 'nescafe-50g', brand: 'Nescafé', name: 'Nescafé Classic Coffee', variant: 'Instant', packSize: '50 g pouch', category: 'Coffee', description: 'Pure soluble coffee in a refill pouch.', regularPrice: null, popularity: 72, photoMatchesSize: false },
]

export const categories: Category[] = [
  'Biscuits', 'Instant Noodles', 'Cooking Oil', 'Salt', 'Wheat Flour',
  'Personal Care', 'Tea', 'Detergent', 'Dairy', 'Coffee',
]

export const brands = [...new Set(products.map((p) => p.brand))].sort()

const byId = new Map(products.map((p) => [p.id, p]))

export const findProduct = (id: string | undefined) => (id ? byId.get(id) : undefined)

export function getProduct(id: string): Product {
  const product = byId.get(id)
  if (!product) throw new Error(`Unknown product: ${id}`)
  return product
}

export const productImage = (id: string) => `${import.meta.env.BASE_URL}products/${id}.webp`
