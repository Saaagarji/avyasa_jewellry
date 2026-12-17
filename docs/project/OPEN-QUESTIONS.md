# Open questions and client inputs

**Updated:** 14 December 2026. These questions cannot be answered from the supplied local files or public competitor pages.

## Blocking app/storefront setup

1. What is the actual Avyasa Shopify `*.myshopify.com` domain and who owns/administers it? Is the dashboard organization “My Store” the intended merchant?
2. Is the primary deliverable a Shopify Online Store theme, an embedded store-management app, or both? What existing theme/storefront should be used as the base?
3. What is the intended app owner and distribution: custom distribution to one merchant, or public distribution for multiple merchants? No App Store listing is requested at this stage. Shopify notes the distribution selection cannot be changed later.
4. Who can provide access to an isolated Shopify development store and approve the minimum scopes? Do not install on production to validate the scaffold.
5. What Node hosting/domain and durable database should support the admin app and scheduled pricing jobs? The current scaffold uses SQLite and placeholder URLs.
6. Which package manager should own dependency updates? The scaffold contains `package-lock.json`, a `pnpm-workspace.yaml` for extensions, and no `packageManager` field.

## Brand, product, and merchandising

7. Please supply product catalogue export and taxonomy: product/variant IDs or handles, titles, SKU, option conventions, availability, collections, prices, and SEO metadata.
8. For each silver product, which fields are verified and authoritative: net silver weight, gross weight, purity, size/dimensions, finish, stones/other components, hallmark/certification, and package contents?
9. Can the designer provide original product/model/campaign photography and web-ready logo exports (SVG/transparent PNG), with usage rights and approved desktop/mobile crops?
10. Should the storefront support Hindi alongside English? Which supplied logo variant is approved for the web header?
11. What exact display serif is intended by the type board, and can a production webfont license be supplied? Inter is covered by the included OFL file.
12. Which collection/category names, “new”/“bestseller” rules, gift ranges, and filters are approved?

## Commercial and customer information

13. What are the approved shipping, delivery ETA, returns/exchange, cancellation, warranty, jewellery-care, payment, COD, customer-support, and contact policies? Which serviceability/shipping provider supplies real ETA data?
14. What is the intended market/currency/tax presentation and business entity/legal content? Who verifies price/tax disclosures?
15. Which promotions are currently approved and under what rules? Provide real reviews only if consent and platform/source are established.

## Silver price automation

16. Should the rate be Indian benchmark, retail board rate, or another named source? Does Avyasa want one national rate or city-specific rate?
17. Which provider should be evaluated/approved, and what are the commercial-use, redistribution, support, and uptime terms?
18. What is the approved rate cadence, stale cutoff, failure behavior, and maximum permitted product-price delta?
19. What is the exact formula for purity, net weight, wastage, making charges, other fees, GST/tax base, display/rounding, product exceptions, and override?
20. Which Shopify products/variants are included/excluded, and should changes require individual, batch, or scheduled approval?

## Analytics and operations

21. Which analytics/consent tools are already approved? The first implementation should remain analytics-ready without adding a paid app/service.
22. Who will maintain catalogue/metafields, approve releases, monitor price jobs, review audit logs, and respond to provider/Shopify failures?
