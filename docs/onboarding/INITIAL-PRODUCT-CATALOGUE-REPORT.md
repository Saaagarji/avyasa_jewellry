# Initial product catalogue report

**Prepared:** 17 December 2026
**Status:** **created in Shopify on 17 Dec 2026 as DRAFT** and verified by read-back:

| Product | ID | Photos |
|---|---|---|
| Green Drop Necklace & Earring Set | 15654732824875 | 6 |
| Pearl-Drop Jhumka Earrings | 15654733742379 | 3 |
| Ghungroo Choker Set | 15654738723115 | 8 |
| Linear Drop Pendant Set | 15654741180715 | 3 |
| Stone-Set Kada Bangles | 15654743605547 | 3 |

All have status DRAFT, default variant ₹0.00, no SKU and untracked stock.

## 1. Principles

- Products are built only from the owner's Drive photography (`media/avyasa/Products/`, see `docs/assets/DRIVE-ASSET-INVENTORY.md`).
- **Nothing is invented.** No price, purity, weight, stone type, dimensions, SKU, stock, origin or certification is set.
- Every product is created as **DRAFT**, so customers cannot see or buy it.
- A duplicate check runs first: the script skips any handle that already exists. The 17 Dec audit found 0 products in the store.
- After creation, `readback` writes `docs/onboarding/admin-readback.json` for verification.

## 2. Products

| # | Title | Handle | Product type (sets category collection) | Tags (set edit collection and sub-style) | Images |
|---|---|---|---|---|---|
| P1 | Green Drop Necklace & Earring Set | `avyasa-green-drop-necklace-set` | Necklaces & Pendants | edit-ahsaas, ahsaas, heritage, necklace-set | 6 |
| P2 | Pearl-Drop Jhumka Earrings | `avyasa-pearl-drop-jhumka-earrings` | Earrings | edit-ahsaas, ahsaas, jhumka, earrings | 3 |
| P5 | Ghungroo Choker Set | `avyasa-ghungroo-choker-set` | Necklaces & Pendants | edit-shaadi, shaadi-edit, bridal-sets, choker | 8 |
| P4 | Linear Drop Pendant Set | `avyasa-linear-drop-pendant-set` | Necklaces & Pendants | edit-italian, italian-edit, pendant-set | 3 |
| P7 | Stone-Set Kada Bangles | `avyasa-stone-set-kada-bangles` | Bracelets & Bangles | edit-ahsaas, ahsaas, kada, bangles | 3 |

Every product also carries the tag `draft-needs-specs`, vendor `AVYASA`, an SEO title and description, and descriptive alt text on every image.

Descriptions describe only what the photo shows. Each ends with: *"Purity, weight, stone details, dimensions and price will be confirmed by AVYASA before this piece is published."*

The full specification is in `tools/admin-setup/products.json`.

## 3. How collections pick products up

- **Category collections** are smart collections on product type. For example, Earrings is `TYPE = Earrings`.
- **Edit collections** are smart collections on a tag: `edit-ahsaas`, `edit-italian` or `edit-shaadi`.
- **Sub-style chips** on the edit pages filter by the remaining tags. For example, `/collections/shaadi-edit/bridal-sets`.

## 4. To run (after authorisation)

```bash
shopify store auth -s 65utu1-1n.myshopify.com --scopes "read_products,write_products,read_inventory,read_locations,read_content,write_content,read_online_store_navigation,write_online_store_navigation,read_legal_policies,write_legal_policies,read_files,write_files,read_publications,write_publications,read_online_store_pages,write_online_store_pages,read_themes"
python tools/admin-setup/setup.py backup
python tools/admin-setup/setup.py metafields
AVYASA_THEME_ID=195048505643 python tools/admin-setup/setup.py collections
python tools/admin-setup/setup.py pages menus policies products readback
```

## 5. What the owner must supply before publishing each product

Owner-supplied:

- Price, plus compare-at price if wanted.
- SKU.
- Stock quantity and location.
- Purity, for example 925.
- Net silver weight in grams.
- Stones and materials.
- Dimensions or size options.
- Finish, for example rhodium or gold polish.
- Any certification or hallmark, if genuine.

Then fill the `custom.*` metafields, remove the `draft-needs-specs` tag, and set the status to **Active**.
