# ATG Website — Component Architecture

Defines every reusable component, the content/data contracts behind them, and the project folder structure — before any page gets built. Pages are just compositions of what's listed here; nothing on a page should be a one-off. Built on Next.js (App Router) + TypeScript + Tailwind, per `decisions.md` and `website-strategy`.

## Folder structure

```
app/
  layout.tsx              Root layout — Navbar + Footer + <main>
  page.tsx                Home
  services/page.tsx
  industries/page.tsx
  about/page.tsx
  contact/page.tsx
  solutions/[slug]/page.tsx   Featured Solution detail pages (added post-homepage-review — see below)
  globals.css

components/
  layout/
    Navbar.tsx
    Footer.tsx
    Container.tsx         Max-width + horizontal padding wrapper
    Section.tsx            Vertical rhythm wrapper (bg variant: default | subtle | panel)

  ui/
    Button.tsx             variant: primary | secondary · size: sm | md
    Badge.tsx               Small pill label (industry/service tags)
    CTALink.tsx             Inline text link with arrow ("Learn about the Assessment →")
    Logo.tsx                 Renders mark / horizontal lockup, light/dark aware
    SectionHeader.tsx    Eyebrow + heading + optional lede, used atop nearly every section

  blocks/
    Hero.tsx
    ProblemList.tsx / ProblemItem.tsx
    ServiceCard.tsx           Compact — Home services grid
    ServiceDetailBlock.tsx  Full Problem → Solution → Outcome — Services page
    IndustryCard.tsx           Compact tile — Home industries grid
    IndustryDetailBlock.tsx  Full detail — Industries page
    AOIFTimeline.tsx
    CredibilityList.tsx
    FeaturedSolutionCard.tsx  Illustrative problem/solution vignette (NOT a case study)
    CaseStudyCard.tsx           Real case study template — built now, unused until populated
    OperationalSnapshot.tsx  Illustrative dashboard-preview graphic — hero + solution pages
    IndustryIcon.tsx            Line-art icon per industry slug
    BulletList.tsx              Simple labeled bullet list — solution detail pages
    FounderNote.tsx             Compact founder credibility block, lives inside Why ATG
    CTABanner.tsx
    ContactForm.tsx
    ContactInfoBlock.tsx
    FounderStory.tsx
    ValuesList.tsx

content/                    Typed data, separate from presentation
  services.ts
  industries.ts
  problems.ts
  aoif.ts
  featured-solutions.ts
  solution-examples.ts    Full illustrative solution pages (Problem/Current/Future/Outcomes)
  case-studies.ts            Typed, exported as [] until a real engagement closes

lib/
  types.ts                  Shared interfaces used across content/ and components/
```

Content lives in `content/` as typed data, not hardcoded inside components — this is what lets the real case-study section go from empty to populated later without touching component code, and keeps every card's copy traceable to one source instead of drifting per page.

---

## Layout

### `Navbar`
Logo (horizontal lockup, collapses to mark-only below `md`) · nav links: Services, Industries, About, Contact · primary CTA button ("Schedule a Discovery Call") · mobile: hamburger → full-screen or drawer menu.
Sticky on scroll, background flips from transparent-over-hero to solid on scroll past the hero.

### `Footer`
Mark + wordmark · three link columns (Company: About, Contact · Work: Services, Industries · nothing else — five pages doesn't need a sitemap footer) · both emails via `ContactInfoBlock` in compact mode · tagline ("Technology That Improves Operations.") · copyright line.

### `Container`
```ts
{ children: ReactNode; className?: string }
```
Fixed max-width (align to the strategy doc's ~700–760px reading measure for text-heavy sections, wider for card grids), consistent side padding at each breakpoint.

### `Section`
```ts
{ children: ReactNode; bg?: "default" | "subtle" | "panel"; id?: string }
```
Every homepage section and every page-level block sits in one of these — this is what keeps vertical rhythm consistent instead of each page inventing its own spacing.

---

## UI primitives

### `Button`
```ts
{ children: ReactNode; href?: string; variant: "primary" | "secondary"; size?: "sm" | "md"; onClick?: () => void }
```
Primary = filled charcoal (or accent blue for the single highest-priority CTA per section, never more than one filled button per section). Secondary = outline.

### `Badge`
```ts
{ label: string }
```
Used for industry tags on `IndustryCard`/`IndustryDetailBlock` and category tags on service blocks. Not a status/color-coded system — this is a label, not semantic state.

### `CTALink`
```ts
{ children: ReactNode; href: string }
```
Text + arrow, no button chrome. Used for secondary in-content links (e.g. a `ServiceCard` linking down to its full detail on `/services`).

### `Logo`
```ts
{ variant: "mark" | "horizontal"; theme?: "auto" | "light" | "dark"; className?: string }
```
Wraps the SVG assets in `public/logo/` (see `decisions.md`). `theme="auto"` picks the correct light/dark asset from the page's current theme rather than relying on CSS filters on the artwork.

### `SectionHeader`
```ts
{ eyebrow?: string; heading: string; lede?: string; align?: "left" | "center" }
```
Every major section (Problem, Services, Industries, Why ATG, Featured Solutions on Home; the top of Services/Industries/About/Contact) starts with one of these, so heading treatment never gets reinvented per page.

---

## Content blocks

### `Hero`
```ts
{ headline: string; subhead: string; primaryCta: { label: string; href: string }; secondaryCta?: { label: string; href: string } }
```
Home only. Headline = tagline ("Technology That Improves Operations."). Subhead names the five industries. Graphic slot for one abstract systems/diagram visual (per strategy doc §05) — not a photo.

### `ProblemList` / `ProblemItem`
```ts
// ProblemItem
{ label: string; description: string }
```
Home's Problem section — a grid of 5–6 `ProblemItem`s ("Manual processes," "Spreadsheet dependency," "Reporting delays," "Disconnected systems," "Poor visibility," "Process inconsistency"), sourced from `content/problems.ts`. No icons that read as generic tech-agency clip art — a simple index mark or thin rule per item is enough.

### `ServiceCard`
```ts
{ name: string; oneLiner: string; href: string; flagship?: boolean }
```
Compact card for Home's Services grid. `flagship` (Assessment only) renders visually distinct — per strategy doc, the Assessment has to read as the entry point, not one of six equal options.

### `ServiceDetailBlock`
```ts
{ name: string; problem: string; solution: string; outcome: string; priceNote?: string; flagship?: boolean }
```
Full block for `/services` — one per offer, six total. Always renders Problem → Solution → Outcome in that order (this is a content rule, not just a layout default). `priceNote` renders "Starting at $1,500" for the Assessment and "Scoped after discovery" for everything else, per `decisions.md`.

### `IndustryCard`
```ts
{ name: string; oneLiner: string; href: string }
```
Compact tile, Home's Industries grid → links to the matching anchor on `/industries`.

### `IndustryDetailBlock`
```ts
{ name: string; description: string; patterns: string[] }
```
Full section per industry on `/industries` — `patterns` is the industry-specific operational language pulled from the ICP doc (e.g. for Warehousing: inventory processes, device/documentation workflows), not generic "we serve your industry too" copy.

### `AOIFTimeline`
```ts
{ steps: { label: string; description?: string }[] }  // Discover, Analyze, Design, Implement, Validate, Optimize
```
Home's Why ATG section. Six-step sequence — numbering here is legitimate since it's a real ordered process, not decoration.

### `CredibilityList`
```ts
{ items: { label: string; description?: string }[] }
```
The four pillars (operations-first approach, practical recommendations, long-term partnership, measurable results) — sits alongside `AOIFTimeline` in Why ATG.

### `FeaturedSolutionCard`
```ts
{ scenario: string; problem: string; approach: string; isIllustrative: true }
```
Home's Featured Solutions section at launch. `isIllustrative` is enforced `true` at the type level so this component can never accidentally render as if it were a real client outcome — no company name, no quote, no fabricated metric. Copy is explicitly framed as a scenario ("A distribution team loses hours each week reassembling reports from five spreadsheets"), per strategy doc §08.

### `CaseStudyCard`
```ts
{ clientOverview: string; challenge: string; impact: string; solution: string; results: string; quote?: { text: string; attribution: string } }
```
Matches ATG's real Case Study Framework exactly. Built now, imported from `content/case-studies.ts` which stays an empty typed array until a real engagement closes — the Featured Solutions section should be written to prefer real `CaseStudyCard` entries over `FeaturedSolutionCard` vignettes once any exist, so the swap is a content change, not a rebuild.

### `CTABanner`
```ts
{ heading: string; cta: { label: string; href: string } }
```
Home's closing section ("Let's Improve How Your Business Operates.") — reusable at the bottom of Services/Industries too if those pages want a closing nudge, same component either way.

### `ContactForm`
```ts
{ fields: ("name" | "email" | "company" | "message")[] }
```
`/contact` only.

### `ContactInfoBlock`
```ts
{ compact?: boolean }
```
Renders both addresses with their stated purpose (contact@ = general/form, mehki@ = direct) — pulled from a single source so Footer (compact) and Contact page (full) never drift out of sync.

### `FounderStory` — not built as a component

Speced originally as `{ body: string }`, but the About page's founder section is prose used exactly once — wrapping it in a component would've added a layer with no reuse to justify it. Written directly in `app/about/page.tsx` instead.

### `ValuesList`
```ts
{ values: { name: string; description: string }[] }
```
About page — the five values (Practical Over Impressive, Business First, Simplicity, Integrity, Long-Term Partnership).

---

## Rules that apply across every component above

1. **No fabricated proof, anywhere** — enforced structurally via `FeaturedSolutionCard.isIllustrative` and by never wiring placeholder client names/quotes into `CaseStudyCard` during build.
2. **Problem before solution** — `ServiceDetailBlock` and `FeaturedSolutionCard` both render in that field order; don't let a page template reorder them.
3. **One filled/accent CTA per section** — everything else is `secondary` or a `CTALink`.
4. **Content and presentation stay separate** — nothing in `content/*.ts` should require touching a component to update.

---

## Addendum — `/solutions/[slug]` (added during homepage review, before Services/Industries/About/Contact)

Not in the original five-page sitemap. Added on direction from the homepage v2 review: rather than build Services next, build one complete Featured Solution detail page first, on the reasoning that illustrative solution examples will likely persuade a pre-revenue firm's visitors better than standard consulting-page copy.

- **Route:** `app/solutions/[slug]/page.tsx`, dynamic with `generateStaticParams()` off `content/solution-examples.ts`. `notFound()` for unknown slugs.
- **Content shape:** `SolutionExample` (`lib/types.ts`) — richer than `FeaturedSolution` (adds `currentState[]`, `futureState[]`, `outcomes[]`) but still `isIllustrative: true`, same no-fabrication rule as everything else illustrative.
- **First entry:** `operational-dashboard` — chosen because it extends the hero's `OperationalSnapshot` graphic rather than introducing a new visual thread.
- **Linked from:** the matching homepage Featured Solutions card via `FeaturedSolution.detailSlug` — only that one card links out for now; the other two stay static until they have detail pages too.
- **`/solutions` index — built.** Added once all three homepage example cards had detail pages; three entries was the point where "reachable only from a homepage card" stopped being adequate. Route: `app/solutions/page.tsx`, renders `SolutionCard` per `solutionExamples` entry. Carries the same "not completed client work" disclosure as the homepage section, since it's a new surface listing examples.
  - **Reachable from:** footer Work column ("Examples"), a "See all examples" link under the homepage Examples grid, and the `← All examples` back-link on every detail page (previously pointed at `/#featured-solutions`).
  - **Deliberately not in the primary nav.** The five-page IA is fixed, and a sixth top-level item would demote Services/Industries. Revisit only if examples become a primary conversion path.
- **Backlog, not scoped yet:** a "Typical Engagement" block per solution page (timeline, stakeholders involved, deliverables) — approved as a good idea for a later pass, deliberately deferred so it doesn't hold up getting Services/Industries/About/Contact built. Add a `typicalEngagement?: { timeline, stakeholders[], deliverables[] }` field to `SolutionExample` when it gets built.
