# Build Task: stripe-subscription-churn-forensics

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: stripe-subscription-churn-forensics
HEADLINE: Analyze why customers cancel Stripe subscriptions
WHAT: Connects Stripe webhooks to analyze cancellation patterns, failed payments, and customer behavior before churn
WHY: SaaS companies lose 5-7% monthly revenue to churn but don't understand the root causes
WHO PAYS: SaaS founders and growth teams
NICHE: saas-analytics
PRICE: $$15/mo

ARCHITECTURE SPEC:
A Next.js app that receives Stripe webhooks to track subscription events, analyzes churn patterns using customer behavior data, and presents insights through interactive dashboards. Uses PostgreSQL to store webhook data and customer timelines, with background jobs processing cancellation analytics.

PLANNED FILES:
- app/api/webhooks/stripe/route.ts
- app/dashboard/page.tsx
- app/dashboard/analytics/page.tsx
- app/dashboard/customers/page.tsx
- components/ChurnAnalytics.tsx
- components/CustomerTimeline.tsx
- components/FailedPaymentInsights.tsx
- lib/stripe-webhook-handler.ts
- lib/churn-analyzer.ts
- lib/database.ts
- prisma/schema.prisma
- app/api/auth/[...nextauth]/route.ts
- app/api/lemonsqueezy/webhook/route.ts
- app/pricing/page.tsx

DEPENDENCIES: next, tailwindcss, stripe, @prisma/client, prisma, next-auth, @lemonsqueezy/lemonsqueezy.js, recharts, date-fns, zod, @radix-ui/react-dialog, @radix-ui/react-select, lucide-react

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/stripe-subscription-churn-forensics
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e3ef2-daf1-77d3-b42a-fcfa12b948d5
--------
user
# Build Task: stripe-subscription-churn-forensics

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: stripe-subscription
Please fix the above errors and regenerate.