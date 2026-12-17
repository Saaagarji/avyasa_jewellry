# Implementation status

**Snapshot date:** 17 December 2026 (evening)
**Current phase:** **LIVE.** "AVYASA Atelier v2" (`195048505643`) was published by the owner on 17 Dec 2026. Rollback: `194917564715` (unpublished) plus the local backup `E:\avyasa\shopify-theme-backups\live-194917564715-2026-12-17\`.

## Admin setup: 17 Dec 2026 (owner-approved, minimum 5 scopes)
- **Access:** the CLI Connector App was reinstalled with only `write_products`, `write_publications`, `write_online_store_pages`, `write_online_store_navigation` and `write_legal_policies`. The earlier broader grant was removed with `appUninstall`.
- **Backup first:** the old menus, pages and default Privacy Policy were saved to `docs/shopify/backups/2026-12-17/`. This folder is local only and git-ignored, because it contains store account data.
- **Created:**
  - 8 product metafield definitions (no values).
  - 12 smart collections, all on the Online Store: 9 categories by product type; the 3 edits by tag with template suffixes.
  - Pages: About, FAQ and Jewellery Care.
  - Menus: `main-menu` and `footer` replaced; `footer-shop` added.
  - Policies: Privacy, Terms and Refund, verbatim from the owner's PDF/DOCX and verified equal after upload.
  - 5 **DRAFT** products with 23 photos, no price/SKU/stock (default variant ₹0.00, untracked).
- **Verification:** the full read-back is in `docs/onboarding/admin-readback.json` (local only, git-ignored). Shopify auto-added the first product to the legacy `frontpage` collection (left as is).
- **QA:**
  - Theme Check: 0 offences.
  - Preview, 18 URLs × 6 widths: all 200 (404 page as expected), 0 overflow, 0 console errors.
  - Live browser check: collections and pages 200 on theme 195048505643; Draft product URL 404 as expected.
  - **Checkout and add-to-cart: still untested.** No Active product exists yet.

### Open items for the owner
- Rename the store from "My Store" (Settings → General). It still appears in Shopify's internal analytics data.
- Confirm the contact-form recipient. It is currently the store contact email; the site shows contact@avyasajewels.in.
- Add price, purity, weight, stones, dimensions and stock to the 5 Drafts, then set them Active. After that, test add-to-cart and checkout.
- Shipping Policy: still a draft, pending details.
- Map pin, store hours, consent for footage that shows people, the watch/brooch design-IP check, and re-sharing the fourth Drive folder.
- Nit: collection page titles repeat the brand, because the SEO title and the theme's title suffix both add "AVYASA". This is a small theme fix and needs approval, since the theme is live.
- The About page's Admin body text repeats the "Who we are" section and can be cleared.

---

## Master storefront launch: 17 December 2026

### Done
- **Backups:** the live theme `194917564715` was pulled to `E:\avyasa\shopify-theme-backups\live-194917564715-2026-12-17\` (48 files). The existing Privacy Policy text was saved before any change.
- **Theme rebuild:** design system, header/mega menu/search, 18-section homepage, 3 edit landing templates, PDP, cart drawer, About/FAQ/Contact/Care pages, 404 and gift card. See `storefront-theme/README.md`.
- **Drive assets:** originals are preserved outside the repo. Conservative derivatives and 3 short web videos were made, and 5 product groups identified. See `docs/assets/DRIVE-ASSET-INVENTORY.md`. No AI imagery is used.
- **Policies:** the owner's PDF is stored in `docs/policies/source/`. It was converted word-for-word to `docs/policies/html/` (Privacy, Terms, Refund). Shipping exists only as a flagged draft (`docs/policies/SHIPPING-POLICY-DRAFT.md`).
- **Admin automation:** `tools/admin-setup/setup.py` is idempotent and uses the Shopify CLI store auth, so no tokens are stored. It covers metafield definitions (no values), 12 collections, pages, menus, policies, and 5 Draft products (`tools/admin-setup/products.json`).
- **Silver pricing:** documented only (`docs/pricing/SILVER-PRICING-ARCHITECTURE.md`). **Not active.**

### QA on candidate `195048505643`, preview `https://avyasajewels.in/?preview_theme_id=195048505643`
- Theme Check: 65 files, 0 offences. `node --check theme.js` passes. All JSON parses.
- Playwright (Edge) ran at 360, 390, 430, 768, 1024 and 1440 px on `/`, `/collections`, `/collections/all`, `/cart`, `/search?q=necklace`, `/pages/contact` and `/policies/privacy-policy`. Every page returned 200 with 0 horizontal overflow and 0 console errors. `/no-such-page` returned 404 with the branded page.
- Sticky header verified: static at the top, fixed on scroll, restored on return. Visual review was done at 1440 and 390.
- **Not tested:** product page, variant picker, add-to-cart, cart drawer with items, and **checkout**. The store has 0 products. Checkout has **not** been tested.
- **Known gaps until Admin setup runs:** `/collections/<category|edit>` links return 404. The main menu still shows Home/Catalog/Contact. The Privacy Policy still says "My Store".

### Blocked: needs the owner or user
1. **Approve Shopify CLI store authorisation** with write scopes. Two attempts timed out with no approval.
2. **Owner inputs:**
   - Prices and specifications for the 5 Drafts.
   - Confirm the policy effective date (16 Dec 2026).
   - Shipping details.
   - Change the store name from "My Store" (*Settings → General*).
   - Verify the map pin.
   - Store hours.
   - Consent for footage that shows people.
   - Design-IP check on the watch and brooch designs.
   - Contact-form recipient.
   - Approve the navy logo variant.
   - Re-share the fourth Drive folder.

### Release plan
Steps after authorisation:
1. `setup.py backup metafields collections pages menus policies products readback`
2. Re-run QA, including a product page with a Draft product through the admin preview.
3. `shopify theme publish --theme 195048505643`
4. Verify the live site.

Rollback is `shopify theme publish --theme 194917564715`.

---

**Previous snapshot:** 14 December 2026  
**Phase at that time:** Full storefront implementation and the header/category refresh are live in theme `194917564715` (published 14 December 2026 after the user's explicit request). The previous live theme `194915565867` remains in Shopify as an unpublished theme. The older local backup at `E:\avyasa\shopify-theme-backups\published-194914091307-2026-12-14` is for theme `194914091307`, not `194915565867`.

## Full storefront implementation — 14 December 2026

- Expanded `storefront-theme/` from the small OS 2.0 foundation into editable homepage sections and dedicated collection, product, cart, search, contact, FAQ, About, policy, generic page, related-products, and 404 experiences. Header and footer now use section groups and Shopify navigation menus.
- Added responsive navigation/search/account/cart links, Shopify-native newsletter and contact forms, native cart updates/removal/checkout entry, collection filter/sort/pagination states, product recommendations from Shopify's Product Recommendations endpoint, and explicit empty states.
- Replaced the previous limited `product.variants` selector with `product.options_with_values`, `product_option_value`, selected option-value IDs and Shopify Section Rendering API refreshes. This is implemented but remains unverified against a real high-variant product because the store has no products.
- Used the supplied wordmark, approved palette and licensed Inter font with the OFL file. The Fontspring Demo display font was not embedded because a commercial web license was not supplied. No catalogue, review, promo, policy, purity, history, delivery or other business claims were added.
- Added CSS-only, clearly documented abstract image placeholders and `storefront-theme/ASSET-REPLACEMENT-GUIDE.md`. Collection/product content sections hide when the real data needed to populate them is not assigned.
- Final local checks: Shopify Theme Check returned `[]` with warning threshold; `node --check` and ESLint passed for `assets/theme.js`; all 17 theme JSON files parsed.
- Created and verified the separate unpublished theme `Avyasa Jewellery - Full Storefront Candidate`, ID `194915565867`, preview `https://avyasajewels.in/?preview_theme_id=194915565867`. Shopify CLI confirmed its role is `unpublished`; theme list still shows `194914091307` as `live`. The previous development theme `194909962539` was not targeted.
- The actual custom-domain preview was visually checked at 360, 390, 430, 768, 1024, and 1440 px. The mobile navigation opened at 360 px. The empty collection, empty cart, zero-results search, Contact form, branded 404, and native Privacy policy route were opened in the same Draft preview.
- Store audit constraints still apply: no Shopify products, one empty `Home page` collection, Terms/Shipping/Refund policy content missing, and Privacy policy identity needs review. Product/cart/checkout/filter interactions cannot be end-to-end verified until owner-approved catalogue data is available.

## Shopify app launch follow-up — 14 December 2026

- Dev Dashboard confirms **Avyasa Store Manager** is installed on `65utu1-1n.myshopify.com` (one install, no uninstall). The failure is app launch, not installation: the active embedded version points to `http://localhost:300`, which the merchant's HTTPS Shopify Admin cannot load in its iframe.
- Local `.env` had `SHOPIFY_APP_URL=YOUR_DEVELOPMENT_OR_PRODUCTION_APP_URL`; it is not a usable URL. The local `.env` API key matches the Dev Dashboard app's Client ID. The local TOML had a different Client ID; it is aligned to the Dashboard app.
- A public HTTPS app URL is still required. This store is shown as Basic in the install record, so Shopify CLI dev preview targeting eligibility must be confirmed before selecting a CLI route. No new CLI authentication, URL sync, scope request, or Dashboard configuration change has been run.
- Indriya is the client's primary design reference; see the reference analysis and UX strategy.

## Environment and repository

- Workspace: `E:\avyasa`; nested app repository: `E:\avyasa\avyasa-store-manager`.
- Git: branch `main`; no commits yet; user-specified GitHub origin verified empty and configured as `origin`.
- Working tree contains the original, untracked Shopify scaffold plus documentation added by this audit. No commit/push was made.
- `.gitignore` excludes `.env`, `.env.*`, generated builds, SQLite dev DB, and Shopify dev state. Brandkit is a sibling directory outside this repo.
- Scaffold Node requirement `^22.20.0 || >=24.5.0`; environment previously observed Node 22.23.1, npm 12.0.1, Shopify CLI 4.9.4.
- Project has `package-lock.json` (lockfile v3), `pnpm-workspace.yaml` for `extensions/*`, and `.npmrc` with `engine-strict=true`; no `packageManager` field is set. Choose and document the install workflow before changing dependencies.

## Shopify scaffold

- Embedded React Router app present; JavaScript, Vite, Shopify app React Router, App Bridge, Polaris web components, Prisma session storage, SQLite.
- Auth loader/action helpers and webhook route files exist. A product-price-change event route currently only logs payloads.
- At the time of the original audit, `.env` values were placeholders/empty and no store install was confirmed. The follow-up above records the new Dashboard evidence and current app URL blocker.
- Config contains example URL/callback mismatch and API-version inconsistencies. App distribution declares App Store while business intent is currently one client store.
- Stock demo route creates a random sample product, variant price, and metaobject. Do not enable this against a client store.
- Existing TOML asks for metaobject definition write and product write permissions; recommended initial scope set is pending approval.

## Brand and UX foundation

- Reviewed 3-page PDF and three 3840 × 2160 boards; established approved palette, wordmark guidance, font/license caveat, missing photography, and asset handling.
- Reviewed public homepage/collection/product/cart patterns for Isharya, Indriya, Zilmor, and Jos Alukkas. The Avyasa home and empty collection preview were visually checked at mobile, tablet, and desktop widths; populated product and cart interaction QA remains blocked on real catalogue data.
- Client designated Indriya as the primary reference. Storefront theme implementation lives under `storefront-theme/`, separate from the embedded admin app.
- Initial read-only Shopify Admin GraphQL audit (14 December 2026) found **0 products**, one empty `Home page` collection without an image, and no further collections. At that audit the store name was `My Store`, the primary domain was `65utu1-1n.myshopify.com`, one Privacy policy was configured, and no custom domain was returned. Latest storefront checks are recorded below.
- At the initial audit, `/pages/contact` returned 404 and the privacy policy route was gated. Latest checks now show Contact and Privacy policy load; the privacy text still names `My Store`. Terms, shipping, and refund/returns policy URLs return 404. `Footer menu` contains Search only; the theme footer also renders Shopify's configured Privacy policy.
- Specific Phase 2 theme fixes, limited to observed issues: the preview's “My Store” brand display is now controlled by a Theme Editor “Storefront brand name” setting defaulting to approved “Avyasa Jewellery”; existing Shopify menus are selected in the theme preview; available policy links are rendered in the footer; and the empty collection sort control was made to fit at 390 px. None of these changes modifies the live theme or Shopify store records.
- Temporary development theme `194909962539` remains present. The earlier preview audit did not change the then-live theme. Empty collection was visually checked at 390, 768, and 1440 px; homepage was checked at those widths and a mobile heading overflow was corrected. Latest Contact, privacy, and catalog checks are recorded below. Shopify Theme Check returns `[]`; `node --check` passes for `assets/theme.js`.
- Product responsive review and product flow validation are blocked by the absence of products. Variant selection, add-to-cart, quantity updates, removal, checkout entry, populated collection sorting, actual filter values, unavailable products, and live payment/checkout handoff remain untested. See owner checklist and launch blockers in `storefront-theme/README.md`.
- Preview command, from the app repository root: `shopify theme dev --path .\\storefront-theme --store 65utu1-1n.myshopify.com`. It uploads/syncs a temporary development theme and does not publish or overwrite the live theme.
- Audited local Cosmic 9 and Squish codebases read-only. Both are dirty locally. Findings are in reusable-code report; no files copied or changed there.

## Catalogue onboarding preparation

- Header-only Shopify product import CSV: `docs/onboarding/avyasa-products-import-template.csv`. It contains Shopify's supported product/variant/image columns plus custom product metafield headers; no example products or values. Owner instructions cover draft/unpublished staging, product rows versus variant/image rows, metafield definitions, and single/multiple-location inventory limitations.
- Collection planning sheet: `docs/onboarding/avyasa-collection-planning-template.csv` (planning only; not an import format). Content/legal and contact requirements: `docs/onboarding/CONTENT-REQUIREMENTS.md`.
- Added local Shopify contact page template `storefront-theme/templates/page.contact.json` and native `{% form 'contact' %}` section. The current live `/pages/contact` route now resolves to a contact form. Confirm the Shopify recipient/notification routing with the owner; no page or store data was created by this agent.
- Theme settings expose customer support email/phone and Instagram/Facebook/Pinterest URLs; customer support routing and social destinations still need owner confirmation. This agent has not changed Shopify store settings.
- The product selector was upgraded from a 50-item variant loop to `product.options_with_values`, `product_option_value`, option-value IDs and Section Rendering API refreshes. This is implemented but needs verification against a real high-variant product; the store has no products.
- Next catalogue milestone: receive approved product/collection data and assets; review them with the owner; confirm the Contact page template and notification routing; then stage a small approved product set and run product/cart/collection E2E tests.

## Client handover package

- Added `docs/onboarding/CLIENT-HANDOVER.md` with fill-in instructions for the header-only product CSV and collection planning CSV; all sample values and filenames are explicitly labeled as examples and must not be imported. It also documents image size/ratio recommendations, filenames, product metafield definitions and product-versus-variant scope, a pre-import validation checklist, and safe Draft/unpublished staging steps.
- Verified the Shopify-native headers included in `avyasa-products-import-template.csv` against Shopify's current product CSV documentation on 14 December 2026. Custom metafield headers use Shopify's `NAME (product.metafields.namespace.key)` format. The CSV's native columns are supported; the template is intentionally a focused subset, not Shopify's complete list of optional columns.
- Shopify product/collection media limit: 5000 × 5000 px / 25 MP and below 20 MB. The theme uses 4:5 portrait frames; recommended handover size is 2000 × 2500 px, clearly documented as an Avyasa project recommendation rather than a Shopify requirement.
- Current theme review found no foundation code changes needed for this handover. No products, collections, pages, policies, metafield definitions, live theme settings, or production data were created or modified. Product CSV and collection planning CSV remain header-only.
- Remaining client inputs: approved product/variant specifications and pricing, stock/location workflow, taxonomy and collection decisions, licensed image URLs and rights, metafield types/units, contact routing, business/legal policy copy, store currency/domain, and social destinations. Next milestone is owner-reviewed data, followed by a small Draft/unpublished staging import and real catalogue E2E validation in the temporary theme.

## Pricing feasibility

- Compared Nebula Metals and Metals.Dev docs and current plan pages. Both expose silver rates; their benchmark, unit, tax, update, source, and quota semantics differ.
- Nebula provider docs conflict on update cadence. No provider selected, no credentials created, no fee incurred, no formula set, and no price changes made.

## Files created in this run

- `docs/brand/ASSET-INVENTORY.md`
- `docs/brand/BRAND-DIRECTION.md`
- `docs/research/REFERENCE-WEBSITE-ANALYSIS.md`
- `docs/research/AVYASA-UX-STRATEGY.md`
- `docs/research/REUSABLE-CODE-AUDIT.md`
- `docs/shopify/API-SCOPES.md`
- `docs/shopify/INTEGRATION-ARCHITECTURE.md`
- `docs/pricing/SILVER-PRICING-RESEARCH.md`
- `docs/pricing/PRICING-FORMULA.md`
- `docs/project/PROJECT-ROADMAP.md`
- `docs/project/DECISIONS.md`
- `docs/project/IMPLEMENTATION-STATUS.md`
- `docs/project/OPEN-QUESTIONS.md`
- `docs/onboarding/avyasa-products-import-template.csv`
- `docs/onboarding/avyasa-collection-planning-template.csv`
- `docs/onboarding/CONTENT-REQUIREMENTS.md`
- `docs/onboarding/CLIENT-HANDOVER.md`

## Verification from catalogue onboarding phase

Shopify Theme Check returned no findings after onboarding/contact changes. Shopify Liquid validation passed all 8 changed theme files, including the new contact template and global settings. `node --check` passed for the unchanged theme JavaScript in that phase. Product CSV is header-only; collection CSV is a planning sheet; no catalogue or policy examples were seeded. At that phase, no Shopify product, collection, page, policy, theme, or production data was created or modified, and no publish or deploy was run. The later deployment verification is recorded below.

## Production candidate deployment verification — 14 December 2026

- Shopify CLI `4.9.4` was scoped explicitly to `65utu1-1n.myshopify.com`. The theme list returned `Avyasa Jewellery - Production Candidate`, ID `194914091307`, role `live`; development theme `194909962539`, role `development`; and `Horizon`, ID `194824601899`, role `unpublished`.
- The user reported the push/launch was already done. The candidate was already live before this agent's store actions. No theme push, publish, theme switch, store setting change, product import, page creation, policy creation, or production-data write was performed in this check. No separate unpublished production candidate was created because the named candidate already exists as the published theme.
- A local read-only backup of the current published candidate was pulled to `E:\avyasa\shopify-theme-backups\published-194914091307-2026-12-14` (28 files). This backs up the current candidate, not any previous theme that may have been published before it.
- `shopify theme check --path .\storefront-theme --output json --fail-level error` returned `[]`; `node --check .\storefront-theme\assets\theme.js` passed; all 11 theme JSON files parsed. The pulled live Liquid/CSS/JavaScript assets match the local source; the live theme's `settings_data.json`, locale JSON, and template JSON differ, consistent with Shopify editor state. `README.md` is local documentation and is not present in the remote theme.
- The custom-domain preview URL was `https://avyasajewels.in/?preview_theme_id=194914091307`. The request returned HTTP 200, and Shopify's Admin Preview opened the page on `avyasajewels.in` with the browser preview bar naming `Avyasa Jewellery - Production Candidate`. The live homepage title and hero render. Since this ID is currently live, this verifies the public live candidate rather than an unpublished preview.
- Current public route checks: Home 200; `/collections/all` and `/collections/frontpage` load with **0 products**; `/search?q=silver` reports **0 results**; `/cart` shows an empty cart; `/pages/contact` loads the contact form; `/policies/privacy-policy` loads but its text still refers to `My Store`; `/policies/terms-of-service`, `/policies/shipping-policy`, and `/policies/refund-policy` return 404. The `avyasajewels.in` domain works over HTTPS and is shown as connected/primary in Shopify Admin.
- Launch blockers at the time of this earlier production-candidate audit: owner-approved products, prices, variants, stock, and product photography; terms, shipping, and refund/return policies; review/update of the Privacy policy's store identity; owner confirmation of contact-form routing and support details; and product/cart/checkout E2E without catalogue data. The high-variant selector has since been upgraded locally; it still needs real-product verification (see the latest Full storefront implementation record above).

## Full storefront preview verification — 14 December 2026

- Uploaded `storefront-theme/` as a new unpublished theme named `Avyasa Jewellery - Full Storefront Candidate`, ID `194915565867`. Shopify CLI returned `role: unpublished` and preview URL `https://65utu1-1n.myshopify.com?preview_theme_id=194915565867`; the same theme was opened on `https://avyasajewels.in/?preview_theme_id=194915565867`. The Shopify preview bar showed the candidate name and `Draft` on the checked routes.
- The currently published theme remains `Avyasa Jewellery - Production Candidate`, ID `194914091307`, role `live`. No publish, theme switch, product import, page/policy creation, store-setting write, or production-data write was made during this storefront work.
- Homepage visual review: 360, 390, 430, 768, 1024, and 1440 px. The mobile menu was opened at 360 px. No horizontal overflow was visible in the checked homepage/header compositions. This is viewport review, not a full automated accessibility audit.
- Draft-preview routes opened: `/collections/all` displayed Shopify's zero-product empty state; `/cart` displayed the empty-cart state; `/search?type=product&q=silver` displayed 0 results; `/pages/contact` displayed the native contact form; an unknown path displayed the branded 404; `/policies/privacy-policy` displayed Shopify's native policy content. No contact form was submitted.
- The Privacy policy page still names `My Store`. The previous read-only store audit found no Terms, Shipping, or Refund/Returns policy content; these policy routes remain owner/Admin inputs. No new product, variant, cart mutation, collection filter/sort result, recommendation, or checkout handoff could be tested with the store's zero-product catalogue.
- Browser DevTools showed repeated `POST /api/collect` requests marked `net::ERR_BLOCKED_BY_CLIENT`. These were browser-client-blocked analytics requests; no theme JavaScript error was identified in the visible console entries.
- Final validation on the current local source: `shopify theme check --path .\\storefront-theme --output json --fail-level warning` returned `[]`; `node --check .\\storefront-theme\\assets\\theme.js` passed; ESLint passed for that JavaScript file; PowerShell parsed all 17 JSON files. The first upload attempt was rejected because Shopify does not support a JSON system policy template; that file was removed, the CMS `page.policy.json` template retained, and the existing unpublished candidate then uploaded successfully.

### Remaining launch blockers

- Owner-approved product catalogue, variant values, SKU/prices, inventory/location choices, verified specifications/metafields, and licensed product photography.
- Owner-approved collection plan and assigned real collection images/products; configured Search & Discovery filters.
- Privacy policy identity update, plus owner-approved Terms, Shipping, and Refund/Returns policies in Shopify Admin.
- Shopify Page records and approved content for Contact, About, and FAQ; confirm contact-form recipient/notification routing and customer-support/social URLs.
- Real product/variant/add-to-cart/cart-edit/checkout-entry, recommendation, populated collection filter/sort, and unavailable-product tests in the Draft theme.
- Merchant review of the Draft preview, then a separate explicit decision to publish. This agent did not publish it.

## Header, marquee, category refresh and live release — 14 December 2026

- Added a refined two-row desktop header with editable Shopify-native search and navigation; on scroll the header compacts and remains pinned. Mobile keeps a compact logo, menu, search, account and cart actions.
- Added a configurable, pauseable scrolling message strip directly below the header. Default copy is neutral and makes no shipping, quality, discount or certification claims.
- Reworked the category gateway to appear directly below the hero, with four editable collection tiles, replaceable image settings, accessible hover/focus treatments, and restrained motion. The category labels are examples to confirm and the CSS artwork is a replaceable placeholder because the store has no real collection/product imagery.
- Local validation before upload: Shopify Theme Check returned no findings; `node --check` and ESLint passed for `assets/theme.js`; all 17 JSON files parsed; Shopify Liquid validation passed all 8 changed Liquid/theme files.
- Uploaded the refreshed source as the separate theme `Avyasa Jewellery - Header and Category Refresh`, ID `194917564715`, then published it after the user's explicit “live kar publish” instruction. Shopify CLI now reports this theme as `live`. The former live theme `194915565867` is preserved in Shopify as `unpublished`; the development theme `194909962539` remains `development`.
- Verified `https://avyasajewels.in/` in a clean Incognito session after publication. The live page shows the refreshed desktop header, scrolling message bar and hero; scrolling pins the compact header and reveals the category gateway below the hero. Prior Draft review checked widths 360, 390, 430, 768, 1024 and 1440 px, including mobile category tiles and desktop sticky behavior. The category art remains illustrative placeholders.
- No product, collection, page, policy, store setting or catalogue data was created or changed in Shopify. The theme role change was the only production action.
- Backup note: the local backup directory `E:\avyasa\shopify-theme-backups\published-194914091307-2026-12-14` contains 28 files for older theme `194914091307`; it is not a backup of the immediately previous live theme `194915565867`. That previous theme remains available in Shopify as unpublished for rollback.

### Remaining launch and catalogue blockers

- The store still has zero products and no populated jewellery collections. The category cards currently use editable example labels and placeholder artwork; assign real collections and licensed imagery before merchandising.
- Product variants, inventory, prices, product add-to-cart, cart mutation and checkout handoff cannot be end-to-end tested without approved catalogue data.
- The Privacy policy still refers to `My Store`; Terms, Shipping, and Refund/Returns policies are missing. Owner-approved legal copy and policy setup remain required.
- Confirm contact-form notification routing, support details, social URLs, and approved About/FAQ content in Shopify Admin.
- Product option selection and the high-variant approach still need testing against a real product. Automatic silver pricing remains inactive pending approval of formula and provider.
