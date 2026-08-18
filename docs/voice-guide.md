# ATG Website — Voice Guide

Ratified during a copy review pass on the live site. Applies to every page, present and future — check new copy against this before it ships, the same way layout gets checked against `component-architecture.md`.

## The standing rule

> Every piece of copy should sound like it was written by someone who spent years inside warehouse, distribution, fulfillment, and operational environments. Prioritize clarity over persuasion. Avoid consulting jargon, startup language, and marketing buzzwords.

## The test

After writing a sentence, ask: **would an operations manager actually say this?**

- ❌ "Our innovative framework drives transformational outcomes." — no warehouse manager talks like that.
- ✅ "Most operational problems aren't caused by a lack of effort. They're caused by information being scattered across too many systems." — sounds like an observation from the floor.

## What ATG's voice is

- **Practical** — not visionary, not disruptive, not revolutionary.
- **Operational** — talk about workflows, processes, visibility, accountability, systems, labor, throughput, inventory, reporting.
- **Direct** — short sentences, few buzzwords.
- **Business-first** — technology is the tool, operations is the goal.
- **Experienced** — sound like you've seen the problem before, not like you read about it.

## Words to reach for

operations, workflow, visibility, reporting, inventory, process, systems, accuracy, throughput, manual work, accountability, coordination, data, efficiency, reliability.

## Words to avoid

digital transformation, cutting-edge, revolutionary, next-generation, AI-powered (unless it actually is), synergy, leverage, best-in-class, innovative solutions, industry-leading, world-class, seamless, ecosystem, robust, holistic, empower, unlock, game-changing, disrupt/disruptive.

## Consultant words — not banned, but scrutinize every use

These aren't wrong outright, but they read as words written for the project rather than words a customer would use. Prefer a plainer alternative unless the word is doing real, specific work (e.g. naming the AOIF framework itself).

| Instead of | Prefer |
|---|---|
| Engagement (noun, referring to client work) | Project |
| Methodology | Process |
| Illustrative Scenario / Illustrative Solution | Example, or no label at all if the content speaks for itself |
| Operational Environment | Just describe the actual place/setup — "distribution environments," "the floor," etc. |
| Discovery Process | Just "discovery," or describe what actually happens |

Applied on this pass:
- Removed the "Illustrative Scenario" badge from `FeaturedSolutionCard` entirely — the section-level copy ("these are examples... not completed client work") already carries the disclosure, so a per-card label was redundant *and* the kind of internal-sounding tag a customer wouldn't use. The story itself is the hook.
- "Engagement" → "Project" sitewide (Home, Services, About, AOIF credibility copy).
- "The AOIF Methodology" → "The AOIF Process" (Home, About).
- Solution example page eyebrow: "Illustrative solution — X" → "Example — X". The "not an actual client dashboard" disclaimer under the dashboard graphic stays — that one's load-bearing for honesty, not just style, so it stays even though it's a "consultant-adjacent" word.

## Second pass — full-site audit

Ran after the Services/Industries/About/Contact/solution pages were built. Method: render all nine pages headlessly, extract `document.body.innerText` (what a visitor actually reads — excludes code comments and prop names), and scan against both word lists. Script kept at `scratchpad/shot-tool/audit.js`.

**Word-list result: zero hits sitewide**, both categories. The only source-code matches were internal identifiers (`isIllustrative`, code comments) that never render.

**But the word list missed real problems.** Reading the rendered copy caught consultant language that contains no banned term — concentrated in the `solution` fields of `content/services.ts`, written before this guide existed and never re-checked because nothing tripped the filter:

| Was | Now |
|---|---|
| "Stakeholder interviews, workflow review, and a technology inventory review…" | "We talk to the people doing the work, walk the process end to end, and review the systems you already run…" |
| "KPI development, dashboard design, and data source integration…" | "We agree on which numbers actually matter, connect the systems that hold them, and build one view that updates itself." |
| "Workflow discovery and process mapping, followed by automation design, implementation, and testing." | "We map how the work runs today, then build and test the automation that takes the manual steps out of it." |
| "Discovery workshops and requirements gathering…" | "We work through how your team actually uses the spreadsheet today, then build a real system to replace it…" |
| "Integration planning and system mapping, followed by API-based integration…" | "We map which system holds what, then connect them through their APIs — with error handling so a failed sync raises a flag…" |
| "A current-state assessment and technology roadmap with prioritized initiatives and budget guidance." | "A look at what you're running today, and a plan for what to change, in what order, and roughly what it costs." |
| "Improved visibility, accountability, consistency, and room to scale." | "You can see who did what and when, the process runs the same way every shift, and it holds up as volume grows." |

**Lesson for future audits:** the word list is necessary but not sufficient. Naming consulting *deliverables* ("workshops", "requirements gathering", "current-state assessment") is the failure mode that slips past it. Describe what actually happens instead.

**Kept deliberately:** "Discovery Call" (the real name of ATG's offer, and a term buyers understand) and "Scoped after discovery". The guide flags "Discovery *Process*", not the call itself.

## Third pass — claims and internal names

Two findings that the word lists can't catch, both from reading rendered copy page by page.

**1. "A proven process for operational improvement." → "The same process on every project."**

ATG has no published engagements. "Proven" is a claim it cannot back — the same category of error as a fabricated case study, just easier to miss because it sounds professional. It survived several passes because it came verbatim from the original Notion Website Framework doc and nothing questioned it. The replacement claims *structure* (true and checkable) rather than *proof*. Test to apply: if someone asked "what has it proven?", could you point at something public?

Swept for related unsupportable claims (trusted / leading / expert / certified / guaranteed / years of experience) — the only survivor is "we **aim to become** a trusted technology partner," which is aspirational rather than asserted, and is fine.

**2. "AOIF" removed from all customer-facing copy.**

The six-step process used to be labeled "The AOIF Process". The acronym was never expanded anywhere on the site, and its letters don't map to the steps (Discover, Analyze, Design, Implement, Validate, Optimize), so a prospect had no way to decode it. Textbook internal shorthand on a customer-facing page.

- Homepage label → **"How ATG works"**
- About heading → **"Six steps, followed on every project."**
- The six step names are unchanged — they already explain the process without help.

The site sells ATG, not a framework name. **AOIF survives only as internal identifiers** (`content/aoif.ts`, `AOIFTimeline`, `AoifStep`) with a comment at the top of `content/aoif.ts` warning it must not go back on the page. Verified: zero occurrences of "aoif" in the shipped HTML of all 10 pages.

**Also fixed this pass:** the homepage section eyebrow "The problem" → "What slows operations down" (the former is a pitch-deck label describing how *we* organized the page, not the reader's situation). "THE PROBLEM" is retained on solution pages and cards, where it labels a specific field inside a structured layout rather than naming a section.

## What doesn't change

The no-fabricated-proof rule (`docs/decisions.md`) still governs over voice. If softening a phrase would blur the line between "illustrative example" and "real client work," keep the disclosure even if it's not the punchiest copy. Clarity about what's real beats a cleaner sentence.
