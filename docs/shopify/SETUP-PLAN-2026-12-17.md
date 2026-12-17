# Shopify Admin setup plan: awaiting owner confirmation

**Store:** `65utu1-1n.myshopify.com` (avyasajewels.in)
**Tool:** `tools/admin-setup/setup.py`, which uses Shopify CLI store auth. No tokens are stored in the repo.
**Permitted scopes (target):** `write_products`, `write_publications`, `write_online_store_pages`, `write_online_store_navigation`, `write_legal_policies`

Nothing in this plan publishes products or changes a theme. The live theme `194917564715` and all backups stay untouched.

## Steps, in order

| # | Step | Shopify writes | Duplicate protection | Overwrites |
|---|---|---|---|---|
| 1 | `backup` | None (read-only). Saves the store audit, current policy bodies, menus and pages to `docs/shopify/backups/2026-12-17/` | n/a | none |
| 2 | `metafields` | 8 product metafield **definitions** in `custom`: purity, metal_colour, net_silver_weight_g, stone_type, dimensions, care_instructions, short_description, silver_pricing_mode. **No values.** | skips existing keys | none |
| 3 | `collections` | 9 category smart collections (rule: product type) + 3 edit smart collections (rule: tag `edit-ahsaas`, `edit-italian` or `edit-shaadi`; template suffix set). Each is published to the Online Store sales channel. | skips existing handles | none |
| 4 | `pages` | Create About (`about`), FAQ (`faq`) and Jewellery Care (`care`), all published. Set the existing Contact page's template to `contact` if it differs. | skips existing handles | Contact template suffix only |
| 5 | `menus` | `main-menu`: Shop (categories and edits) / Ahsaas / Italian Edit / Shaadi Edit / About / Contact. `footer`: help and policy links. `footer-shop`: the 9 categories and all collections. | updates in place by handle | **replaces** the `main-menu` (Home/Catalog/Contact) and `footer` (Search) items, backed up in step 1 |
| 6 | `policies` | Privacy, Terms and Refund & Returns from `docs/policies/html/`. These are a verbatim conversion of the owner's PDF. A word-level comparison with the original DOCX found identical text, apart from titles and line breaks; no clauses are changed or added. **Shipping is not uploaded.** | re-running writes the same text | **replaces** the current default Privacy Policy, backed up in step 1 |
| 7 | `products` | 5 products, **status DRAFT**, 23 photos. They carry only title, description (what the photo shows), type, tags, vendor and SEO. Shopify will give each a default variant at ₹0.00 with untracked stock, which customers cannot see while the product is a Draft. | skips existing handles | none |
| 8 | `readback` | None (read-only). Writes `docs/onboarding/admin-readback.json`, which is then checked field by field. | n/a | none |

## Not done (needs the owner)

- The contact-form recipient stays the current store contact email (the owner's account email, set in Shopify Settings → General) until the owner confirms it.
- The store name stays "My Store" until the owner renames it in Settings → General.
- No prices, purity, weight, stones, stock or SKUs are set.
- The Shipping Policy stays a draft.
- The theme is not published; that needs separate final approval after preview QA.

## After setup

1. Theme Check.
2. Preview QA of `195048505643` at 6 widths, including the new collection, edit and page URLs, and a Draft product through the admin preview.
3. Report the results.
4. Ask for publication approval.
