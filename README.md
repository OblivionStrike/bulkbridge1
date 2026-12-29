# BulkBridge

**Together We Buy Better.** A working prototype of a collective purchasing platform for independent grocery stores and kirana shops in India. Nearby shops combine their orders for the same product and pack size to reach better wholesale prices, and each shop buys only the quantity it needs.

## Run it

```bash
npm install
npm run dev
```

Choose **Log In → Use Demo Account**. `npm run build` type-checks and creates a production build in `dist/`. The app uses real URLs, so a static host must serve `index.html` for unknown paths.

## Five-minute demo

1. Open **Group Buying**, pick Parle-G 200 g and join. The total and the price slab respond to the quantity.
2. Confirm. The group's combined quantity, progress and store count update, and the order appears in **My Orders**.
3. Open the order and use the **Simulate** button to move it through to Delivered.
4. **My Savings** and the dashboard now include that order.
5. **Profile & Settings → Reset Demo Orders** restores the starting data.

## What is simulated

There is no backend. Accounts, orders and preferences live in the browser's local storage. Passwords are neither checked nor stored. No payment is taken, no supplier is contacted, and every price, store and order is sample data.

## Where things are

| Path | Contents |
|---|---|
| `src/data/` | Products, group orders and sample order history |
| `src/lib/purchasing.ts` | Business rules: price slabs, group progress, totals, savings |
| `src/context/` | Simulated sign-in, orders and joining groups |
| `src/components/`, `src/pages/` | Interface |
| `src/index.css` | Colours, type and shared styles |

Rules built into the code:

- A group order refers to exactly one product record, and each pack size is its own record, so sizes cannot be mixed.
- A price stays marked as an estimate until the order reaches Supplier Confirmed.
- Savings are `(previous price − group price) × quantity`, counted only for delivered orders where both prices are known.
- Chilled products carry their own handling note, and joining requires confirming the shop has a refrigerator.

## Image credits

Product photos in `public/products/` are cropped and colour-adjusted from photos by [Open Food Facts](https://world.openfoodfacts.org) contributors, licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Look up a source by barcode at `https://world.openfoodfacts.org/product/<barcode>`.

| File | Barcode | File | Barcode |
|---|---|---|---|
| parle-g-100g | 8901719128462 | colgate-strong-200g | 8901314765314 |
| parle-g-200g | 8901719125478 | colgate-salt-100g | 8901314009586 |
| maggi-70g | 8901058000290 | closeup-150g | 8901030781643 |
| maggi-280g | 8901058017670 | tata-tea-500g | 8901052005208 |
| fortune-sunflower-1l | 8906007280272 | red-label-500g | 8901030540882 |
| fortune-mustard-1l | 8906007280952 | surf-excel-1kg | 8901030313233 |
| tata-salt-1kg | 8904043901015 | tide-1kg | 4987176311764 |
| aashirvaad-5kg | 8901725121129 | amul-butter-100g | 8901262010016 |
| aashirvaad-10kg | 8901725121143 | nescafe-50g | 8901058826760 |

Where `photoMatchesSize` is `false` in `src/data/products.ts`, the pack size in the photo is unconfirmed and the product page says so. Brand names and packaging belong to their owners, who are not affiliated with this project.
