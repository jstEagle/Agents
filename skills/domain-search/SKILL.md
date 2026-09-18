---
name: domain-search
description: Find and rank available product domains from brand names, or check hundreds of domains in bulk with live registrar availability and pricing. Use when naming a product that needs a domain, checking a shortlist, or comparing domain options.
---

# Domain search

Use `scripts/domains.mjs` (Node 22+, no dependencies) to check candidates before recommending domains. It deduplicates inputs, calls Vercel's registrar API with two concurrent batches of up to 50, then fetches only available-domain prices with four workers. The TLD catalog is fetched once per run; availability is always fresh. This is a local search utility, not a product scaffold.

## Run

Resolve the script relative to this skill folder. Examples below use its default installation location:

```bash
# Exact brand across 14 selected suffixes, available matches ranked first
node ~/.codex/skills/domain-search/scripts/domains.mjs Sela

# Hundreds of checks across several names, with term-aware budget filters
node ~/.codex/skills/domain-search/scripts/domains.mjs Sela Aside Sotto --variants --max-price 100 --max-renewal 100 --report /tmp/domain-search

# Shortlist: exact domains stay exact; names are expanded
node ~/.codex/skills/domain-search/scripts/domains.mjs --file /tmp/candidates.txt --all --limit 0 --report /tmp/shortlist

# Explore all suffixes sold by Vercel, or set preferences explicitly
node ~/.codex/skills/domain-search/scripts/domains.mjs Sela --tlds all
node ~/.codex/skills/domain-search/scripts/domains.mjs Sela --tlds com,app,so,ai,co --suffixes notes,hq

# Preview candidate generation without network access
node ~/.codex/skills/domain-search/scripts/domains.mjs Sela --variants --dry-run
```

Files accept comma/space/newline-separated entries and `#` comments; `--file -` reads stdin. See `--help` for all options. JSON reports retain every result even when the displayed shortlist is filtered or limited; CSV retains all rows; Markdown shows selected matches. Use a durable user output directory when the results should be retained.

For very large exploratory sweeps, use `--no-prices`, then price a chosen shortlist. Defaults balance speed and rate limits; `--batch-concurrency` (1–4) and `--concurrency` (1–8) are adjustable. Reports include elapsed time. Do not increase concurrency to evade throttling.

Authentication uses `VERCEL_TOKEN` or the existing Vercel CLI login. `VERCEL_GLOBAL_CONFIG` selects a custom CLI config directory; `--team-id` or `VERCEL_TEAM_ID` selects scope. Never print credential files or tokens. If authentication is missing/expired, report the login requirement; do not silently replace registrar checks with DNS guesses. Use the established encrypted environment flow for any newly configured credentials.

## Recommend

- For naming requests, generate a varied shortlist in chat, check names in one batch, then recommend the strongest *available* name/domain pairs. Preserve the user's creative direction. Add further candidate rounds if the initial set is exhausted.
- Start with exact names and ordered suffix preferences. Use `--variants` or custom prefixes/suffixes when helpful; do not bury short exact-name matches under generic `get`/`try` combinations. The score is a transparent heuristic, not a judgment of brand quality.
- Budget filters are USD **per year**, calculated from the full returned term. Show registration total, renewal total, and term length. `.ai` may require two years. Null/missing prices are unknown, never zero; no budget is inferred without stating it.
- State the check time and registrar. `available` means Vercel reports purchasable registration now; `unavailable` means unavailable there, not conclusive proof it is owned. `unsupported` is registrar coverage, and `unknown` is an inconclusive/failed lookup. Never promote either to available.
- The API does not supply a reliable premium/resale classification. Use the exact quote; flag expensive quotes descriptively instead of inventing a premium label. This utility does not search aftermarket listings. A missing website or DNS record is not availability evidence.
- Exit 2 preserves partial results: inspect unknown rows and price errors before claiming completeness. Retry affected inputs after a provider cooldown; do not loop through rate limits. Exit 1 indicates setup, input, or authentication failure.
- Searches do not authorize purchases. This script exposes lookup endpoints only. Recheck selected domains before any separately authorized purchase; availability is time-sensitive and does not establish trademark clearance.

## Maintenance

Official API contracts: [bulk availability](https://vercel.com/docs/rest-api/domains-registrar/get-availability-for-multiple-domains), [domain pricing](https://vercel.com/docs/rest-api/domains-registrar/get-price-data-for-a-domain), [OpenAPI](https://openapi.vercel.sh). Amounts are USD; `years` applies to both purchase and renewal totals (also reflected in Vercel CLI's domain purchase flow). Keep unknowns conservative if the schema changes.

Run behavioral checks with `node --test scripts/domains.test.mjs`. A live run is still needed to verify credentials and provider behavior.
