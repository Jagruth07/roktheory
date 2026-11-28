# roktheory.co — Frontend Build Plan
## Scoped from Website Checklist (Rocky Theme) | Phase 1: Planning

---

## 1. Project Identity & Scope

| Field | Value |
|-------|-------|
| **Store Name** | roktheory.co |
| **Tagline** | *(To be decided — suggest something like "Toys & Decor, Built to Last" or "Solid Finds for Play & Home")* |
| **Audience** | Parents, gift buyers, home decor shoppers |
| **Theme** | **Rocky** — stone-texture backgrounds, earthy greys and browns, sturdy bold fonts. Playful for toys, stylish/sturdy for decor. |
| **Scope** | **Frontend ONLY** — all UI pages, components, styling, responsiveness. No backend, no payment processing, no order management. |
| **Tech Stack** | *(Proposed below — open to change)* |

### Out-of-Scope for This Phase (to be noted for future backend phase)
- Domain registration & hosting setup
- Actual payment gateway integration
- Real shipping/tax calculation APIs
- User authentication & accounts database
- Admin dashboard / CMS
- Email automation (order confirmations, abandoned cart)
- Analytics integration
- Cookie banner / GDPR compliance scripts
- Product inventory database

---

## 2. Tech Stack Proposal

| Layer | Choice | Reasoning |
|-------|--------|-----------|
| **Framework** | HTML5 + Tailwind CSS + Vanilla JS (or React/Vite if preferred) | Lightweight, fast, easy to deploy statically. Tailwind gives rapid theming. |
| **Fonts** | Google Fonts — e.g., "Oswald" or "Bebas Neue" (sturdy headings) + "Inter" or "DM Sans" (body) | Matches "sturdy bold" requirement. |
| **Icons** | Lucide or FontAwesome | Clean, modern, lightweight. |
| **Images** | Placeholder/demo assets + Unsplash/Pexels for decor/lifestyle shots | Can swap in real product photos later. |
| **State** | Vanilla JS or minimal framework — cart data in `localStorage` | Keeps cart/wishlist functional without a backend. |
| **Responsive** | Mobile-first Tailwind breakpoints | Required by checklist: phone, tablet, desktop. |

**Decision needed:** Static HTML/CSS/JS or React/Vite?
- Static = simpler, faster load, easier to host on any static server.
- React/Vite = easier component reuse, better for scaling if backend is added later.

---

## 3. Design System (Rocky Theme)

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `--stone-900` | `#1c1917` | Primary text, dark accents |
| `--stone-800` | `#292524` | Headers, footer background |
| `--stone-600` | `#57534e` | Secondary text |
| `--stone-400` | `#a8a29e` | Muted text, borders |
| `--stone-200` | `#e7e5e4` | Light backgrounds, dividers |
| `--stone-100` | `#f5f5f4` | Page background, cards |
| `--earth-700` | `#5D4037` | Primary CTA buttons, accents |
| `--earth-600` | `#795548` | Hover states |
| `--earth-500` | `#8D6E63` | Secondary accents |
| `--cream-50`  | `#FAF7F2` | Hero/light section backgrounds |
| `--amber-500` | `#f59e0b` | Sale badges, highlight accents |

### Typography
- **Headings:** Bold, uppercase or wide-tracking sans-serif (sturdy/rocky feel)
- **Body:** Clean, readable sans-serif
- **Accent:** Slightly rugged or textured treatment for banners/hero

### Textures / Effects
- Subtle stone/concrete texture overlay on hero/banner sections
- CSS-only noise/grain texture (performance-friendly)
- Rounded corners on cards (friendly/playful) but squared-off on buttons (sturdy)

### UI Pattern Direction
- **Toys section:** Brighter accents, more rounded elements, playful imagery
- **Decor section:** Elegant spacing, refined typography, lifestyle photography
- **Overall:** Consistent rocky color base, clean whitespace, strong hierarchy

---

## 4. Pages to Build (Frontend-Only)

### Required Pages
| # | Page | Key Sections / Components |
|---|------|---------------------------|
| 1 | **Home** | Hero banner with stone texture, featured toys, featured decor, new arrivals carousel/grid, best sellers, newsletter signup CTA |
| 2 | **Shop (All Products)** | Product grid, search bar, filter sidebar (category, price, age, material, color), sort dropdown, pagination/load-more |
| 3 | **Shop — Toys** | Category hero, filtered toy grid, age-range badges, safety icons |
| 4 | **Shop — Decor** | Category hero, filtered decor grid, room/style tags, material filters |
| 5 | **Product Detail** | Image gallery (4–6 placeholder photos), name/price, variant selectors, add-to-cart, wishlist, description tabs (details, materials, care, safety/compliance for toys), related products |
| 6 | **Cart** | Item list with qty controls, remove, subtotal, shipping estimate UI, promo code input, checkout CTA |
| 7 | **Checkout** | Shipping info form, billing form, payment method selection UI (mock only), order summary, place order button → confirmation page |
| 8 | **Order Confirmation** | Thank you message, order number (mock), summary, continue shopping CTA |
| 9 | **About Us** | Brand story, mission, team/Founder placeholder, values |
| 10 | **Contact** | Contact form (UI only), store email, social links map placeholder |
| 11 | **FAQ** | Accordion-style Q&A |
| 12 | **Shipping & Delivery** | Static policy content |
| 13 | **Returns & Refunds** | Static policy content |
| 14 | **Privacy Policy** | Static legal content |
| 15 | **Terms & Conditions** | Static legal content |

### Optional Pages (if time permits)
| # | Page | Notes |
|---|------|-------|
| 16 | **Blog / Journal** | Static article listing + article template |
| 17 | **Gift Guides** | Curated collections page |
| 18 | **Size Guide** | Modal/page for decor dimensions reference |
| 19 | **Track My Order** | Mock UI — form + status display |

---

## 5. Global Components (Shared)

| Component | Details |
|-----------|---------|
| **Navigation** | Logo, Shop dropdown (Toys / Decor / All), Search icon, Wishlist, Cart (with badge count), Mobile hamburger menu |
| **Footer** | Logo, quick links, customer service links, newsletter signup, social icons (Instagram, Pinterest, Facebook, TikTok), copyright |
| **Product Card** | Image, name, price, sale badge, category tag, quick-add/wishlist buttons, star rating placeholder |
| **Filter Sidebar** | Checkboxes for category, price range slider, material, color swatches, age range (toys), room/style (decor) |
| **Breadcrumb** | Home > Shop > Category > Product |
| **Toast / Notification** | Add to cart, wishlist, error messages |
| **Newsletter Modal** | Popup after delay or on exit intent (frontend-only, no backend integration yet) |
| **Search Overlay** | Full-screen or dropdown search with suggestions (mock data) |

---

## 6. Features — Frontend UI Only

| Feature | Frontend Implementation |
|---------|------------------------|
| Search bar | Client-side filtering on mock data |
| Filters (category, price, age, material, color) | URL query params + JS filtering |
| Customer reviews / star ratings | Static/mock review data rendered |
| Wishlist / Save for later | `localStorage` persistence |
| Gift options UI | Gift wrap checkbox, message textarea (data stored locally, no backend) |
| Discount codes | UI input + mock validation (display "Applied" state) |
| Bundles / "Buy 2 save 10%" | Badge + mock pricing logic |
| Free shipping threshold | Progress bar in cart: "Add ₹X more for free shipping" |
| Guest checkout | Form UI with validation, no real submission |
| Cart persistence | `localStorage` |
| Mobile menu | Slide-out or accordion |

---

## 7. Mock / Demo Data Needed

To make the frontend functional and visually complete, we need placeholder data for:

- **20–30 mock products** split across:
  - Toys: soft toys, building blocks, puzzles, outdoor toys
  - Decor: wall art, lighting, vases, figurines
- Each product needs: name, category, SKU, price, sale price, description, materials, dimensions, weight, color variants, stock status, 4–6 placeholder images, tags, related products
- **Age warnings** for toys: "3+", "Not suitable under 3", choking hazard labels
- **Safety badges**: CE / EN71, ASTM F963 (static badges)
- **Reviews**: 3–5 mock reviews per product

---

## 8. Responsive Breakpoints Plan

| Breakpoint | Target |
|------------|--------|
| `sm` (640px) | Mobile portrait adjustments |
| `md` (768px) | Tablet — 2-column grids, sidebar becomes drawer |
| `lg` (1024px) | Desktop — full layout, sidebar visible, multi-column footer |
| `xl` (1280px) | Wide desktop — max container width, larger imagery |

---

## 9. Folder Structure (Proposed)

```
roktheory-frontend/
├── index.html                  # Home
├── shop/
│   ├── index.html              # All products
│   ├── toys.html               # Toys category
│   └── decor.html              # Decor category
├── product/
│   └── index.html              # Product detail (template)
├── cart/
│   └── index.html              # Cart
├── checkout/
│   └── index.html              # Checkout
├── about.html                  # About Us
├── contact.html                # Contact
├── faq.html                    # FAQ
├── shipping.html               # Shipping & Delivery
├── returns.html                # Returns & Refunds
├── privacy.html                # Privacy Policy
├── terms.html                  # Terms & Conditions
├── css/
│   ├── tailwind.css            # Or compiled output
│   └── custom.css              # Theme overrides, textures, animations
├── js/
│   ├── main.js                 # Navigation, mobile menu, shared
│   ├── data.js                 # Mock product data
│   ├── cart.js                 # Cart logic (localStorage)
│   ├── filters.js              # Search & filter logic
│   └── product.js              # Product detail logic
├── assets/
│   ├── images/
│   │   ├── products/           # Placeholder product photos
│   │   ├── hero/               # Hero banners
│   │   └── icons/              # Custom icons
│   └── textures/               # Stone/grain textures (lightweight PNG/SVG)
└── components/                 # If using vanilla HTML includes or React
    ├── header.html
    ├── footer.html
    └── product-card.html
```

---

## 10. Build Phases (Post-Approval)

| Phase | Work | Est. Effort |
|-------|------|-------------|
| **Phase 1: Planning** | ✅ Complete — this document | Done |
| **Phase 2: Design Assets** | Create color variables, typography rules, texture assets, design tokens in code | 1 session |
| **Phase 3: Global Shell** | Build nav, footer, mobile menu, shared CSS/JS, responsive grid system | 1 session |
| **Phase 4: Home Page** | Hero banner, featured sections, carousels, newsletter CTA | 1–2 sessions |
| **Phase 5: Shop & Category Pages** | Product grid, filters, search, sort, pagination | 2 sessions |
| **Phase 6: Product Detail Page** | Image gallery, variants, tabs, related products, add-to-cart | 1–2 sessions |
| **Phase 7: Cart & Checkout Flow** | Cart page, checkout forms, confirmation page, localStorage persistence | 2 sessions |
| **Phase 8: Static Pages** | About, Contact, FAQ, Shipping, Returns, Privacy, Terms | 1 session |
| **Phase 9: Polish & QA** | Mobile testing, broken links, spelling, page speed checks, accessibility | 1 session |

---

## 11. Open Decisions for JD

Please confirm or adjust the following before I begin building:

1. **Tech Stack:** Static HTML/CSS/JS + Tailwind, or React/Vite?
2. **Tagline:** What should the store tagline be?
3. **Product Data:** Should I create realistic mock products, or do you have a specific list?
4. **Logo:** Do you have a logo, or should I use a text-based placeholder?
5. **Domain / Hosting:** Should I assume this will be deployed as a static site (e.g., Netlify, Vercel, GitHub Pages) for now?
6. **Currency:** What currency should prices display in (INR, USD, etc.)?
7. **Any must-have pages** I missed, or any you want to deprioritize?

---

**Status:** ⏳ **Awaiting JD approval to proceed.**
