# Silver pricing formula — approval required

**Decision:** exact production formula is pending client approval. This document defines inputs, normalization, and a calculation contract without setting Avyasa’s charge rates, tax treatment, purity rules, rounding, or exceptions.

## Inputs required

| Input | Required definition |
|---|---|
| Source rate | Provider, benchmark/retail basis, base vs tax-inclusive field, market timestamp, fetch timestamp, freshness/confidence. |
| Currency and unit | Source currency, source quantity unit (for example per gram or per kg), target INR-per-gram normalization, FX source if conversion is required. |
| Product facts | Product/variant mapping, net silver weight, purity expressed as a validated fraction or approved provider purity field, units, and effective date. Distinguish gross weight from net silver weight. |
| Workmanship | Making charge type (fixed, per gram, or percent) and value, wastage model and value, other approved charges. |
| Tax | Tax rules/rates, taxable base, source rate tax inclusion/exclusion, rounding and disclosure; confirm with client/accountant. |
| Price policy | Currency precision, customer-facing rounding increments, minimum/maximum changes, manual override, exclusions, and variant/group inheritance. |

## Normalization contract

Convert all rate and weight inputs to INR per gram and grams before arithmetic. Preserve both the original provider response and normalized rate metadata. Convert units with explicit constants and tested boundaries; do not infer product purity or weight from titles, SKU, or category.

When a provider returns separate base, tax, and final amounts, select one approved field. Do not multiply a tax-inclusive rate by GST again. Conversely, a spot quote that excludes Indian taxes must not be treated as retail/tax-inclusive. A stale, missing, malformed, non-INR, or low-confidence rate is a hard stop for production updates.

## Formula template (symbols intentionally unresolved)

Let:

- `R` = normalized approved silver rate per gram on the approved tax basis
- `W` = verified net silver weight in grams
- `P` = approved purity factor
- `M` = approved making-charge amount/model result
- `A` = approved wastage and other charge result
- `T(x)` = approved tax function and taxable base
- `Q(x)` = approved rounding function

The implementation will calculate a price only after the client approves the relationships and parameters, in the form:

```text
silver_component = f(R, W, P)        # purity adjustment and any waste treatment require approval
pre_tax_amount   = g(silver_component, M, A)
tax_amount       = T(pre_tax_amount) # tax base/rate and provider-tax handling require approval
sale_price       = Q(pre_tax_amount + tax_amount)
```

This is an interface contract, not an approved formula. Do not fill in `f`, `g`, `T`, or `Q` with guessed business values.

## Engine behavior

- Pure calculation module with explicit configuration/version; no Shopify or provider calls inside arithmetic.
- Deterministic input/output and validation errors for missing weight/purity, invalid units, stale rates, out-of-range changes, and unsupported variants.
- Per-variant calculation preview with source rate, timestamp, basis, input values, formula version, old price, proposed price, delta, and reason.
- Dry-run default; no production write path until client approval, and require a second explicit activation gate for bulk mutations.
- Price change audit record with old/new amounts, actor, timestamp, source response reference, input snapshot, formula version, Shopify mutation result, and reconciliation state.
- Idempotency key from shop + variant + rate reference + formula version; duplicate job delivery must not repeat or compound changes.
- Manual override is an explicit state with actor/reason/effective period; automated jobs must not silently overwrite it.
- Provider failure or stale data may leave the last published Shopify price in place, but dashboards/previews must label it stale and block new price writes. Do not present stale data as fresh.

## Client approval checklist

- [ ] Benchmark/retail/daily source and provider
- [ ] Rate tax basis and currency/unit
- [ ] Silver purity adjustment method
- [ ] Weight field (net vs gross) and source of truth
- [ ] Making charges, wastage, other charges
- [ ] GST/tax rate and taxable base
- [ ] Rounding and price display
- [ ] Product exclusions and manual override rules
- [ ] Update interval, stale cutoff, maximum allowed price delta
- [ ] Customer-facing explanation and disclosure language

No price changes have been made.
