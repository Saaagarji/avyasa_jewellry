# Silver rate API research

**Checked:** 14 December 2026. Provider docs and plan pages can change. No account, API key, paid service, or production integration was created. This comparison is feasibility research, not a provider selection.

## Comparison

| Topic | Nebula Metals | Metals.Dev |
|---|---|---|
| Relevant endpoint | `GET https://workspace.nebulaapi.com/silver_price` | `GET https://api.metals.dev/v1/metal/spot?metal=silver` or `/v1/latest` |
| Currency/unit | India benchmark and retail rate; silver per gram and kg in INR; retail allows city parameter though docs state same silver rate across cities. | `currency=INR` and `unit` query parameters; response example defaults to USD/toz. Confirm exact unit enum/value and conversion semantics before use. |
| Data framing | India-oriented indicative benchmark/retail calculation, including silver-market premium. Returns base price, 3% GST amount, final price, timestamp, source metadata, confidence, and freshness fields. | Spot feed with spot/bid/ask/low/high/change; currency and unit conversion. Generic spot feed does not by itself represent Indian retail jewellery cost, purity, premium, making charges, or GST. |
| Update/freshness | Dedicated silver endpoint says updated every 10 minutes; credits/freshness guide also says every 10 minutes. Other provider pages/guides have shown conflicting “every minute” or hourly statements. Response includes request time and market verification time; stale status/confidence is documented. Confirm SLA and cadence in writing. | Provider states maximum delay of 60 seconds, including free plan; response includes timestamp. Validate real returned timestamps and exact service meaning in a trial. |
| Authentication | `x-api-key` or bearer authorization header; HTTPS; provider explicitly says server-side only. | `api_key` query parameter in docs. Call server-side over HTTPS; redact query strings from access/error logs and never send key to a browser. |
| Free / paid | Docs currently say 50 free credits; one credit per silver lookup; prepaid packs, no automatic monthly reset, failed 4xx/429/503 requests are not charged; 100 requests/minute with burst/sustained limits documented. Exact pack prices should be checked at approval time. | Free: 100 requests/month, maximum 60-second updates. Current monthly page shows Copper $1.79/2,000, Silver $9.99/10,000, Platinum $19.99/50,000, Palladium $39.99/100,000, Gold $99.99/500,000; paid-plan terms/currency/tax/cancellation need confirmation before spending. |
| Authority/source | Docs describe Indian benchmark/retail inputs and source/confidence metadata. Provider says indicative, not official exchange/association feed. | Docs describe 15+ sources. Authority/exchange prices (including MCX/IBJA) become paid-plan-only effective 1 Jan 2027; those plans are unnecessary if approved spot-based pricing is selected, but their usefulness is a separate decision. |
| Commercial terms | Terms, API service availability, commercial display/redistribution rights, support, retention, and liability need review/confirmation. | Published terms last modified 7 July 2023; confirm commercial display/redistribution, cache, and derived-price rights with provider. |

## Provider-specific notes

### Nebula Metals

The dedicated silver endpoint and its freshness/credits guides are the most India-specific option found. It exposes price per gram and kilogram in INR, tax breakout, `metadata.sources_used`, `confidence`, `price_basis`, and market verification time. Docs describe one national silver benchmark; retail adds a provider-defined retail level and does not vary by city for silver. That is a provider's indicative benchmark, not automatically Avyasa's approved rate or its product formula.

There is an update-cadence conflict across provider pages: endpoint and credits/freshness guides say 10 minutes, while the introduction or public rate page has reported different cadence language. The docs also describe response market time distinct from request timestamp and a stale threshold. Get a written source/cadence/SLA confirmation and validate actual responses before choosing.

Pricing page/docs currently report 50 initial credits and one credit per silver call. A single 10-minute poll continuously would use about 4,320 calls/credits over 30 days, exceeding the trial allowance. A daily rate may be adequate only if the client approves it. A cache and rate schedule are required.

### Metals.Dev

The API provides general spot-rate endpoints and configurable currency/unit, with a timestamp and fields for silver spot and market range. It can provide an INR-normalized silver spot rate, but the docs do not establish that it is an India retail jewellery benchmark. Avyasa would need an approved FX basis if not using provider conversion, an explicit purity factor, tax method, and business charges; none are approved yet.

The pricing page’s paid authority feeds become paid-only from 1 January 2027. The free/paid request quota resets monthly, and exceeding quota disables access after notifications/grace (per current plan description). The public Terms page is old, so get current commercial-use, attribution, caching, retention, and SLA terms before selecting.

## Feasibility recommendation

Carry both providers into a short validation phase after the client confirms rate basis and cadence. Nebula appears more directly aligned to Indian jewellery display; Metals.Dev offers generic silver spot with stated 60-second maximum delay. Neither can be selected solely by “live rate” labels. Compare returned data, sources, tax inclusion, stale behavior, uptime/support, redistribution rights, and total expected request cost under the chosen polling schedule.

## Approval gates before any paid/production use

1. Choose benchmark vs retail vs daily price basis and geography.
2. Choose provider and confirm the current commercial terms, intended use rights, data timestamp/freshness, rate limit, error behavior, and support/SLA.
3. Approve polling interval and stale cutoff; provider cadence documentation currently conflicts for Nebula.
4. Obtain credentials only after the provider is approved; store them server-side and test in a sandbox/dev environment.
5. Approve the calculation, tax interpretation, product-data mapping, rounding, exception and override behavior.
6. Validate product weights/purity and preview representative variants.
7. Run dry-run price previews and reconcile to expected prices.
8. Obtain explicit production activation approval before any Shopify product mutation.

## Sources

- [Nebula silver endpoint](https://metals.nebulaapi.com/docs/silver_price)
- [Nebula silver prices and response fields](https://metals.nebulaapi.com/docs/guides/silver-prices)
- [Nebula data freshness and sources](https://metals.nebulaapi.com/docs/guides/data-freshness)
- [Nebula credits and rate limits](https://metals.nebulaapi.com/docs/guides/credits-and-limits)
- [Nebula authentication](https://metals.nebulaapi.com/docs/guides/authentication)
- [Nebula pricing](https://metals.nebulaapi.com/pricing)
- [Metals.Dev docs](https://metals.dev/docs)
- [Metals.Dev pricing](https://metals.dev/pricing)
- [Metals.Dev Terms of Service](https://metals.dev/policy/terms)
