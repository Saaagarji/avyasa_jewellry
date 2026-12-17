# Avyasa brand asset inventory

**Inspected:** 14 December 2026  
**Source folder:** `E:\avyasa\Brandkit Avyasa` (outside the app Git repository)  
**Scope:** recursive file inventory, image dimensions, PDF page review, and visual review of the three exported artboards. AppleDouble `._*` macOS metadata files are excluded from the usable asset count.

## Supplied files

| Relative path | Type / dimensions | Purpose and website suitability | Placement / notes |
|---|---|---|---|
| `Artboard 1.jpg` | JPEG, 3840 × 2160 | Brand presentation board. Reference only; not a campaign photograph. | Archive/reference. Do not crop it into a storefront hero. |
| `Artboard 2.jpg` | JPEG, 3840 × 2160 | Brand identity board with approved colors and wordmark examples. | Reference for color values and logo usage. |
| `Artboard 3.jpg` | JPEG, 3840 × 2160 | Typography board. | Reference for stated type hierarchy; Fontspring files are marked DEMO. |
| `Brandkit Avyasa.pdf` | PDF, 3 pages; each page 1382 × 778 | Consolidated identity handover; pages visually correspond to Artboards 1–3. | Reference only. No embedded product photography was identified. |
| `brandkit.psd` | Layered Photoshop, 25,846,551 bytes | Editable master brand board. | Preserve in source folder; do not commit or flatten over the original. |
| `Logo/avyasa ( TM ) logo_.png` | PNG, 12000 × 12000, RGBA, 9,062,589 bytes | English wordmark lockup. | Candidate site logo after checking visible alpha bounds and intended light/dark version. Use the supplied file unchanged. |
| `Logo/avyasa ( TM ) hindi logo_.png` | PNG, 12000 × 12000, RGBA, 4,913,747 bytes | Hindi wordmark lockup. | Candidate Hindi-language or campaign use; confirm language strategy and logo variant. |
| `Logo/avyasa English _ Hindi logo .psd` | Layered Photoshop, 56,020,456 bytes | Editable combined English/Hindi logo source. | Source master; no vector/SVG export is present. |
| `Font/Inter/Inter-VariableFont_opsz,wght.ttf` | Variable TTF, 874,708 bytes | Inter variable family. | Body/UI option. Inter is licensed under SIL OFL per the included `OFL.txt`; subset and self-host only after performance review. |
| `Font/Inter/Inter-Italic-VariableFont_opsz,wght.ttf` | Variable TTF, 904,532 bytes | Inter italic variable family. | Use only where italic text is needed. |
| `Font/Inter/static/Inter_18pt-*`, `Inter_24pt-*`, `Inter_28pt-*` | Static TTF families; 9 styles per optical-size folder | Static alternatives for browser/font tooling constraints. | The artboard specifically names Inter Medium for body copy. Avoid shipping all weights; choose a small set or the variable file. |
| `Font/Inter/OFL.txt`, `Font/Inter/README.txt` | Text, 4,470 / 3,894 bytes | License and font usage notes. | Keep license notice if font files are copied into the app. |
| `Font/FONTSPRING DEMO_/Fontspring-DEMO-apparel-*.otf` | 10 demo OTF styles | Apparel family candidates. | Do not embed in production while files are marked DEMO and no commercial webfont license is supplied. |
| `Font/FONTSPRING DEMO_/Fontspring-DEMO-appareldisplay-*.otf` | 10 demo OTF styles | Apparel Display family candidates. | Same licensing restriction. The artboard does not unambiguously identify which installed family/weight is the selected serif face. |

The Fontspring directory contains 20 usable `.otf` files plus AppleDouble metadata duplicates. The Inter directory contains two variable font files and static styles in 18pt, 24pt, and 28pt folders. `._*` files are OS metadata, not additional images or font variants.

## What is missing or unclear

- No product photographs, product mockups, campaign/lifestyle photos, website banners, decorative pattern library, or social exports are present. The three JPEGs are guideline boards, not storefront imagery.
- No SVG, EPS, AI, or other vector logo is present. The PNGs are large square canvases; alpha channel presence is confirmed, but visible artwork bounds, background behavior, and whether each logo file is intended for dark or light backgrounds need inspection before responsive export.
- The exact website header logo variant and language strategy are not specified. Confirm English-only or bilingual presentation before adding Hindi navigation/content.
- The typography sheet labels a serif heading direction and “Fontspring Demo”; exact font family/weight and production license remain unresolved. Do not infer that a demo font may be hosted.
- No catalogue, product weight/purity data, price sheet, verified material copy, approved claims, policies, or product-image usage/rights notes are included.

## Git and handling

The handover folder is a sibling of `avyasa-store-manager`, not inside the initialized app repository. It is therefore outside the repository boundary. Keep designer masters there; request permission before copying private source assets into Git. The current app `.gitignore` ignores `.env`, `.env.*`, generated builds, local SQLite files, and Shopify dev state. No secret values were read or recorded.
