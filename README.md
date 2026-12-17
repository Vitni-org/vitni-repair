# Vitni

Vitni is a responsive, installable repair guide app. It helps people understand everyday repairs, follow illustrated steps, and find community support when a job needs an extra hand.

## Stack

- Node.js 22
- pnpm 12
- Next.js App Router and React 19
- Tailwind CSS 4
- shadcn/ui components built on Base UI
- Supabase Postgres and Storage for the shared generated guide library
- OpenAI Responses API for repair assessment and image generation

## Run locally

```bash
nvm use
corepack enable
pnpm install
pnpm dev
```

Open [http://localhost:4174](http://localhost:4174). The app works with curated guides without external credentials. Copy `.env.example` to `.env.local` for AI generation and shared guide storage.

## Deploy to Cloudflare Workers

The Cloudflare deployment uses [vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) with Cloudflare's Vite plugin. The existing Next.js dev and build scripts remain available. Cloudflare currently marks vinext as beta, so run the Cloudflare build and preview before publishing changes.

```bash
nvm use
corepack enable
pnpm install
pnpm build:vinext
pnpm exec vite preview
pnpm deploy:vinext
```

Sign in first with `cf auth login`. Before attaching `vitni.cc`, configure the Worker secrets `OPENAI_API_KEY`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` in Cloudflare. Add `PUBLIC_SITE_URL=https://vitni.cc` as a Worker variable. Partner email notifications use Resend: add `RESEND_API_KEY` as a Worker secret and `PARTNER_INQUIRY_FROM_EMAIL` as a Worker variable after verifying the sender domain in Resend. Enquiries continue to be saved in Supabase if email delivery is not configured; the form then offers a direct email fallback. The local `.env` is not uploaded by these commands; never commit secret values. If Supabase isn't configured, the site falls back to its curated guides and generated guides are not saved to the shared library.

## Automatic Cloudflare deployments

The GitHub Actions workflow `.github/workflows/cloudflare-deploy.yml` deploys an isolated Worker Preview for same-repository pull requests (opened, reopened, synchronized or marked ready) and deploys the existing `repairlens` production Worker when commits reach `main`. Fork pull requests do not receive deployment credentials. The preview URL is posted on the pull request after an HTTP and noindex check. Production is smoke-tested at `https://vitni.cc/` and `/sitemap.xml`.

One-time GitHub setup:

1. Under Settings → Environments, create `cloudflare-preview` and `cloudflare-production`. Restrict production deployment branches to `main`.
2. In each environment add a variable `CLOUDFLARE_ACCOUNT_ID` and a secret `CLOUDFLARE_API_TOKEN`. Use separately scoped Cloudflare API tokens authorized to deploy the corresponding Worker / Worker Previews; production may also need permissions for the existing domain and Workflow configuration. Never put tokens in source control.
3. Keep production runtime secrets in Cloudflare. Do not copy production Supabase, OpenAI or Resend credentials to previews. The preview can use curated content without credentials; configure separate staging credentials only when testing integrations.
4. Merge the deployment workflow, verify the first production run and reopen or update an existing same-repository PR to test its preview. Require the preview job and SEO checks through GitHub branch protection for trusted same-repository contributions if desired (fork PRs will need a separate policy).

Preview deployments use Cloudflare's documented `cf previews deploy` command with CLI 1.0.0, installed on demand; the existing production deployment command and locked application dependencies are unchanged. Preview URLs remain public unless protected using Cloudflare Access. Preview HTML receives `X-Robots-Tag: noindex, nofollow`, disables analytics, and does not configure production custom domains or scheduled Workflows.

Use either this GitHub Actions workflow or Cloudflare's native Git integration, not both, to avoid duplicate deployments. If moving to native Workers Builds, reconnect the Cloudflare GitHub app, select this repository and the `main` production branch, enable Worker Previews, and verify both build commands before disabling the Actions workflow. See [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) and [Worker Previews](https://developers.cloudflare.com/workers/previews/).

## Environment

```dotenv
OPENAI_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
PUBLIC_SITE_URL=https://vitni.cc
RESEND_API_KEY=
PARTNER_INQUIRY_FROM_EMAIL="Vitni <partnerships@vitni.cc>"
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

Keep `OPENAI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `RESEND_API_KEY` server-side. Do not use a `NEXT_PUBLIC_` prefix for secrets. `PUBLIC_SITE_URL` sets canonical URLs, sitemap and agent discovery links, and metadata origins. `PARTNER_INQUIRY_FROM_EMAIL` must be an address from a domain verified with Resend. Partner submissions are sent to `miki.lombi+vitni@gmail.com` and saved in the shared Supabase database.

## Google Analytics 4

To enable optional usage analytics, create or choose a GA4 web data stream and put its `G-...` Measurement ID in `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` and your deployment environment, then restart or redeploy. With the variable unset or invalid, the app loads no Google tag and shows no analytics-consent prompt.

Vitni asks visitors to opt in before loading GA4. After opt-in it records sanitized page views and the main repair, guide-search, guide-open, parts-link, and community-help journey. Descriptions, photos, filenames, search text, guide slugs, generated part names, and error text are excluded. See [the tracking plan](docs/analytics/ga4-tracking-plan.md).

In the GA4 property, turn off enhanced-measurement events for page changes based on browser history, outbound clicks, and site search. Vitni sends manual page views with fixed route templates; these automatic events could otherwise include raw query strings or generated part-search text. After configuring your Measurement ID, opt in on the site and use GA4 DebugView to inspect event names and the approved coarse properties.

## Supabase guide library

Run `supabase/migrations/20261024000000_create_guide_library.sql` in the Supabase SQL Editor, then seed the curated set:

```bash
pnpm seed:guides
```

The migration creates the guide, step, and part tables plus the private `guide-illustrations` storage bucket. The server uses the service-role credential; the browser never receives it. Generated descriptions and source photos are not saved. Generalized, safe DIY plans can be published and reused; photo-specific or unsafe results use unlisted share links.

If Supabase credentials are absent, curated guide pages and search remain available locally. AI results are shown with a clear notice that the shared guide library is not connected.

## Commands

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
pnpm format
pnpm seed:guides
```

## Routes

- `/` Vitni home and photo-based repair request
- `/guides/` searchable, paginated repair guide library
- `/guides/[slug]/` individual illustrated repair guides
- `/stories/[slug]/` repair stories and steps taken
- `/repairs/[token]/` private, unlisted generated guides
- `/api/repair-guide` assessment, illustration, deduplication, and Supabase persistence
- `/api/guides` shared guide listing and search
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt` discovery endpoints

Legacy `/guides.html`, `/guide.html?guide=…`, and `/story.html?story=…` links redirect to the App Router URLs.
