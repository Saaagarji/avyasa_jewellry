# Silver auto-pricing: architecture (NOT ACTIVE)

**Status:** design only. Nothing in the theme, the app or Shopify changes prices automatically. Activation needs the owner's written approval of the formula inputs in [PRICING-FORMULA.md](PRICING-FORMULA.md) and the provider choice in [SILVER-PRICING-RESEARCH.md](SILVER-PRICING-RESEARCH.md).

## Data model (already prepared in Shopify)

These are product metafield definitions in namespace `custom`. They are created empty, with no values written:

| Key | Type | Role in pricing |
|---|---|---|
| `net_silver_weight_g` | number_decimal | `W`, the verified net silver weight |
| `purity` | single_line_text | Validated against an approved list (for example `925`) and mapped to `P` |
| `silver_pricing_mode` | single_line_text | `manual` (default when blank) or `auto`. Only `auto` products would ever be repriced. |

Making charge, wastage and rounding rules are stored in app settings (not in the theme), and they are versioned.

## Flow (proposed)

```
Scheduler (app, e.g. every 6 h)
  -> fetch rate from approved provider -> validate (fresh, INR/g, approved tax basis)
  -> compute candidate price per auto-mode variant (pure function, unit-tested)
  -> guardrails: max % change per run, min/max price, skip if any input missing
  -> DRY RUN report (CSV + admin page) -> owner approves batch
  -> productVariantsBulkUpdate (only approved batch) -> audit log (old, new, rate, formula version)
```

## Safety rules

- Any stale or missing rate, or a failed guardrail, is a hard stop. The store keeps its last prices.
- Products without `silver_pricing_mode = auto` are never touched.
- Every change is logged and reversible from the log.
- The theme only displays the Shopify price. It never calculates prices.
- **The theme never shows a live silver-rate ticker.** One can be added later only with an approved, licensed data source.

## Activation checklist (owner)

1. Choose the provider and accept its licence and cost.
2. Approve the formula: making charge, wastage, GST basis and rounding.
3. Fill weight and purity metafields for the pilot products and set them to `auto`.
4. Review two dry-run reports.
5. Give written approval. Only then switch the scheduler from `dry-run` to `apply`.
