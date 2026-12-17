# Reusable code audit

**Inspected:** local copies on 14 December 2026. Both were read-only during this audit. Their working trees contain substantial uncommitted changes; findings describe files as inspected and should be reviewed against a clean commit before any code is copied. No source files or assets were copied.

## Cosmic 9 Free Gems

**Local path:** `E:\cosmic9gems`  
**State:** branch `develop`; large set of modified and untracked theme, backend, and docs files. No remote was shown by `git remote -v` in the audit.

| Finding | Classification | Why |
|---|---|---|
| Shopify Liquid/section architecture; reusable UI divided across `sections/`, `snippets/`, and assets | Adapt | Familiar Online Store 2.0 organization can inform Avyasa theme components, but must align with actual theme baseline and Avyasa tokens. |
| `snippets/c9-product-price.liquid` uses Shopify money filters and computes savings from live current/compare-at prices | Adapt | Good truth-first pattern: price formatting stays with Shopify and discounts appear only when compare-at exceeds current price. Re-implement cleanly for Avyasa. |
| `snippets/c9-availability.liquid` checks actual variant availability and only shows low quantity when Shopify tracks inventory | Adapt | Avoids manufactured scarcity; use only if Avyasa inventory tracking semantics support it. |
| `snippets/c9-sticky-buy.liquid` mirrors the primary product form rather than duplicating variant/cart state | Adapt | Strong architecture idea for one authoritative form and Shopify checkout/cart behavior. Rebuild against the final theme’s supported JS contract. |
| `snippets/c9-gem-specs.liquid` conditionally renders available structured metafields and hides an empty table | Adapt | Apply to approved silver product facts after defining Shopify metafields; do not use gem-specific namespace/data. |
| `snippets/c9-gallery-nav.liquid`, `assets/c9-pdp.js`, `assets/c9-pdp.css` | Adapt | Inspect gallery control and motion/focus patterns; rebuild after keyboard, mobile, reduced-motion, and performance checks. |
| `sections/main-collection-product-grid.liquid`, `snippets/facets.liquid`, Dawn `assets/facets.js` | Adapt | Existing Shopify collection/filter base may save effort if Avyasa uses a compatible Dawn version. Confirm theme baseline before wiring. |
| `sections/c9-product-trust.liquid` conditionally renders merchant-authored value points by product audience | Adapt cautiously | Conditional block pattern is useful, but claims and icons must be Avyasa-approved and accurately maintained. |
| Current brand colors, copy, gemstone schemas, images, or business claims | Do not reuse | They belong to a distinct gemstone business and would contaminate Avyasa’s approved identity. |
| Whole theme/app copied wholesale | Rebuild | The repository is dirty, contains domain-specific work, and has no verified clean baseline/license inventory for reuse. |

## Squish

**Local path:** `E:\squish`  
**State:** `main` tracks `origin/main`; `sections/squish-product.liquid` is modified locally. Do not overwrite or stage it.

| Finding | Classification | Why |
|---|---|---|
| README documents Dawn 15.5 theme layering, with Squish components separated into prefixed files | Adapt | Useful separation principle: preserve the Shopify base and isolate brand-specific sections, snippets, and assets. Avyasa should use its own prefix/tokens. |
| `sections/squish-product.liquid` uses Shopify product-info, variant picker, gallery, product-form, and selected Dawn JS contracts | Adapt carefully | Practical evidence for extending supported Shopify theme behavior instead of creating a second cart/variant model; implementation is tailored to that theme version. |
| Product breadcrumb and JSON-LD, conditional metafield fields, variant-aware media handling | Adapt | Useful patterns for canonical navigation and structured, accurate product facts; validate emitted schema and data before use. |
| `scripts/validate-templates.js` checks JSON templates against Liquid section schema; `scripts/qa/a11y-check.mjs` includes mechanical accessibility checks | Adapt | These are good verification ideas and may inform small Avyasa checks later. Do not copy the complete scripts before checking their dependencies and maintenance cost. |
| `assets/squish-product.js` keeps live messages in an `aria-live` region and returns focus after dismissing controls | Adapt | Good accessible interaction pattern, to be rebuilt for actual Avyasa controls. |
| Store/customer data, Squish colors, fonts, clothing copy, photos, and brand assets | Do not reuse | Unrelated products and branding. |
| Product section or all Dawn theme files wholesale | Rebuild | Current changed file is uncommitted; the app scaffold is a separate embedded React Router app, and the storefront theme baseline is not yet selected. |

## Reuse summary

- **Reuse directly:** no files/assets at this stage. Keep private project assets out of Avyasa.
- **Adapt:** Shopify-native form/variant integrations, accurate price/availability rendering, conditional metafield specs, prefixed component organization, focus/live-region patterns, template-schema validation, and mechanical accessibility checks.
- **Rebuild:** all brand UI, tokens, media assets, product copy/schema, and any concrete section/JS component after the storefront theme base is chosen.
- **Do not reuse:** competitor or prior-project logos, brand styles, customer/product data, demo content, or unverified claims.

## Risks and next step

Both references have local uncommitted work. Before copying any implementation, inspect its origin and current diff, verify ownership/license/dependencies, extract only the pattern, and implement it in Avyasa-specific files. Confirm the Online Store theme strategy separately from the React Router admin app; the latter is not a storefront theme.
