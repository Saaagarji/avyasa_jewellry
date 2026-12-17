# Shopify API scopes

**Reviewed:** 14 December 2026. Scope selection is pending confirmation of the actual Avyasa merchant store and the app’s approved feature set. Shopify grants scopes only after installation/merchant approval; declaration is not a grant.

## Current scaffold request

`shopify.app.toml` requests:

```toml
scopes = "write_products,write_metaobjects,write_metaobject_definitions"
```

The app’s server config instead reads `process.env.SCOPES`. No values are present in the process environment observed during the audit, and all three `.env` keys inspected were empty/placeholders. Align one source of truth before development installation.

`write_products` supports product/variant mutations such as the scaffold’s price update demo and also permits product reads. `write_metaobjects` and `write_metaobject_definitions` are template-example permissions; no Avyasa feature presently requires them. The stock landing route also creates a demo product and writes a demo metaobject when submitted. Remove/disable that operation before installing on a real merchant store.

## Least-privilege proposal

| Permission | Recommendation | Purpose / condition |
|---|---|---|
| `read_products` | Request only if the app reads catalogue data without writing products. | Product/variant/collection discovery for admin features. If `write_products` is approved, Shopify documents that a write scope includes read access; do not request both redundantly. |
| `write_products` | Conditional; likely required only if the approved admin app updates product or variant price/metafields. | Price update feature; require dry-run and explicit write confirmation. Storefront browsing does not need an Admin API product-write scope. |
| `read_inventory` / `write_inventory` | Do not request initially. | Inventory remains Shopify’s source of truth; no inventory adjustment feature is approved. Revisit only for a demonstrated feature. |
| Metaobject scopes | Remove from initial request. | Add only if approved structured app-owned data cannot be represented with product metafields/settings and a feature requires it. Define exact fields first. |
| Order/customer scopes | Do not request. | No current requirement needs access to customer PII or order records. Shopify checkout can remain native without app access to these records. |
| Discount, theme, file/media, fulfillment, payment, customer-data scopes | Do not request initially. | No implemented requirement establishes need. Theme editing is not needed to render a storefront theme. |

Use `write_products` only if product/variant changes are genuinely part of the approved app. If this remains a report/preview tool, begin with `read_products` only. Check the generated access token’s granted scopes at runtime and handle missing scopes without attempting writes.

## Additional controls

- Use Admin GraphQL API from the server through the authenticated Shopify library. Never expose access tokens or provider keys in browser JavaScript.
- Paginate reads, inspect GraphQL `userErrors`, respect cost/throttle metadata, retry only safe transient failures, and make writes idempotent.
- Log an operator, shop, product/variant ID, before/after values, source rate/config version, timestamp, and result for price changes. Do not log credentials or unnecessary customer data.
- Maintain app uninstall and scope-update webhooks. The existing handlers exist in the scaffold; verify registration, webhook versions, session cleanup, and idempotency during implementation.
- If a future public App Store distribution is chosen, assess protected customer data requirements separately. The initial app should not request those scopes by default.

## Official references

- [Shopify API access scopes](https://shopify.dev/docs/api/usage/access-scopes) — Shopify advises requesting only required data; write scopes include corresponding read access, and declared scopes must be approved to take effect.
- [Shopify Admin GraphQL API](https://shopify.dev/docs/api/admin-graphql)
- [Shopify API versioning](https://shopify.dev/docs/api/usage/versioning)
