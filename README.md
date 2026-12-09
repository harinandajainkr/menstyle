# MENSTYLE

A premium black-and-white menswear storefront built with **React + Vite** and plain CSS. No backend, no database, no payment provider — products are local sample data and the shopping bag is persisted in `localStorage`, so the whole experience runs entirely in the browser.

## Features

- **Editorial homepage** — full-bleed hero, shipping benefits bar, category tiles, new-in product grid, editorial block and newsletter sign-up.
- **Shop** — all 15 products with category chips, live text search, sorting (featured, price low/high, name A–Z) and shareable URLs such as `#/shop?category=knitwear&q=crew`.
- **Product detail** — large image, description, fabric/care details, quantity selector, add to bag, and a "You may also like" grid.
- **Shopping bag** — add, update quantity (1–10), remove items, live subtotal, free-shipping progress bar and total. State survives page reloads.
- **Demo checkout** — contact and shipping form with native validation, delivery method, order summary and a confirmation screen. Placing an order creates an order number, shows a snapshot of what was bought, and clears the bag. **No payment is processed.**
- **Header search** — full-width search panel on desktop, inline search in the mobile menu.
- **Responsive navigation** — sticky header, category dropdown on desktop, full-screen mobile menu with scroll lock and Escape-to-close.
- **Graceful images** — external Unsplash photos fall back to a styled monogram tile if an image can't load.
- **Accessibility touches** — semantic landmarks, visible focus styles, labelled icon buttons, `aria-expanded` on toggles and reduced-motion support.

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 18 | UI and state |
| Vite 6 | Dev server and production build |
| Plain CSS (`src/index.css`) | All styling, CSS variables, responsive layout |
| React Context + `localStorage` | Cart state and persistence |
| Hash router (`src/router.jsx`) | Lightweight routing without extra dependencies |

## Getting started

> Node.js 18+ is required.

```bash
cd menstyle
npm install
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173>).

### Production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## Folder structure

```
menstyle/
├─ index.html
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ main.jsx              # React entry point
│  ├─ App.jsx               # Providers + route → page mapping
│  ├─ router.jsx            # Hash router, Link, useRouter
│  ├─ index.css             # Global design system & responsive styles
│  ├─ data/
│  │  └─ products.js        # Sample products and categories
│  ├─ utils/
│  │  └─ format.js          # Currency formatting helpers
│  ├─ context/
│  │  └─ CartContext.jsx    # Cart state, totals, localStorage sync
│  ├─ components/
│  │  ├─ Header.jsx         # Announcement, nav, search, mobile menu
│  │  ├─ Footer.jsx
│  │  ├─ Newsletter.jsx
│  │  ├─ ProductCard.jsx    # Card with hover quick-add
│  │  ├─ ProductImage.jsx   # Image with fallback
│  │  ├─ QuantityStepper.jsx
│  │  └─ Icons.jsx          # Inline SVG icon set
│  └─ pages/
│     ├─ Home.jsx
│     ├─ Shop.jsx
│     ├─ ProductDetail.jsx
│     ├─ Cart.jsx
│     ├─ Checkout.jsx
│     └─ NotFound.jsx
└─ package.json
```

## Routes

| Hash | Page |
| --- | --- |
| `#/` | Home |
| `#/shop` | Shop (supports `?category=` and `?q=`) |
| `#/shop?category=shirts` | Shop filtered by category |
| `#/product/:id` | Product detail |
| `#/cart` | Shopping bag |
| `#/checkout` | Demo checkout / confirmation |
| anything else | Not found |

## How the cart works

- Cart items are stored as `[{ id, quantity }]` under the key `menstyle_cart_v1`.
- `CartContext` hydrates from `localStorage` on load and writes back on every change.
- Product details (name, price, image) are resolved from the local catalogue by `id`, so price changes or removed products are handled safely.
- Quantities are capped at 10 per line. Shipping is free over $150; otherwise $9.95.

## Customising

- **Products** — edit `src/data/products.js`. Each product needs `id`, `name`, `category`, `price`, `image`, `description` and `details`; `tag` and `featured` are optional.
- **Categories** — also in `src/data/products.js` (`CATEGORIES`).
- **Colors, type and spacing** — CSS variables at the top of `src/index.css`.
- **Free-shipping threshold and shipping fee** — `src/context/CartContext.jsx`.

## Notes

- Product photography is loaded from Unsplash. The site is intended as a portfolio/demo project, so images and branding are illustrative.
- Checkout is intentionally front-end only: no data leaves the browser and no payment details are collected.
# menstyle
MENSTYLE is a modern men's fashion shopping website built using React, Vite, and CSS. It features product categories, search and filtering, product listings, and a functional shopping cart with quantity management. Designed with a clean, responsive interface for a smooth and simple online shopping experience.
