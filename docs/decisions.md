# ATG Website — Finalized Pre-Development Decisions

Resolves the open items from `website-strategy` (Section 11). Captured here so the decisions survive independently of chat history and can be referenced during build.

## Logo — Resolved

Full asset kit exists at:
`C:\Users\ATG\Desktop\Andreas Technology Group (ATG)\Logo\`

Inventory:
- `Master Logo.svg` / `Master Logo Inverted.svg` — primary horizontal lockup (mark + "ANDREAS TECHNOLOGY GROUP" wordmark)
- `Horizontal Logo SVG.svg` / `Inverted Horizontal Logo SVG.svg`
- `Logo Mark SVG.svg` / `Inverted Logo Mark SVG.svg` — mark only, for tight spaces (nav on mobile, favicon source)
- `Logo Mark {512,1024,2048}x{...}.png` + inverted PNG set — raster fallbacks / social/OG use
- `Alt logo black/white on transparent.png`, `Transparent black/white horizontal logo.png`, `Black on white horizontal logo.png`, `White on black horizontal logo.png`
- `Favicon {16,32,48,64,180}x{...}.svg` — full favicon size set already cut

The mark itself (a square containing a negative-space A/T/G) is a strong fit for the brand doc's logo direction — structural, architectural, no gears/bulbs/circuit-board clichés — and reads cleanly at favicon size since it's built from straight lines and negative space rather than fine detail.

**Action for build phase:** copy the SVG set into `public/logo/` and `public/favicon/` when the Next.js project is scaffolded (not done yet — no code has been written per the approval gate). Use the SVG mark (not PNG) wherever it renders at nav/favicon scale.

## Typeface — Geist

Confirmed. Matches the strategy doc's recommendation and pairs well with the logo's geometric caps wordmark.

## Northern California — Supporting mention, not a centerpiece

Named on **About** and **Contact** only. Not in the hero, not in the primary nav, not treated as a filter/gate elsewhere on the site. Homepage and Services/Industries copy stays industry-first so the site doesn't read as geographically exclusive as ATG expands.

## Pricing — Anchor the entry offer, scope the rest

- **Operations Technology Assessment:** display as "Starting at $1,500" on both the Home services section and the Services page.
- **All other services** (Dashboards & Reporting, Workflow Automation, Business Systems, Integrations, Technology Advisory, Support & Optimization): "Scoped after discovery" — no ranges published.
- Do not display the Service Catalog's full pricing ranges (e.g. "$5,000–$25,000+") publicly — those stay internal/proposal-stage figures.

## Domain — andreastechgroup.com (Cloudflare)

Domain is registered and managed through Cloudflare. Will be connected to the Next.js deployment **after** the build is complete — no DNS/hosting work needed during development. Flag for later: confirm hosting target (Vercel is the natural fit given the stated stack) so the Cloudflare DNS records can be set once at connection time rather than reconfigured.

## Status

All four open items from the strategy document are now resolved. Nothing is blocking component architecture, wireframes, or the start of the build.

---

## Addendum — Visual language: no stock photography, ever (ratified during post-launch design pass)

Raised as an open question during a homepage "depth pass" (accent color, contrast, dashboard realism) and explicitly confirmed by the client:

> Continue avoiding stock photography. Use dashboards, process diagrams, system maps, reporting interfaces, workflow visualizations, and operational artifacts as the primary visual language until real client work exists that can be photographed or documented.

This is now a standing rule, not a launch-phase placeholder — it doesn't expire when the site "matures." Applies to every current and future page:

- **Primary visual language:** illustrative dashboards (`OperationalSnapshot`), process/workflow diagrams, system maps, reporting interfaces — all clearly built as UI artifacts, not disguised as real screenshots. `OperationalSnapshot` is deliberately dark-mode-styled specifically to read as a credible product screenshot without needing real photography.
- **Never:** generic stock photography of warehouses, "people pointing at laptops," or any imagery implying client work that hasn't happened. This was rejected once already in the original strategy doc (§05, Visual Direction) for exactly this reason — it undercuts the "we don't fake credibility" positioning that runs through the whole brand.
- **When this changes:** once ATG has real client engagements, real site photography and real dashboard screenshots become available and should be introduced then — per the strategy doc's original Phase 2 plan. Until that day, don't reach for stock photography as a shortcut, even under pressure to make a page "feel more real."
