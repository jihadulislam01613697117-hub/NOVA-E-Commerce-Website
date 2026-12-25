# NOVA — Multi-page Single-Vendor E-Commerce Starter

Premium responsive NOVA storefront built with Next.js App Router, TypeScript and a separate Express API starter. The site now uses dedicated routes instead of placing every section on one long page.

## Storefront routes
- `/` — Home
- `/shop` — Product listing, category filters and search
- `/categories` — Category landing page
- `/products/[id]` — Individual product details
- `/wishlist` — Saved products
- `/cart` — Shopping bag and order summary
- `/checkout` — Delivery form and checkout preview
- `/about` — Brand story
- `/journal` — Editorial / journal listing
- `/contact` — Contact form and contact details
- `/account` — Customer account sign-in preview
- `/admin` — Admin overview starter
- `/admin/products`, `/admin/orders`, `/admin/customers` — Separate admin modules ready for backend integration

## Included interactions
- Shared navigation and footer across routes
- Zustand persisted cart and wishlist (browser local storage)
- Product cards link to individual product detail routes
- Search and category filtering on `/shop`
- Add to cart, remove from cart, wishlist toggles and toast feedback
- Responsive mobile navigation
- Mouse-follow glow, subtle grain overlay, hover transitions, animated ticker and smooth scrolling
- Checkout and contact form front-end validation

## Run on Windows
1. Install Node.js LTS and pnpm.
2. Extract this ZIP.
3. Open PowerShell in the extracted `shopnova` folder.
4. Run `pnpm install`.
5. Run `pnpm dev:web`.
6. Open `http://localhost:3000`.

Run the API in another terminal with `pnpm dev:api` (default `http://localhost:4000/api/health`).

## Production integration still required
This is a multi-page front-end and backend starter, not a fully deployed commerce system. Checkout currently shows a preview only; account authentication, live product/order/customer CRUD, admin authorization, PostgreSQL queries, SSLCommerz/bKash/Nagad, courier APIs, Resend, Cloudinary, tests, SEO and production monitoring must still be implemented and configured. Do not put secret API keys in frontend code.
