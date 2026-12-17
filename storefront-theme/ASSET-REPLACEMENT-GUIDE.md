# Avyasa storefront asset guide

The theme uses the supplied Avyasa wordmark and a restrained, abstract navy/ice/silver treatment when campaign photography is not available. The abstract frames are decorative placeholders, not product photography. Replace image settings with licensed, owner-approved assets before launch.

## Theme Editor image settings

| Placement | Theme Editor location | Suggested source size | Crop |
| --- | --- | ---: | --- |
| Home hero | Home page → Editorial hero → Image | 2400 × 1200 px | 2:1 landscape; keep subject away from text area |
| Category tiles | Home page → Collection gateway → Collection blocks | 1200 × 1500 px | 4:5 portrait |
| Home editorial panels | Home page → Editorial image and text | 1800 × 2250 px | 4:5 portrait |
| Featured collection products | Product media in Shopify Admin | 2000 × 2500 px | 4:5 portrait, consistent background and framing |
| Collection banner | Collection template → Collection page → Collection banner image | 2200 × 900 px | Wide landscape |
| About page | About page template → About page → Approved brand image | 2000 × 1333 px | 3:2 landscape |
| Social image gallery | Home page → Social image gallery → Social image blocks | 1200 × 1200 px | Square |
| Store favicon | Theme settings → Storefront brand and contact → Favicon | 512 × 512 px | Square, simple mark |

These are Avyasa project recommendations, not Shopify upload limits. Shopify product/collection media supports images up to 5000 × 5000 px / 25 MP and below 20 MB. Prefer optimized WebP or JPEG for photographs; use PNG for transparency only where needed. Keep text and logos out of photographs where practical.

## Product photography sequence

For each approved SKU, deliver consistently framed views with a neutral background:

1. `category-product-handle-01-front.webp`
2. `category-product-handle-02-angle.webp`
3. `category-product-handle-03-detail.webp`
4. `category-product-handle-04-scale.webp` (include only when scale is represented accurately)
5. `category-product-handle-05-packaging.webp` (include only if approved and available)

Use lowercase ASCII, hyphens, a stable Shopify handle, and a two-digit sequence. Keep the same view order for each product. Provide accurate alt text describing the visible image. Do not use lifestyle scale or packaging images that imply unverified dimensions or inclusions.

For campaign assets, use descriptive names such as `hero-homepage-desktop-01.webp`, `editorial-our-story-01.webp`, and `collection-rings-banner-01.webp`. If mobile-specific campaign art is supplied, name it `hero-homepage-mobile-01.webp` and add a separate image setting only after a specific art-direction need is confirmed.

## Current replaceable placeholders

- **Home hero:** CSS geometry on the navy field when no hero image is selected. It does not depict a jewellery item.
- **Editorial and About panels:** CSS geometry with a visible Theme Editor placeholder label when no image is selected.
- **Category tiles:** abstract panel appears only after a collection or a titled image block is configured.
- **Product card, product gallery and cart line:** neutral empty-image treatment; no generated or sample product is shown.
- **Collection banner:** branded navy/ice gradient when the collection has no image.
- **Social gallery:** hidden until real social images are added as blocks.
- **Featured product/collection sections:** hidden until an actual Shopify collection with products is selected.

Use the image picker on each section or add product media through Shopify Admin. Supply alt text in the image's Shopify media record or the section setting. Remove any placeholder label from the Theme Editor only after adding the replacement image.

## Supplied identity assets and type

- Keep `assets/avyasa-wordmark.png` as the supplied transparent Avyasa wordmark; do not redraw or stretch it.
- `assets/inter-variable.ttf` is the supplied Inter variable font. `assets/OFL-Inter.txt` carries its SIL Open Font License notice.
- The brand board references a Fontspring Demo face for display headings. This repository does not contain a confirmed commercial license, so headings currently use the system serif stack. Use that display font only after the owner supplies a valid webfont license.
- Approved palette: Navy `#0e1d44`, Ice Blue `#d7e7ff`, Silver Gray `#bfc3c9`, Cloud White `#f5f5f5`.
