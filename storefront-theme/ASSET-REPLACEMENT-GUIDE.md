# Asset replacement guide

This guide explains how images and video get onto the AVYASA storefront, and how to swap them without code.

## How images resolve, in priority order

Every image slot in a section resolves in this order:

1. **The image picker** (or **video** setting), set in Theme Editor → section → *Image*. This always wins. Use it for anything new.
2. **Bundled fallback.** The section's *Bundled image file* text setting (`image_asset`, `image_asset_2`, `poster_asset`) names a file in `assets/`, such as `av-ahsaas-hero-green-drop-set.jpg`. `snippets/responsive-image.liquid` serves that file with a responsive `srcset`.
3. **Placeholder.** If neither is set, `snippets/placeholder-art.liquid` draws the navy gradient with the AVYASA logo. The layout never breaks.

Collection banners have one extra fallback step. The collection image in Shopify Admin wins first. After that come the section's *Banner image*, the `banner_map` lines (`handle=asset-file.jpg`) in the collection template, and finally the placeholder.

## Replacing an image

1. Open Theme Editor, then the template (Home, Collection: Ahsaas, and so on), then the section.
2. Click **Select image** and upload it, or choose it from Files.
3. Fill in **Image alt text**. Describe the piece plainly, for example "Green drop necklace and earring set".
4. Save. The bundled fallback stays in place, unused, until you clear the picker.

### Recommended sizes

| Slot | Ratio | Minimum width |
|---|---|---|
| Hero (desktop) | 16:9 or wider | 2400 px |
| Hero (mobile image) | 4:5 | 1200 px |
| Edit feature | 4:5 | 1600 px |
| Category tile | 4:5 | 900 px |
| Product photos | 1:1 or 4:5, all images the same ratio | 2000 px |
| Video | Vertical 9:16 MP4, H.264, muted, under 4 MB, 3–8 s | 1080 px |

## Video

The poster stills ship as `av-avyasa-film-*-still.jpg`. The MP4s are in `media/avyasa/Video/`. Upload them to **Content → Files**, then pick them in Home → *Films* → each film block → *Video*. Videos are muted, play inline, and pause when off-screen or when the user prefers reduced motion. Each video has a pause toggle.

## Logos

- `assets/avyasa-logo-navy.png` is used in the header.
- `assets/avyasa-logo-white.png` is used in the footer and placeholders.

Both are recoloured from the brand-kit TM logo with the shapes unchanged. To use a different logo, set *Theme settings → Brand → Logo*, and adjust *Logo height*.

## AI imagery policy

No AI-generated imagery is used. Product photographs must never be AI-generated or materially altered. If AVYASA later adds AI-made **mood or background** imagery, which must never depict a product, name the file `av-ai-*.jpg` and list it in the table below with the tool, prompt and date.

| File | Tool | Purpose | Date |
|---|---|---|---|
| None | | | |

## Bundled assets currently shipped

There are 24 `av-*.jpg` files: Ahsaas ×5, Category ×5, Editorial ×3, Homepage ×2, Italian Edit ×4, Shaadi Edit ×5, and film stills ×3 (listed separately). They are mapped to their sources in `docs/assets/DRIVE-ASSET-INVENTORY.md`. A bundled file can be removed once every section that names it uses a picker instead. Search the `templates/` folder for the file name first.
