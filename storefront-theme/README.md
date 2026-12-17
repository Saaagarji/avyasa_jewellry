# AVYASA storefront theme: "Atelier v2"

AVYASA (Fine Silver Jewellery) uses this Shopify Online Store 2.0 theme. Its tagline is *Fine Silver. Made for Every Story.* The embedded React Router app at the repository root is a separate admin app.

## Design system

- **Palette:** deep navy (`--navy-deep`), ink, ice blue, sand and cloud white.
- **Fonts:** headings use Cormorant (Shopify font library, `cormorant_n4`, changeable in *Theme settings → Typography*). Body text uses licensed Inter.
- **Logos:** `assets/avyasa-logo-navy.png` (header) and `assets/avyasa-logo-white.png` (footer and placeholders), both recoloured from the brand-kit TM logo.
- **Motion:** reveal-on-scroll and the marquee are subtle. Both switch off under `prefers-reduced-motion` and can be turned off in *Theme settings → Motion*.

## Pages and sections

| Area | Contents |
|---|---|
| Header group | Announcement bar, social icons, mega menu (menu `main-menu`, two feature cards), search drawer with predictive products and collections, mobile drawer, marquee |
| Home (`index.json`) | 18 sections: hero, highlights, 9-category gateway, Ahsaas, new arrivals (hidden until products exist), Italian Edit, occasions mosaic, Shaadi Edit, films, brand story, brooches, promise, care guide, social gallery, FAQ, visit store, newsletter, assistance. Every section is editable and can be reordered or hidden. |
| Edit landing pages | `collection.ahsaas.json`, `collection.italian-edit.json`, `collection.shaadi-edit.json`: hero, sub-style chips (`/collections/<edit>/<tag>`), grid, editorial story, and an "other edits" mosaic |
| Collection | Banner fallback map, breadcrumbs, chips, Shopify filters, sort, active-filter chips, grid, pagination, and an empty state with a WhatsApp CTA |
| Product | Gallery with thumbnails, swipe and arrow keys, plus a lightbox zoom. Also: breadcrumbs, price with tax note, option picker (Section Rendering), quantity, add to cart, dynamic checkout, WhatsApp enquiry, and accordions for Description, Specifications (`custom.*` metafields), Care, and Shipping & returns. Sticky add-to-cart and related products. |
| Cart | AJAX drawer (default) or cart page, note, quantity and remove |
| Pages | About (`page.about`), FAQ (`page.faq`, 13 Q&As from the owner's policies plus FAQPage JSON-LD), Contact (`page.contact`: form, address, email, WhatsApp, social, map link), Jewellery Care (`page.care`), search, 404, policies, gift card |
| Footer group | White logo, Shop menu (`footer-shop`), Help menu (`footer`), contact block, newsletter, legal links, social links |

## SEO and structured data

- `snippets/meta-tags.liquid` emits Open Graph and Twitter tags. Canonical URLs come from `canonical_url`.
- `snippets/structured-data.liquid` emits:
  - JewelryStore with address and contact details, plus a WebSite SearchAction (home page only).
  - Product with Offers, built from real prices and availability.
  - BreadcrumbList.
- **No ratings or reviews are emitted.** Only add them when a real review app supplies them.

## Settings that hold business facts

These live in *Theme settings → Business & contact* and *Social media*: legal name, address, email, phone, WhatsApp link and message, maps link, store hours (blank until the owner confirms them), and the Instagram, Facebook and Google profile links. Every social link opens in a new tab with `rel="noopener noreferrer"`.

## Validation

Run from `E:\avyasa\avyasa-store-manager`:

```powershell
shopify theme check --path .\storefront-theme      # 65 files, 0 offences (17 Dec 2026)
node --check .\storefront-theme\assets\theme.js
```

Browser QA uses Playwright (Edge) against the preview at 360, 390, 430, 768, 1024 and 1440 px, checking HTTP status, horizontal overflow and console errors. See `docs/project/IMPLEMENTATION-STATUS.md`.

## Deploying

```powershell
# update the candidate (never the live theme) after QA
shopify theme push --path .\storefront-theme --store 65utu1-1n.myshopify.com --theme 195048505643
```

| Theme | ID | Role |
|---|---|---|
| AVYASA Atelier v2 - Candidate 2026-12-17 | `195048505643` | unpublished candidate |
| Avyasa Jewellery - Header and Category Refresh | `194917564715` | live. Backed up to `E:\avyasa\shopify-theme-backups\live-194917564715-2026-12-17\` |

Publish only after the Admin content (collections, menus, pages, policies) exists and QA passes on the preview: `shopify theme publish --theme 195048505643`. Keep `194917564715` for rollback.

## Not active by design

- **Silver auto-pricing.** It is documented only (`docs/pricing/SILVER-PRICING-ARCHITECTURE.md`). Prices are always the manual Shopify variant prices.
- **Live Instagram feed.** The social gallery uses curated images and links to the real profile.

Images and video are covered in [`ASSET-REPLACEMENT-GUIDE.md`](ASSET-REPLACEMENT-GUIDE.md).
