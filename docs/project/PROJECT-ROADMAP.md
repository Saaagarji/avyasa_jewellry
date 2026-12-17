# Avyasa implementation roadmap

**Prepared:** 14 December 2026. Estimates are intentionally omitted until the catalogue, theme choice, merchant account, policy inputs, and photo delivery are known.

## Workstreams and gates

| Phase | Workstream | Dependencies / outputs | Exit gate |
|---|---|---|---|
| A | Brand and UX foundation | Inventory/direction reports, licensed fonts/logo exports, approved taxonomy, product photography, competitor findings, page flows. | Client approves identity use, menu, mobile wireframes, content and imagery plan. |
| B | Shopify storefront | Confirm store/theme, choose Shopify Online Store theme/base, implement header/home/collection/search/PDP/cart, responsive design, Shopify native data and checkout. | Development-store review; real products/variants render; mobile and accessibility checks pass. |
| C | Catalogue and merchandising | Product schema, variant option conventions, collections, media, metafields/specs, SEO fields, policies. | Product data owner verifies representative products and merchandising rules. |
| D | Cart and checkout | Shopify cart, quantity/edit/remove, shipping/policy copy, checkout entry. | Development-store end-to-end cart and checkout handoff verified; no custom checkout. |
| E | Custom Shopify app / store management | Confirm app distribution/owner/store, align OAuth/callback/API versions/scopes, secure deployment/database, remove template mutations, build approved admin views. | Correct development store install; scope review; security and API behavior review. |
| F | Silver price automation | Provider approval, credentials, legal use, formula, cadence, product data, storage/audit schema, dry-run preview. | Dry-run reconciliation approved; no production writes until explicit production activation approval. |
| G | SEO and performance | Metadata/structured data, image derivatives, critical CSS/JS, analytics-ready events without paid app, accessibility/performance review. | Technical checks on representative desktop/mobile pages and verified content. |
| H | QA and deployment | Build/type/lint/unit/API/theme/accessibility/SEO/responsive/security/runbook gates; hosting and environment setup. | Client accepts release candidate, domain/policies/payments/shipping verified, explicit deployment approval. |

## Milestone sequence

1. Confirm business inputs and Shopify store ownership/domain. Keep current code and config as an unconnected scaffold.
2. Approve brand asset use, storefront information architecture, content, photography, and licensed typography.
3. Select the storefront theme architecture and separate it from the embedded app. Establish a development-store workflow.
4. Define product/variant/metafield schema; normalize a small approved catalogue sample and confirm all product photos.
5. Build shopping foundation: responsive navigation, collection/search/filter, product card, PDP/variants/gallery, cart and Shopify checkout.
6. Build admin app features only after scope and distribution decisions; remove demo writes; connect to the confirmed development store.
7. Research and validate provider with representative responses; approve pricing formula, test pricing engine, dry-run and reconcile.
8. Conduct content, SEO, accessibility, performance, mobile, API failure/rate-limit, data quality, security, and checkout QA.
9. Prepare deployment and rollback runbooks; obtain explicit client approval; deploy only after the gate.

## Testing gates

- Build, type checking, and linting for application code.
- Unit tests for unit normalization, formula branches, rounding, invalid inputs, stale data, idempotency, and manual overrides.
- API contract tests for provider response and Shopify GraphQL validation/errors, pagination, throttling, retries, and webhook replay.
- Storefront tests for real collection/product data, variants, availability, filters/search, cart operations, checkout handoff, empty/error states.
- Responsive visual review at phone/tablet/desktop; keyboard-only and screen-reader pass; automated accessibility checks.
- SEO metadata, canonical URLs, Product/Breadcrumb structured data validation, image sizing/alt text, performance/LCP/CLS checks.
- Security review of callback validation, secret handling, token storage, session security, log redaction, least privilege, webhook verification.
- Production configuration rehearsal, backup/restore and rollback rehearsal.

No tests were run in this audit turn. Do not report any gate as passed until executed against the completed implementation.

## Risks

- No approved product imagery or product catalogue/specs exist in the brand handover.
- Actual Shopify merchant/store is unidentified; dashboard selection “My Store” is unverified.
- Placeholder app URL and credentials, callback mismatch, app-version mismatch, and distribution uncertainty block app install.
- Storefront architecture/theme is not selected; the current React Router scaffold is an admin app, not an Online Store theme.
- Product pricing formula, provider terms, rate cadence, charge/tax treatment, and override policy are not approved.
- Prior codebases have dirty working trees; copying from them risks stale or domain-specific implementation.
- Shipping/return/payment/discount/support claims and real reviews are not supplied.

## Client inputs required

See `OPEN-QUESTIONS.md`; the critical first decisions are merchant domain/owner, storefront theme/access, catalogue and photography, product facts, policies, font license, app distribution, and price basis/formula.
