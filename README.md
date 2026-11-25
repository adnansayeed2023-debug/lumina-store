# LUMINA STORE: Premium E-commerce Website

A modern, fully responsive e-commerce storefront built with **Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 and Lucide icons**. Designed as a premium lifestyle brand (white, emerald green and gold).

> Payment is a **demo**. No payment gateway is connected and no card is charged. The checkout page says so clearly.

## Features

- **Home**: animated announcement bar, sticky header with logo, hero, Shop Now / Explore Collections buttons, featured categories, best sellers, promo banner, new arrivals, brand story, testimonials, newsletter and footer
- **Shop** (`/shop`): product grid, category filter, live search, price filter (slider, min/max, presets), sorting (popular, newest, price, rating), mobile filter sheet. Filters live in the URL so links are shareable
- **Product page** (`/product/[slug]`): 4-view gallery with hover zoom, colour swatches that re-colour the product, sizes, quantity, Add to Cart, Buy it now, wishlist, share, details accordion and related products
- **Cart** (`/cart` + slide-out drawer): add/remove, quantity update, free-shipping progress bar, promo codes (`WINTER15`, `LUMINA10`), subtotal/tax/total, empty-cart design
- **Checkout** (`/checkout`): contact + shipping form with validation, delivery method, payment method (card / PayPal / cash on delivery, all demo), order summary and order confirmation screen
- **Extras**: wishlist (`/wishlist`), collections, about, help/FAQ/contact pages, toast notifications, loading skeletons, custom 404 page
- Cart and wishlist are saved in **localStorage**
- Accessibility: semantic HTML, labels, focus styles, skip link, `aria` states, reduced-motion support

## Product images

All product and hero images are **original SVG artwork drawn in code** (`src/components/ProductArt.tsx`). That means there are no external image requests, no licensing issues and no broken images, and colour swatches re-colour products live.

To use real photos later, put them in `public/products/` and replace `<ProductArt … />` with `next/image` in `ProductCard.tsx` and `ProductDetail.tsx`.

## Run locally

Requires Node.js 18.18+ (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Deploy to Vercel

**Option A: from GitHub (recommended)**

1. Create a new GitHub repository and push this folder:
   ```bash
   git init
   git add .
   git commit -m "LUMINA STORE"
   git branch -M main
   git remote add origin https://github.com/<your-username>/lumina-store.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables are needed.
4. Click **Deploy**. Every push to `main` redeploys automatically.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

## Project structure

```
src/
  app/                 Routes (home, shop, product/[slug], cart, checkout, wishlist, collections, about, help, 404)
  components/          Reusable UI (Header, Footer, ProductCard, ProductArt, CartDrawer, Newsletter, ...)
  lib/products.ts      Product catalogue, categories, helpers
  lib/store.tsx        Cart, wishlist, promo codes and toasts (React context + localStorage)
```

To add a product, add an entry to `products` in `src/lib/products.ts`.
