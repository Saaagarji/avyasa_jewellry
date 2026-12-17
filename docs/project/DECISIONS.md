# Project decisions and known facts

**Updated:** 14 December 2026

## Recorded decisions

| ID | Decision / fact | Status |
|---|---|---|
| D-001 | `E:\avyasa\avyasa-store-manager` is the effective application/repository root; `E:\avyasa` contains the app and sibling brand kit but has no Git repo. | Confirmed by local inspection. |
| D-002 | The project uses the existing JavaScript Shopify React Router app scaffold for the embedded admin app. | Confirmed; storefront theme is still undecided. |
| D-003 | The app repository is on `main`, has no commits, and now has `origin https://github.com/Saaagarji/avyasa_jewellry.git`. The remote was checked and had no refs at inspection. | Confirmed; no commit or push performed. |
| D-004 | `.env` is ignored and contains expected variable names, but all audited values are empty or placeholders; do not print them. | Confirmed. |
| D-005 | Shopify merchant domain “My Store” is not confirmed to be Avyasa. No connection or install will be attempted until verified. | Blocker. |
| D-006 | Approved brand colors come from the handover: navy `#0e1d44`, ice blue `#d7e7ff`, silver gray `#bfc3c9`, cloud white `#f5f5f5`. | Confirmed from artboard. |
| D-007 | Use Inter for body/UI where suitable; supplied Inter license is OFL. Fontspring files are marked DEMO; no production webfont license has been supplied. | Conditional. |
| D-008 | No product, lifestyle, mockup, or campaign photography was found in the supplied brand folder. | Confirmed. |
| D-009 | Do not copy old project code wholesale; patterns only, after a clean diff/ownership review and Avyasa-specific implementation. | Agreed working rule. |
| D-010 | Silver-rate provider, rate basis, formula, polling interval, stale cutoff, and production activation require client approval. | Pending; no provider selected. |
| D-011 | Use Shopify product, variant, inventory, cart, and checkout as source of truth; an admin app does not replace the storefront theme. | Architecture principle from project brief. |
| D-012 | Do not ask for customer/order scopes in the initial app; there is no feature need yet. | Least-privilege proposal. |
| D-013 | Do not change dependencies until the package-manager workflow is clarified; root has npm lockfile plus a pnpm workspace definition. | Confirmed config ambiguity. |

## Configuration observations, not approved changes

- `shopify.app.toml` contains placeholder `https://example.com` URLs and requests product plus metaobject write scopes.
- `app/shopify.server.js` uses API `2026-07`, `AppDistribution.AppStore`, and `SCOPES` from environment; TOML uses webhook API `2027-01` and events `2026-10`.
- On 14 Dec 2026, Shopify docs show `2026-10` latest stable and `2027-01` release candidate. Version alignment needs an explicit change after implementation timing is known.
- Template app route posts can create a demo product/metaobject. This feature must be disabled/removed before any real store installation.
- A candidate GitHub origin was absent, then safely added after confirming the named remote was empty. No history was overwritten.

## Items requiring decisions

See [Open questions](OPEN-QUESTIONS.md). Record new decisions here with date, owner, consequence, and any superseded item.
