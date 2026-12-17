# Shopify integration architecture

**Status:** scaffold audited only. No Avyasa store has been connected, installed, or modified.

## Existing app shape

- Repository root: `E:\avyasa\avyasa-store-manager` (the parent `E:\avyasa` is not a Git repository).
- Embedded Shopify app using React Router 7, JavaScript/JSX, Shopify app React Router package, App Bridge, Polaris web components, Prisma 6, SQLite session storage, and Vite.
- Server setup: `app/shopify.server.js` reads `SHOPIFY_API_KEY`, `SHOPIFY_API_SECRET`, `SHOPIFY_APP_URL`, and `SCOPES`, creates Prisma session storage, and declares `AppDistribution.AppStore` with API version July 2026.
- Routes include authenticated admin shell, template product/metaobject demo, login/auth, and app uninstall/scope-update/product-update webhook handlers.
- The sample product route writes a randomly named “Snowboard” and a demo metaobject on POST. It is unsafe for Avyasa as a feature and must be removed or isolated before real-store installation.
- Database is SQLite at `prisma/dev.sqlite`, appropriate only as local scaffold/session storage until deployment durability and hosting behavior are selected. The template session model includes access/refresh tokens; protect the database and backups.

## Current connection blockers

- `.env` has names `SHOPIFY_API_KEY`, `SHOPIFY_API_SECRET`, and `SHOPIFY_APP_URL`, but each was empty or placeholder. Values were not printed. The user-provided `SHOPIFY_APP_URL=YOUR_DEVELOPMENT_OR_PRODUCTION_APP_URL` is a placeholder, not a usable URL.
- `shopify.app.toml` uses `application_url = "https://example.com"` and `redirect_urls = ["https://example.com/api/auth"]`. The app template route/auth prefix uses `/auth`, so the callback path appears inconsistent; derive and align the exact callback URI from the selected Shopify package/config before registering it. Do not invent a public URL.
- App code requests API version `2026-07`; current config declares webhooks `2027-01` and events `2026-10`. Shopify listed `2026-10` as latest stable and `2027-01` as release candidate on 14 Dec 2026. Keep production on a stable version and align code, webhooks, and generated types deliberately.
- No store domain, distribution selection, app installation, or public HTTPS deployment URL is confirmed. Shopify organization label “My Store” was not verified as the Avyasa merchant.
- Code uses `AppDistribution.AppStore`, while the stated initial purpose is a merchant-specific connection and no App Store listing is requested. Shopify distribution choice is consequential and cannot be changed after selection; confirm organization, merchant domain, and desired custom/public distribution before locking it.

## Recommended architecture

### Customer-facing store

Use a Shopify Online Store theme (Liquid/Online Store 2.0) or another Shopify-supported storefront architecture after selecting the actual store/theme. Keep products, variants, media, inventory, cart, checkout, and orders in Shopify. Do not treat this embedded admin app as the customer storefront; the React Router app is an admin management surface.

Render real products and collections from Shopify. Use native Shopify cart/checkout. Do not create a separate product database unless a confirmed audit/history requirement cannot be met with Shopify metafields and approved minimal app persistence.

### Admin app

1. Register a development app against a confirmed development store and a real HTTPS tunnel URL from Shopify CLI. Use the official Shopify React Router authentication helpers; the template handles the OAuth/token-exchange path appropriate to its distribution and embedded mode.
2. Authenticate every admin loader/action. Keep client ID/secret and offline access tokens on the server; protect session persistence, rotate secrets if leaked, and never put tokens in URLs or browser bundles.
3. Query Admin GraphQL with explicit version, pagination, cost/error handling, and typed/validated input. Return a preview from a read-only action. Mutations require a deliberate confirmation and narrow product selection.
4. On price updates, read current price and approved pricing inputs, calculate a preview, compare it to Shopify’s current value, and write only if the submitted confirmation and policy allow. Record a durable audit row/snapshot with before/after, rate source/time, formula version, actor, and result. Use idempotency/reconciliation to avoid duplicate/conflicting updates.
5. Keep webhook processing authenticated, idempotent, fast, and observable. Uninstall clears sessions and associated app data per retention policy; scope updates reconcile stored scope metadata. Price-update webhooks should not themselves trigger recursive bulk price writes.

### Price provider

Use a server-only adapter with provider-neutral normalized fields: source, metal, purity/basis, currency, unit, value excluding/including tax where provided, source timestamp, fetch timestamp, confidence/freshness, and response id. Cache one fresh rate per defined basis; do not make a provider call for each page view. Preserve last known rate for staff preview only with an explicit stale flag; block production writes on stale/invalid data.

### Deployment and distribution

Select hosting that supports Node/React Router server requests, HTTPS, environment secrets, scheduled tasks or a queue for rate polling, durable relational storage, backups, and logs. The scaffold’s SQLite path needs a production persistence decision before deployment. Set the correct app URL and callback URLs in Shopify config and host; do not use the placeholder domain.

For one client merchant, evaluate Shopify custom distribution. For a broadly distributed product, evaluate public distribution, its app review/listing and customer-data obligations. Shopify's current distribution guide also says custom apps created after 20 November 2026 need an IP allowlist to install outside the developer's organization, and that from 1 January 2027 every custom app needs one for outside-organization installs. Confirm the app's creation date, target store organization, and hosting egress IP requirements before choosing/using this path. No listing, deployment, install, or production activation is authorized in this first run.

## Official references

- [Shopify app authentication](https://shopify.dev/docs/apps/build/authentication-authorization)
- [Shopify distribution overview](https://shopify.dev/docs/apps/launch/distribution)
- [Select a distribution method](https://shopify.dev/docs/apps/launch/distribution/select-distribution-method)
- [Shopify CLI app configuration](https://shopify.dev/docs/apps/build/cli-for-apps/app-configuration)
- [Shopify API versioning](https://shopify.dev/docs/api/usage/versioning)
