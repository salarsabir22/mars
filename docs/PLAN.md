# Implementation Plan: MARS Evergreen Garden

## What this is

A static-friendly Next.js App Router site for a Dubai plant grower that sells to the trade. The two products are the 593-line catalogue and the enquiry tool. No backend, no prices, no photos next to plants.

## Constraints we must not break

- Design language is a plant catalogue: flat, ruled, generously spaced, warm paper, forest and lichen, with sun, clay, wadi and bloom accents tied to categories. Mono only for real numbers.
- No shadows, gradients, blur, framer-motion, pill buttons, icons in circles, serif display type.
- No invented business facts. Anything unconfirmed is `[Confirm with MARS]` and logged in `docs/PLACEHOLDERS.md`.
- Enquiries leave the browser through WhatsApp or the user's email app only.
- All counts in the UI are computed from `/data/plants.raw.json`.

## Phases

### Phase 1 - Scaffold

- Next.js App Router, strict TypeScript (`noUncheckedIndexedAccess`), Tailwind with semantic tokens, fonts, theme toggle.
- `src/config/site.ts` as the single source of business details.
- Restyled Radix primitives in `src/components/ui`.
- i18n with next-intl: one English message file, unprefixed URLs (`/catalogue`, not `/en/catalogue`).
- ESLint (core-web-vitals + jsx-a11y), Prettier, Vitest, Playwright, GitHub Actions CI.
- Docs: PLAN, PLACEHOLDERS, DECISIONS.

### Phase 2 - Data pipeline

- `scripts/build-plants.ts` reads `data/plants.raw.json`, writes `src/data/plants.generated.ts` (PLANTS, CATEGORIES, GROUPS) and `docs/DATA-REPORT.md`.
- Rules: stable ids, schedule codes per category, botanical/variant split, common names from parentheticals and the supplied map, native flags by two-word key, specType per category, groupKey with 2+ members only.
- Unit tests for totals, native flags, Hibiscus grouping (10 variants), out-of-order Ixora.

### Phase 3 - Catalogue

- Quiet row hierarchy: botanical name, common name, native word badge, one add control.
- Fuzzy search (MiniSearch) over botanical, common, variant, category, code and synonyms; `/` and Cmd/Ctrl+K focus.
- Filter rail with computed counts, native switch, type filter, group toggle, "only in enquiry".
- URL mirroring of every filter.
- Paginated results (24 a page, `?page=` mirrored) in two views: cards by default, a schedule table with group rows and a single Add/Qty control.
- A page per species at `/catalogue/<slug>`: every line with its add control, category and native group, merged spellings, same-category links, previous and next, JSON-LD, sitemap entry.

### Phase 4 - Enquiry tool

- Zustand store with localStorage persistence, cross-tab sync, undo snapshots.
- Three-step panel: plants with spec fields, details form (react-hook-form + zod), review and send.
- WhatsApp and mailto composition, copy, CSV download, print stylesheet.
- Mobile full-screen sheet with sticky bottom bar.

### Phase 5 - BOQ import

- Paste dialog, CSV/XLSX drop, fuzzy matching, review table with confidence, custom-plant fallback.

### Phase 6 - Site furniture

- Nav, plain page openings, rule-bounded footer, lichen native bands. No drawing-sheet metadata.

### Phase 7 - Pages and SEO

- Home, Catalogue, UAE Native, Trade, Feature Plants, About, Projects, Contact, 404.
- Metadata, JSON-LD, sitemap, robots, OG images, hreflang.

### Phase 8 - QA

- axe-core in both themes, keyboard and mobile e2e, contrast test, `QA-CHECKLIST.md`, `PHOTO-GUIDE.md`.

## Definition of done

`npm run typecheck`, `npm run lint`, `npm test`, `npm run build` and `npm run test:e2e` pass, the acceptance checklist in the brief is verified item by item, and every unconfirmed fact appears in `docs/PLACEHOLDERS.md`.
