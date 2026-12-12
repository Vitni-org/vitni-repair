# Weekly guide scout

Vitni's Cloudflare Worker uses a Cron Trigger to start one durable guide-scout Workflow every Monday at 08:00 UTC, with concurrency limited to one run. Each run researches one repair intent, saves a bilingual English/French draft with 3–20 quality-driven written steps, and generates a cover plus images for up to the first 10 steps. The run is limited to 11 generated images total, and guide status always remains `draft`. Workflow logs use Cloudflare's default retention for the account plan. Run and review records are stored in Supabase.

## Research limits

The scout uses OpenAI Responses web search to find qualitative evidence and stores the actual cited HTTPS sources. It does not have Google Search Console credentials, so it must not claim Google query volume, rankings, or traffic figures. Search Console query/impression data can be added after OAuth access is configured.

## Keyword discovery

The scout starts from a built-in list of repair queries. To prioritise a different list, add a `GUIDE_SCOUT_KEYWORDS` text binding in the Worker's `env` block in [cloudflare.config.ts](../cloudflare.config.ts), for example `GUIDE_SCOUT_KEYWORDS: bindings.text("drawer won’t close, lunettes qui glissent")`. Separate phrases with commas or newlines. The scout considers up to 12 distinct phrases per run.

It filters exact matches against saved guides, the local catalog, the new bilingual editorial topics and recent completed research. It asks web search to check related English and French symptom queries and common follow-up questions, then selects one uncovered intent. If the seeds are exhausted or none produces a suitable topic, it broadens discovery. wikiHow, iFixit and public search signals help identify topics. Manufacturer guidance and other authoritative sources support the procedure. The run log stores the chosen keyword, related phrases and qualitative evidence for editorial review.

The scout prefers general, beginner-friendly repairs and skips duplicate, highly specific, unsafe, or insufficiently sourced topics. It must not invent exact part dimensions, retailer stock, products, prices, or purchase links. Step count follows the complete safe procedure; the 20-step ceiling bounds text output but is never a target. Guides with more than 10 steps keep all written instructions while only their first 10 steps are illustrated. OpenAI search and image generation consume the configured API account; the weekly schedule, one-topic limit, and 11-image cap (cover included) bound each run.

## Required setup

Apply `supabase/migrations/20261028000000_add_weekly_guide_scout.sql` before enabling the scheduled Workflow. The deployed `repairlens` Worker must have these server-only secrets:

- `OPENAI_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

The existing `guide-localizations` table and private `guide-illustrations` Storage bucket must also be available. Do not put service keys in public `NEXT_PUBLIC_*` variables.

## Review and publish

1. In Supabase Studio, open `guide_scout_runs` and filter `status = drafted`.
2. Read the topic, target keyword, qualitative demand note, and run result. The guide links back through its `scout_run_id`.
3. Inspect the matching `guides` row (same `scout_run_id`), its `guide_steps`, French `guide_localizations`, and all rows in `guide_research_sources` for the same `run_id`.
4. Check that the cited sources support the steps, the EN/FR instructions agree, images show the described action, compatibility is not guessed, and safety advice is sound.
5. Only after that review, change the guide's `status` from `draft` to `published`. The public guide detail page then displays its cited sources.

Runs with `skipped` did not create a guide. Runs with `failed` need investigation; a partially written guide remains a private draft and is never published automatically.
