# Avyasa catalogue onboarding handover

**Purpose:** collect owner-approved product, collection, image, and store-content inputs for a future Shopify import and storefront review.

**Current state:** all provided CSVs are blank templates. No products, collections, pages, policies, or live-theme changes were made for this handover. Do not import a completed file until its data has been reviewed and approved.

## Handover files

| File | What to fill in | Format |
| --- | --- | --- |
| [`avyasa-products-import-template.csv`](avyasa-products-import-template.csv) | Approved product and variant rows for Shopify product import | Shopify product CSV; header-only until the owner fills it |
| [`avyasa-collection-planning-template.csv`](avyasa-collection-planning-template.csv) | Collection plan, membership, sort and merchandising placement | Planning sheet only; it is not a Shopify import file |
| [`CONTENT-REQUIREMENTS.md`](CONTENT-REQUIREMENTS.md) | Customer support, shipping, returns, legal, jewellery and store-identity inputs | Checklist |

## Product CSV instructions

The product CSV header was checked against Shopify's current product CSV documentation on 14 December 2026. Each Shopify-native header in the template uses Shopify's supported spelling, including `URL handle`, `Product category`, `Barcodes`, `Published on online store`, `Status`, the three option groups, price/inventory/shipping fields, and the product-image fields. The three `... (product.metafields.custom....)` columns are Shopify's documented product-metafield header pattern, not standard native product fields. Shopify's full format contains additional optional columns; this template intentionally includes the fields requested for Avyasa rather than every possible Shopify column. See [Shopify product CSV documentation](https://help.shopify.com/en/manual/products/import-export/using-csv).

### Fill the columns

- **Product identity and copy:** `Title`, `URL handle`, `Description`, `Vendor`, `Product category`, `Type`, and `Tags`. Use a unique handle with letters, numbers, and dashes and no spaces. Select `Product category` from Shopify's Standard Product Taxonomy. `Type` is a merchant-defined grouping. Separate multiple tags with commas and keep the whole tag cell correctly quoted by the spreadsheet app.
- **Collection:** `Collection` accepts one collection name per product in a product CSV import. It can create a collection when the name doesn't match, so only use it after the collection name is approved and exact. Use the planning sheet for products that belong to multiple collections and add the rest through Shopify collection membership tools.
- **Availability:** set `Status` to `draft` and `Published on online store` to `false` for staging (details below). Shopify requires a value for `Status` when that header is included.
- **SKU and options:** SKU, barcode, and option values describe a **variant**, so put the relevant values on each variant row. Shopify supports up to three option groups. Keep option names and values consistent across all variants of one product. For a product with no merchandising options, use Shopify's documented default option convention. Do not casually change option values on existing products: Shopify warns that this can replace variant IDs.
- **Price, stock and shipping:** enter owner-approved numeric prices without a currency symbol; confirm the store currency separately. Only enter a compare-at price when an owner has approved the real former price. Inventory quantity in this template is appropriate only for a single-location store; use Shopify's location-aware inventory workflow for multiple locations. `Weight value (grams)` is shipping weight and is separate from net silver weight. Shopify expects a numeric gram value without a unit or decimal in that column; use the actual shipping weight according to the store's shipping setup, not an estimate. `Weight unit for display` accepts `g`, `kg`, `lb`, or `oz`.
- **Product images:** `Product image URL` is for product media; use ascending `Image position` values starting at `1`. `Variant image URL` links a particular image to a variant. Each image needs a concise, accurate `Image alt text`. Use only images with rights to use them and public HTTPS URLs when importing by CSV.
- **Product metafields:** use the three custom columns only after the store has matching metafield definitions (see below). Do not put option-specific values into these product-level fields.

### Product rows and variant rows

For a simple product, use its first row for product information and its default variant. For products with variants, use the first row for product-level information and one variant; each additional variant gets a row with the same `URL handle` and its own SKU, option values, price, inventory, weight, and variant image as applicable. Shopify's documented CSV layout leaves product-level fields such as title, description, vendor, and tags blank on later variant rows. Put `Status=draft` and `Published on online store=false` on the first row for each product. For more product images, add one row per extra image, repeat the product handle, and fill the image fields. Keep each product's rows together and do not sort the completed CSV by an unrelated column, which can detach variant or image rows from their product.

**EXAMPLE ONLY — NOT REAL PRODUCT DATA — DO NOT IMPORT.** This deliberately invalid placeholder shows the row relationship only:

```text
Title: EXAMPLE ONLY — replace with owner-approved title
URL handle: example-only-do-not-import
SKU: EXAMPLE-DO-NOT-IMPORT
Option1 name: EXAMPLE OPTION — replace with approved option name
Option1 value: EXAMPLE VALUE — replace with approved variant value
Price: [leave blank; no example price]
```

The template itself remains header-only. Do not copy the placeholder above into it.

## Metafield definitions and scope

The product CSV contains these custom metafield headers:

| CSV header | Namespace and key | Before import |
| --- | --- | --- |
| `Purity (product.metafields.custom.purity)` | `custom.purity` | Create/confirm a **Product** definition and agree the type and approved value convention with the owner. |
| `Metal colour (product.metafields.custom.metal_colour)` | `custom.metal_colour` | Create/confirm a **Product** definition and decide whether one value or a controlled list is needed. |
| `Net silver weight (g) (product.metafields.custom.net_silver_weight_g)` | `custom.net_silver_weight_g` | Create/confirm a **Product** definition with an agreed numeric/weight type and gram-unit convention. |

For predictable typed imports, definitions should exist before these columns are populated. Match namespace, key, owner-approved type, and unit to the Shopify definition exactly; validate representative values in Shopify's import preview. The CSV importer supports product metafields, but the correct value format depends on each definition's type. Do not invent purity or weight values.

A **product-level metafield** is one value attached to the product as a whole. Use it only when that fact is the same for every variant. A **variant-level metafield** belongs to one specific variant, such as a size-specific weight. Shopify's product CSV format supports product metafields, not variant metafields. If the value differs by variant, do not squeeze it into a product metafield: create the approved variant definition and populate it separately in Shopify Admin's variant bulk editor or through an approved API workflow. Confirm the chosen workflow and verify the result before using the value in storefront copy or filters.

## Collection planning CSV instructions

This file is a planning aid, not an import format. Fill one row per proposed collection:

- `Collection name` and `Collection handle`: owner-approved customer-facing name and URL handle.
- `Collection type`: choose `manual` or `automated`. For automated collections, specify the intended Shopify conditions in `Rule criteria`; do not guess the rule from a title.
- `Description`, `Collection image URL`, and `Image alt text`: approved copy and licensed, accessible media.
- `Product handles (semicolon-separated)`: list approved product handles for manual membership. Confirm every handle matches the product CSV exactly. For an automated collection, document membership logic in `Rule criteria` instead.
- `Sorting preference`: record an approved Shopify collection sort choice, such as manual, best-selling, title, price, or newest, as appropriate to the merchant's actual merchandising plan. Do not claim sales-based ordering before sales data exists.
- `Storefront filters needed`, `Homepage placement`, and `Menu placement`: record requested placements and filters for review; these do not automatically configure the theme or Shopify menus.
- `Owner approval status`: leave pending until the owner has reviewed the collection name, copy, image, membership/rules, sort, and placement.

**EXAMPLE ONLY — NOT A REAL COLLECTION — DO NOT IMPORT:** `Collection name = EXAMPLE ONLY — replace with approved name`; `Product handles = example-only-do-not-import`. The actual collection template remains blank.

## Image delivery specifications

### Shopify limits and CSV requirements

- Product and collection images must be at most **5000 × 5000 px / 25 megapixels** and **smaller than 20 MB** per image. Shopify accepts common formats including PNG and JPEG.
- The current Avyasa theme crops primary product, product-card, and category-tile images to **4:5 portrait** frames. For consistent cards, deliver the product's main images in a consistent 4:5 ratio, with the jewellery framed safely inside the crop. This 4:5 ratio is a theme-specific recommendation, not a Shopify upload requirement.
- Shopify product CSV imports accept image URLs, not local file paths. URLs must be public HTTPS links with no login/password gate. A product may have up to 250 images. Shopify recommends image alt text of 125 characters or fewer; its maximum is 512 characters.
- Treat the filename as final before import. Shopify warns that `_thumb`, `_small`, and `_medium` suffixes should not be used and filenames cannot be edited through the CSV import after upload.

### Avyasa delivery recommendations

- Deliver the main product view and useful detail views (for example, clasp, profile, scale, or packaging only where accurate). Do not retouch away material details or add visual claims that the item does not support.
- Recommended working export: **2000 × 2500 px (4:5), sRGB JPEG** for photographic product images; use PNG for transparent artwork where needed. This is a project recommendation for the current theme, not a Shopify-required dimension or format.
- Keep lighting, background, scale, margins, and crop consistent across a collection. Check small details and alt text at mobile size. Provide separate color/size views only when they accurately correspond to the variant.
- Use lowercase ASCII and hyphens. Naming pattern: `{product-handle}-{view}-{variant-or-all}-{sequence}.{jpg|png}`. Example filename **EXAMPLE ONLY — NOT A REAL PRODUCT:** `example-only-do-not-import-front-all-01.jpg`. Keep filenames unique and final; use sequence numbers such as `01`, `02` to preserve intended order.
- In the CSV, add one image per image row, repeat the product handle for extra image rows, number `Image position` from `1`, and set a specific alt text that describes what is visible without unsupported claims.

Shopify's current [product media requirements](https://help.shopify.com/en/manual/products/product-media/product-media-types?lang=en-US) specify the file/dimension limits and note that consistent aspect ratios help collection grids align.

## Content checklist

Complete [`CONTENT-REQUIREMENTS.md`](CONTENT-REQUIREMENTS.md) and attach owner-approved wording for any public-facing field. It covers customer support and Contact routing, shipping/fulfilment, returns/refunds, terms/privacy, jewellery facts, store identity, and social URLs. Leave unknown values blank and mark them as awaiting approval; do not derive customer promises or legal terms from the theme or another retailer.

**EXAMPLE ONLY — NOT STORE INFORMATION:** `Customer support email: [owner to provide]`; `Shipping policy approval: pending`. This is a status example, not an address or policy.

## Pre-import data validation checklist

Review and sign off each point before importing:

- [ ] Product title and description are approved; every material, purity, gemstone, dimension, weight, certification, care, or warranty statement has a verified source.
- [ ] Every product handle is unique, URL-safe, and consistent with collection membership and image naming.
- [ ] Every variant combination is intentional; option names/values are consistent, and every variant has the right SKU, barcode (if available), price, availability, and image mapping. No accidental duplicate options or SKUs.
- [ ] Any product exceeding 50 variants is held for the selector upgrade and high-variant QA; the current theme selector exposes at most the first 50 variants.
- [ ] Prices and currency are confirmed for each variant. Compare-at values are real owner-approved former prices. Automatic silver pricing remains off until the client approves the formula and API provider.
- [ ] Inventory ownership and fulfillment location are confirmed. Use this template's `Inventory quantity` only for single-location stock; prepare a location-aware inventory workflow otherwise.
- [ ] Shipping weight is accurate and separate from net silver weight. Tax and continue-selling choices match the merchant's configured policies.
- [ ] Shopify taxonomy values are valid. Collection names and handles exactly match the approved collection plan. The product CSV can assign only one collection per product; it can also create a collection on a name mismatch.
- [ ] Product metafield definitions exist for each populated custom column, with agreed types and units. A value is at product level only if it is uniform across variants; variant-specific values are assigned separately.
- [ ] Every image URL is public HTTPS and opens without credentials. Images are licensed, under Shopify's size limits, consistent in crop, correctly ordered, accurately mapped, and have useful alt text.
- [ ] All sensitive customer content and store policies have owner-approved text and functioning support routing; no placeholder text or unapproved claims remain.
- [ ] Save the CSV as UTF-8 with LF line endings. Keep the complete rows for each product together. Shopify's product CSV upload limit is 15 MB.
- [ ] Export and retain a current product-data backup before import. Review the Shopify import preview and reported warnings before proceeding.

## Safe Draft staging in Shopify

This handover does **not** import anything. When the owner later approves staging:

1. Back up existing product data and resolve any duplicate handles before preparing the upload.
2. On each product's first row, set `Status` to `draft` and `Published on online store` to `false`. Confirm the Shopify import screen does not publish the new products to sales channels.
3. In Shopify Admin, go to **Products → Import**, upload the completed CSV, and use the preview to verify product counts, variants, images, metafields, and Draft/unpublished state. Do not start the import if the preview does not match the approved sheet.
4. Leave **Overwrite products with matching handles** off unless an owner explicitly approves a reviewed before/after diff. When overwrite is enabled, blank included fields can erase existing values, collection assignment can replace manual memberships, and option changes can replace variant IDs.
5. After the approved import completes, inspect each staged product in Shopify Admin and confirm it remains Draft and unavailable on the Online Store sales channel. Keep it staged until the owner separately approves content, price, stock, policies, and publication.

Shopify warns that an import cannot be canceled after it begins; review the file, backup, and preview first. Draft status and `Published on online store=false` are deliberate safeguards; staging and any later publication are distinct steps. See [Shopify's product import instructions](https://help.shopify.com/en/manual/products/import-export/import-products?Tag=CRM).

## Remaining client inputs and next milestone

The current audit found no products and only an empty Home page collection. The next milestone is to receive the owner-approved product and collection files, licensed image package, content/policy answers, support destination, store currency/location setup, and metafield-definition decisions. Then review the sheet together, stage a small approved set as Draft in the authorized store, and run real product, cart, collection, and checkout-entry validation in the temporary development theme. No catalogue E2E flow can be called complete before those inputs exist.

The current theme's product selector renders variants through a Liquid loop limited to 50 items. Products with more than 50 variants remain a launch blocker until the high-variant picker is implemented and tested. Automatic silver pricing remains disabled pending approved formula and provider.
