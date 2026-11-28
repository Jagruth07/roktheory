# roktheory.co — Frontend

A static e-commerce frontend for **roktheory.co**, a curated toys & decor store. Built with **Astro**, **Tailwind CSS**, and vanilla JavaScript. All product data is mock/demo — cart and wishlist persist in browser `localStorage`.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Astro v7 (static site generator) |
| Styling | Tailwind CSS v4 |
| Fonts | Google Fonts (Oswald + Inter) |
| Icons | Inline SVG |
| Images | Placehold.co placeholders |
| State | Vanilla JS + `localStorage` |

---

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+ (comes with Node.js)

Verify your versions:
```bash
node --version   # Should print v18.x.x or higher
npm --version    # Should print 9.x.x or higher
```

> If Node.js is not installed, download it from [nodejs.org](https://nodejs.org/) (LTS version).

---

## Installation

### 1. Copy the project

Copy the entire `roktheory` folder to your machine.

### 2. Install dependencies

Open a terminal in the project root (`roktheory/`) and run:

```bash
npm install
```

This installs Astro, Tailwind CSS, and all other dependencies listed in `package.json`.

### 3. Start the development server

```bash
npm run dev
```

The site will be available at `http://localhost:4321/`. Astro supports hot module replacement — changes reload the browser automatically.

### 4. Build for production

```bash
npm run build
```

This generates a static site in the `dist/` folder. The output is plain HTML/CSS/JS — deployable to any static host.

### 5. Preview the production build locally (optional)

```bash
npm run preview
```

Serves the `dist/` folder at `http://localhost:4321/`.

---

## Project Structure

```
roktheory/
├── src/
│   ├── components/astro/
│   │   ├── ProductCard.astro       # Reusable product card
│   │   └── SectionHeading.astro    # Centered section heading
│   ├── data/
│   │   └── products.js             # Mock product data (24 items)
│   ├── layouts/
│   │   └── BaseLayout.astro        # Global layout: nav, footer, cart/wishlist JS
│   ├── pages/
│   │   ├── index.astro             # Homepage
│   │   ├── 404.astro               # Not Found page
│   │   ├── cart.astro              # Shopping cart
│   │   ├── checkout.astro          # Checkout form
│   │   ├── order-confirmation.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── faq.astro
│   │   ├── shipping.astro
│   │   ├── returns.astro
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   ├── shop/
│   │   │   ├── index.astro         # All products + filters/sort
│   │   │   ├── toys.astro          # Toys category
│   │   │   └── decor.astro         # Decor category
│   │   └── product/
│   │       └── [slug].astro        # Dynamic product detail (24 routes)
│   └── styles/
│       └── global.css              # Tailwind tokens + Rocky theme
├── public/
│   └── favicon.svg
├── dist/                           # Production build output
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── README.md
```

---

## Features

### Pages (15 required + 1 optional)
| Page | Description |
|------|-------------|
| Home | Hero, category split, featured products, new arrivals, trust banner, newsletter |
| Shop | Product grid with category filter + sort (price/rating) |
| Shop / Toys | Category-specific toy grid |
| Shop / Decor | Category-specific decor grid |
| Product Detail | Image gallery, Add to Cart, wishlist, details tabs, related products |
| Cart | Quantity +/-, remove, free shipping progress bar, subtotal/total |
| Checkout | Contact form, shipping address, payment method, live order summary, validation |
| Order Confirmation | Thank you page |
| About, Contact, FAQ | Static content |
| Shipping, Returns, Privacy, Terms | Policy pages |
| 404 | Branded Not Found page |

### Global Features
- **Responsive** — Mobile-first (sm 640px / md 768px / lg 1024px / xl 1280px)
- **Cart persistence** — `localStorage` (`roktheory_cart`)
- **Wishlist** — `localStorage` (`roktheory_wishlist`)
- **Search overlay** — Client-side search across all 24 products
- **Toast notifications** — "Added to Cart" / "Added to Wishlist"
- **Scroll-to-top** — Appears after 400px scroll
- **Skip-to-content** — Accessibility: Tab to reveal
- **Focus-visible styles** — Full keyboard navigation
- **SEO meta tags** — Open Graph + Twitter Cards on every page

---

## Customization

### Adding real product images
Replace `placehold.co` URLs in `src/data/products.js` with actual image paths. Place images in `public/images/products/` and reference as `/images/products/filename.jpg`.

### Changing the currency
All prices are in **INR (₹)**. Update:
- `src/data/products.js` — price values
- `src/components/astro/ProductCard.astro` — `formatPrice()`
- `src/pages/cart.astro` — `fsThreshold` for free shipping
- `src/pages/checkout.astro` — shipping threshold

### Changing brand colors
Edit `src/styles/global.css` — the `@theme` block:
- `--color-earth-700: #5D4037` — Primary CTA
- `--color-earth-600: #795548` — Hover
- `--color-earth-500: #8D6E63` — Accents
- `--color-cream-50: #FAF7F2` — Backgrounds

---

## Deployment

After `npm run build`, deploy the `dist/` folder to any static host:

- **Netlify** — Drag & drop `dist/`
- **Vercel** — `vercel --prod dist/`
- **GitHub Pages** — Push `dist/` to `gh-pages` branch
- **Cloudflare Pages** — Connect Git repo
- **AWS S3** — Upload `dist/` contents

No server-side runtime required.

---

## Browser Support

- Chrome / Edge (Chromium)
- Firefox
- Safari (macOS / iOS)
- Mobile browsers (touch-optimized)

---

## Known Limitations

- **No backend** — Cart/wishlist data is in browser `localStorage` only.
- **No payment processing** — Checkout is UI demo only.
- **No user accounts** — Orders are not persisted server-side.
- **Mock data** — 24 placeholder products with placeholder images.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `npm install` fails | Ensure Node.js 18+. Run `node --version` |
| Port already in use | Astro auto-increments; check terminal for actual URL |
| Cart not persisting | `localStorage` is origin-scoped; ensure same URL |
| Images not loading | `placehold.co` requires internet; replace with local images |

---

## License

Proprietary — for roktheory.co internal use.

---

Built with Astro + Tailwind CSS. Docs: [Astro](https://docs.astro.build) | [Tailwind](https://tailwindcss.com/docs)
