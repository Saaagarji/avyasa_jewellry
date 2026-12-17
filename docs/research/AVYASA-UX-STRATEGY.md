# Avyasa UX strategy

**Status:** proposed foundation, pending catalogue and policy confirmation. Indriya is the primary experience reference, adapted for Avyasa's confirmed silver-jewellery positioning and supplied identity. The other three sites are secondary benchmarks; this is not a final design specification.

## Experience principles

1. Let real silver jewellery photography lead. Use the supplied navy, ice blue, silver gray, and cloud white as the supporting identity. Do not use gold styling as a proxy for premium.
2. Reduce time from landing to relevant product: a concise navigation system, clear category entry, search, collection storytelling, and accurate filters.
3. Keep truth at the point of decision. Prices, variants, stock, purity, weight, delivery, returns, and reviews must come from verified Shopify data or approved policies.
4. Make the product page feel editorial while keeping its purchase controls direct and operable.
5. Treat mobile as the primary high-friction path: thumb-sized controls, native scroll, fast images, short filter flows, and a visible but non-obstructive purchase action.

## Proposed information architecture

- Home
- Shop All
- Shop by Category (only confirmed catalogue types; proposed examples include rings, earrings, necklaces/pendants, bracelets/bangles, chains, and anklets)
- Shop by Collection (client-confirmed names only)
- New Arrivals and Bestsellers only when product rules/data support them
- Gifting only if gift-ready range and content exist
- About, Contact, FAQ, jewellery care, and shipping/returns pages only after content/policies are approved
- Search and cart always accessible

Do not publish category names merely because they appear in the brief. Derive menus from actual product types and collection ownership.

## Page strategy

### Home

1. Verified announcement (omit if there is no approved message).
2. Compact navy/white header with a usable mobile drawer, search, and cart count.
3. Campaign hero built from actual Avyasa photography, with a single clear shop action.
4. Shop by category using real collection destinations and product imagery.
5. One or two curated collection/product rails, based on actual catalogue tags.
6. A short brand/craft story when approved copy and photography arrive.
7. Verified service information, then social/newsletter if operational.
8. Full policy/support/footer links.

Prioritize the hero and category gateway; keep the home page from becoming a carousel stack. Every section should direct a shopper to products or answer a real trust question.

### Collections and search

- Use consistent square or portrait product imagery, selected after real photo review. Preserve the product scale/crop; avoid layout shifts with explicit image dimensions/aspect ratios.
- Show product title, actual Shopify price, and a compare-at price only when Shopify reports a genuine lower current price. Keep badges limited to accurate states such as sold out or approved new arrival.
- Filters should follow populated catalogue fields (price, category/type, collection, size, material/purity where verified, availability). Provide clear active-filter chips, result count, reset, sort, and a visible apply/view action on mobile.
- Search should return real products/collections, support useful predictive results and an understandable empty state. Never use placeholder items or example content in production.
- Quick add is appropriate only when product has a single purchasable variant or a clear variant picker. Otherwise open the PDP.

### Product detail

- Gallery first on mobile; split gallery and buy box on desktop. Use actual images and variant-linked media. Provide keyboard-operable thumbnail/slide navigation and zoom that can be dismissed and returns focus.
- Keep title, selected variant, price, stock state, and add-to-cart together. Variant changes must update Shopify variant id, price, availability, URL, and image consistently.
- Render only available data: metal/purity, net/gross weight, dimensions, size guide, care, package contents, certificate/hallmark claims. Use explicit metafield definitions and labels agreed with the client.
- Explain price breakup only after the formula, applicable taxes, source rate, and disclosure language are approved. Do not imply real-time/indicative status without a validated rate feed.
- Add delivery checker only when connected to a genuine serviceability/ETA source. Use the approved shipping/returns policy, not competitor language.
- Use one form as the source for quantity, variant, add-to-cart, and accelerated checkout. Add accordions for secondary information and recommendations after primary product facts.

### Cart and checkout

- Use Shopify cart/checkout as source of truth. The theme can use Shopify's native cart/Ajax APIs; don't create a custom checkout or order system.
- Cart drawer needs line title/variant, quantity control, remove, price/subtotal, clear policy links, and checkout. Ensure keyboard focus management and announcement when quantity/cart changes.
- Empty cart should provide a useful route to shop; no fake free-shipping progress or payment claims.
- Test checkout handoff in a development store only after the correct merchant/store is confirmed.

## Mobile requirements

- Check responsive navigation/drawer, search overlay, filter drawer, product gallery, swatches/size selector, long product text, sticky purchase bar, cart drawer, and modal focus at 360–430 CSS px and a tablet breakpoint.
- Keep a sticky action linked to the existing product form; don't make duplicate forms or duplicate variant state.
- Reserve image dimensions, use appropriately sized CDN images, lazy-load below-fold media, and prioritize the visible hero/LCP image.
- Respect reduced-motion settings; keep animations short and optional. Preserve visible focus, labels, contrast, and screen-reader status updates.

## Merchandising and content gates

No section should ship with fake products, sample reviews, fake discount/urgency, unsupported stock, unverified purity, copied promises, or invented delivery times. Client inputs needed: catalogue and collection map, product media, weight/purity/specification schema, brand/about copy, policies, customer support details, region/currency/tax presentation, and approved promotional messages.
