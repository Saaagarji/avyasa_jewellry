# Drive asset inventory

**Prepared:** 17 December 2026
**Source:** the Google Drive folders the owner shared in the launch brief (folders F1–F3). The fourth link in the brief (`1mo7OmqZhZTfIiRQeyrasIiuTVQWgpTH`) is not a valid or accessible Drive ID. **The owner needs to re-share it.**

## 1. Where things live

| Location | What it holds | In git? |
|---|---|---|
| `E:\avyasa\drive-source\` | Untouched downloads of the originals (584 MB) | No. Originals are preserved outside the repo and are never edited. |
| `media/avyasa/` | Web derivatives (about 20 MB), organised by use | Yes |
| `media/avyasa/_derivatives.json` | Mapping from each derivative to its source file and the treatment applied | Yes |
| `storefront-theme/assets/av-*.jpg` | Copies of the derivatives that the theme ships as fallbacks | Yes |

### Source counts (`drive-source/`)

| Folder | Files | Notes |
|---|---|---|
| `F1-photos` | 72 | Full-resolution product and editorial photography |
| `F1-video-thumbs`, `F2-video-thumbs`, `F3-thumbs` | 520 | Drive preview thumbnails, used only to review and select content |
| `videos-selected` | 3 | `3S6A0727.MP4`, `IMG_1200.MOV`, `IMG_1258.MOV`, chosen as the strongest short clips |
| `_sheets` | 18 | Contact sheets made for review |

## 2. Treatment rules applied

- EXIF orientation was corrected, crops were centred, and there was at most a mild brightness and contrast lift. Files were saved as JPEG quality 82 with metadata stripped.
- **No AI generation, retouching, background replacement or object edits were made to any product photograph.**
- No AI imagery was created for the storefront. Wherever a real photo was missing, the design uses a branded navy placeholder (`snippets/placeholder-art.liquid`).
- One clip (`3S6A0727`) was filmed sideways. It was rotated 90° (`transpose=2`), which changes orientation only.

## 3. Derivatives and where they are used

| Folder | Files | Used for |
|---|---|---|
| `Homepage/` | `home-hero-bridal-set`, `home-editorial-green-drop-set`, `home-watches-trio` | Hero and editorial split. **`home-watches-trio` is not shipped**, pending the design-IP check (§5). |
| `Category-Banners/` | earrings, necklaces-pendants, bracelets-bangles, brooches, watches | Category tiles and collection banners. Rings, Chains, Anklets and Men's use the placeholder until photos exist. |
| `Ahsaas/` | hero-green-drop-set, chandbali-earrings (+ portrait), green-stone-bangles, jhumka-wide | Ahsaas homepage feature and landing page |
| `Italian-Edit/` | linear-pendant, bangle-pair, enamel-bangles, leopard-brooch | Italian Edit feature and landing page |
| `Shaadi-Edit/` | hero-choker, rani-haar (+ tall), choker-set-wide, kada-pair | Shaadi Edit feature, landing page and Visit section |
| `Editorial/` | bangles-stack, chandbali-wide, elephant-brooch | Editorial mosaic and brooch story |
| `Products/` | 23 images in 5 product groups (§4) | Draft products |
| `Video/` | 3 H.264 MP4s (0.8–2 MB, about 3 s, muted, vertical) plus a poster still for each | Films section. The stills are bundled; the MP4s are uploaded to Shopify Files and picked in the editor. |

## 4. Product groups

Photos were grouped by matching the same piece across several angles. A group was formed only when every frame clearly showed the same item.

| Group | Handle | Images |
|---|---|---|
| P1 | `avyasa-green-drop-necklace-set` | 6 |
| P2 | `avyasa-pearl-drop-jhumka-earrings` | 3 |
| P4 | `avyasa-linear-drop-pendant-set` | 3 |
| P5 | `avyasa-ghungroo-choker-set` | 8 |
| P7 | `avyasa-stone-set-kada-bangles` | 3 |

P3 and P6 were dropped: their frames could not be confirmed to show one single piece.

## 5. Flags for the owner

1. **Footage and photos that show people:** confirm the model or wearer consented to e-commerce and social use.
2. **Watches and some brooches** look close to third-party designs. Confirm AVYASA has the right to sell and advertise them before they are featured; the watch image is held back until then.
3. **The fourth Drive folder** link is invalid. Please re-share it.
4. **Missing photography:** Rings, Chains, Anklets and Men's Jewellery. Also needed: wide (16:9) hero alternatives, and a store or workshop photo for the Visit section.
