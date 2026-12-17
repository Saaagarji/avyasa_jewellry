# Avyasa Jewellery Shopify theme

This is a Shopify Online Store 2.0 Liquid theme for Avyasa Jewellery. The embedded React Router app at the repository root remains a separate Shopify admin app. The theme uses the supplied navy, ice blue, silver gray and cloud white palette, the supplied Avyasa wordmark, and the licensed Inter variable font. The unlicensed Fontspring Demo display face is not loaded; headings use a system serif fallback.

## Storefront experiences

- **Home:** editable editorial hero, collection gateway, two selectable featured collection sections, split image/text storytelling, brand note, related FAQ blocks, social gallery, Shopify newsletter form, and customer assistance.
- **Global header/footer:** Shopify section groups allow merchant editing/reordering; menus come from Shopify navigation, nested menus open with keyboard-accessible details controls, brand/contact/social settings remain editable, and the account route appears when customer accounts are enabled.
- **Collection:** collection image/title/description, Shopify filter objects, sort options, pagination, product count, and separate empty-collection and no-filter-results states. Filter options depend on Shopify Search & Discovery configuration and catalogue attributes.
- **Product:** native product form and checkout entry, product media, real variant pricing/availability, editable option values, product metafields when present, shipping policy link when configured, and Shopify related-product recommendations when returned.
- **Cart:** Shopify cart form, quantity update, removal, line/cart discounts when Shopify applies them, subtotal, checkout, and empty-cart state. No checkout or discount logic is simulated in theme JavaScript.
- **Search:** Shopify native search results plus product predictive suggestions from Shopify's predictive-search endpoint.
- **Pages:** generic page, editable Contact, FAQ, About and custom policy-content page templates. Shopify's built-in `/policies/...` routes are rendered by Shopify's policy system; the theme styles its native policy container, and their legal text remains managed in Shopify Admin. The branded 404 includes search and shopping links.
- **Accessibility and responsive behavior:** semantic headings/forms, skip link, visible focus, reduced-motion support, responsive image sources, and mobile navigation/layout styles.

Sections that require actual catalogue data remain hidden until configured. Empty states are explicit and never seed fake products, product claims, prices, reviews, discounts, or policies.

## Local validation

Run from `E:\avyasa\avyasa-store-manager`:

```powershell
shopify theme check --path .\storefront-theme --fail-level warning
node --check .\storefront-theme\assets\theme.js
Get-ChildItem -Recurse -File .\storefront-theme -Filter *.json | ForEach-Object { Get-Content -Raw $_.FullName | ConvertFrom-Json | Out-Null }
```

The Shopify CLI Theme Check command validates Liquid syntax and theme schema/templates. The JavaScript syntax command checks `assets/theme.js`; the final PowerShell command parses the theme's JSON files. A passing local check is not a substitute for reviewing the actual Shopify preview.

## Preview safely

Store: `65utu1-1n.myshopify.com`  
Custom domain: `https://avyasajewels.in/`  
Current published theme: **Avyasa Jewellery - Header and Category Refresh**, ID `194917564715` (`live`). The previous live theme `194915565867` remains `unpublished` in Shopify. A local 28-file backup exists for older theme `194914091307`; it is not a backup of `194915565867`.

For a temporary development preview:

```powershell
shopify theme dev --path .\storefront-theme --store 65utu1-1n.myshopify.com
```

To create a separately named **unpublished** theme candidate after local validation:

```powershell
shopify theme push --path .\storefront-theme --store 65utu1-1n.myshopify.com --unpublished --theme "Avyasa Jewellery - Full Storefront Candidate" --strict --json
```

This command creates a new unpublished theme. For future changes, do not add `--publish`, `--live`, or a live theme ID unless the owner explicitly requests a release. Confirm the resulting `role` is `unpublished` and open its preview URL. The current live release and preview QA record are in [`docs/project/IMPLEMENTATION-STATUS.md`](../docs/project/IMPLEMENTATION-STATUS.md).

### Current live release

- Theme: **Avyasa Jewellery - Header and Category Refresh**
- Shopify theme ID: `194917564715` (`live`)
- Public custom domain: <https://avyasajewels.in/>
- Shopify theme preview URL: <https://avyasajewels.in/?preview_theme_id=194917564715>
- Previous live theme `194915565867` is retained as `unpublished` in Shopify for rollback.

The home/header/category experience was reviewed at 360, 390, 430, 768, 1024, and 1440 px in Draft preview. After publication, the public homepage was opened in a clean Incognito session and the compact sticky header was verified while scrolling. `/collections/all` showed its zero-product state, `/cart` showed the empty cart, search for `silver` returned 0 products, `/pages/contact` rendered the contact form, an unknown path rendered the branded 404, and `/policies/privacy-policy` rendered Shopify's native policy content. The contact form was not submitted. No horizontal overflow was visible in the checked homepage compositions.

The header refresh adds editable native search/navigation, compact sticky behavior, and a pauseable editable message marquee. The category gateway now appears immediately below the hero. Category tiles use abstract, replaceable brand-color placeholders until real collection images are assigned; example labels and destination collections must be confirmed in Theme Editor.

Chrome DevTools showed repeated `/api/collect` POST requests marked `ERR_BLOCKED_BY_CLIENT`, consistent with browser-client-blocked analytics traffic. The visible errors were not from `theme.js`.

## Shopify data and setup required

The latest read-only audit found no Shopify products, one empty `Home page` collection, and missing Terms, Shipping and Refund/Returns policies. Privacy policy content still mentions `My Store`. The Contact page route and template exist in the storefront, but the owner still needs to confirm its Shopify page template assignment and form notification recipient. No page/policy/catalogue records were created by this theme or this release.

Before product and collection end-to-end QA, provide and approve:

- Products with titles, descriptions, Shopify category/type, SKU, option values, variant prices, inventory/location, weights, product images, image alt text and product media order.
- Collection title, description, image, product membership, sort and desired homepage placement.
- Store currency, market availability, location/fulfillment rules, customer account mode and checkout settings.
- Customer support email/phone, verified WhatsApp URL if wanted, social profile links, and the Shopify contact-form notification recipient.
- Owner-approved privacy, terms, shipping and return/refund text, plus owner-approved FAQ answers and About copy.
- Metafield definitions before product import when using the fields below. Purity, metal colour and net silver weight are read from product-level `custom` metafields. Care and dimensions display when matching metafields are present. Variant-specific net silver weight needs a variant-level workflow and a separate theme mapping; it is not inferred from shipping weight.
- Licensed hero, collection, editorial, product, social and About images. See [`ASSET-REPLACEMENT-GUIDE.md`](ASSET-REPLACEMENT-GUIDE.md) for dimensions, filenames and placeholder replacement details.

Product import, collection planning, content/legal and staged-Draft instructions are in the [client onboarding package](../docs/onboarding/CLIENT-HANDOVER.md). Do not import products or publish policy copy until separately approved.

## Variant and pricing behavior

The product page no longer enumerates variants in a Liquid loop. It renders `product.options_with_values`, uses Shopify's `product_option_value` selection/availability context, and requests updated section HTML with selected `option_values` IDs. This supports high-variant selection without loading the full variant list into the page. The flow also handles unavailable combinations by disabling purchase when Shopify returns no purchasable selected variant.

Products and variant combinations do not currently exist in the store, so the option UI, actual price transitions, sold-out state and add-to-cart result still need real-catalogue verification. The pattern follows Shopify's [high-variant theme guidance](https://shopify.dev/docs/storefronts/themes/product-merchandising/variants/support-high-variant-products).

Prices remain the actual manual Shopify variant prices. Automatic silver pricing is not implemented or activated. Do not add a price formula/provider until the owner approves the rate provider, purity, silver weight, making charges, wastage, tax, rounding and exception rules.

## Testing limits and launch blockers

The published homepage was visually reviewed at the widths and scroll states listed above. A zero-product store cannot validate populated products, product variant selection, cart mutations, checkout entry, recommendation results, collection filter values or sort results. These remain untested until approved products and collections are available.

Before catalogue launch, add the approved products and images; publish owner-approved Terms, Shipping and Refund/Returns policy content; correct the Privacy policy identity (currently “My Store”); confirm contact-form notification routing and support/social URLs; create and assign the FAQ/About/Contact pages and approved content; configure real collection filters; and run product/cart/collection/checkout-entry checks against the retained unpublished theme before the next release.
