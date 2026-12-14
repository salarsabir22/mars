# Decisions

Why this build works the way it does. Each entry records what we chose, what we
rejected, and what would have to change for the decision to be revisited.

## Data

### The typed catalogue is generated, never edited

`data/plants.raw.json` is the client's file. `scripts/build-plants.ts` derives
`src/data/plants.generated.ts` from it: slugs, internal schedule codes (kept for
traceability, never printed on the site), `isNative`, `specType`, `groupKey`,
variant detection and the facet counts.

Rejected: hand-editing the generated file to fix a name. Any hand edit survives
exactly one `npm run build:data`. `predev` and `prebuild` both run it, so the
generated file is always current.

### `isNative` is derived, not typed

A line is native if it appears in the "Indigenous Plants of UAE" category.
Species that also appear in a general category (Sesuvium portulacastrum, for
example) are flagged native by botanical match, and the native page de-duplicates
by botanical name so the same species is never counted twice.

Rejected: a hand-maintained list of native species. It drifts the moment the
client adds a line.

### Native groupings are a botanical classification

The client records native status, not habit. The `/uae-native` page therefore
groups by genus: `src/data/native-groups.ts` lists the genera that are grasses,
salt-flat halophytes and tree-forming. Everything else is a shrub or herb. The
page says so in one line ("Groupings are a working classification for
specification") and `PLACEHOLDERS.md` flags it for review.

Rejected: putting the grouping into the raw data. That would invent client data.

## Catalogue

### The URL is the filter state

`?q=&cat=&native=&type=&group=&only=&sort=&view=&density=&page=` mirrors every
filter exactly as the brief specifies. Updates go through
`history.replaceState`, not a route navigation, so filtering never triggers a
server round trip and never scrolls the page.

Rejected: `useRouter().replace` for each keystroke. It re-renders the server
component and moves focus.

### Variant groups collapse, except while searching

Families such as Bougainvillea collapse into one row with a count. While a search
is active, grouping is bypassed and individual lines are shown, so a search for a
cultivar name can never hide its own match inside a closed group. Grouping
returns the moment the query is cleared.

### Relevance ranks only when it is meaningful

With no query, the default sort is A to Z by botanical name. With a query, the
MiniSearch score ranks first and the chosen sort breaks ties. Choosing "Native
first" or "A to Z" explicitly overrides relevance, because a user who picks a
sort has asked for it.

### The list is paginated, and the page is in the URL

Twenty-four rows a page, both views, `?page=` mirrored like every other filter.
A reader always knows where they are and that there is an end; the page itself
scrolls once, instead of a scroll container nested inside a scrolling page.
`pageWindow` prints the first page, the last and the current one with a
neighbour either side and elides the rest; below `sm` the numbers give way to
"Page 3 of 25". Any filter change goes back to page one, because a narrowed
list has fewer pages and page 9 of a new list reads as an empty result. A stale
`?page=99` is clamped to the last page rather than blanked.

Rejected: the virtualised list. It hid how much catalogue there was, put a
second scrollbar inside the page, and needed a roving tab index that fought the
browser's focus order for no visible gain at this size. With 24 rows a page,
plain markup and plain Tab order are enough.

### One scrollbar, on the document

The shell is 1680 px wide and the three columns are ordinary flow: no
`position: sticky`, no `max-height`, no inner scrollbars in the rail, the panel
or the message preview. A sticky pane taller than the viewport traps its own
bottom — the last filters become unreachable — and with 24 rows a page the
catalogue is a document, not an app frame. The side rules run the full height of
the row because the columns stretch. Overlays (the filter sheet, the enquiry
sheet, the BOQ dialog) still scroll: they cover the viewport and have nowhere
else to go.

### Every species has a page

The list is a way in, not the destination: `/catalogue/<slug>` exists for every
species in it, 450 pages from 593 lines, because variants and a species filed
under two categories are one plant to a buyer. The slug is the botanical name
lowercased with the bracketed common name dropped, so "Ficus carica (Fig)" and
"Ficus carica" cannot become two pages, and the apostrophe in "Date Palm
'Barhee'" is dropped rather than turned into a dash. Spellings that slugify the
same way merge, and every merged spelling is printed under "Also written as".

The page carries only what the catalogue knows: category, plant type, native
flag and native group, the lines with their add controls, and the synonyms the
search already uses. No heights, light or water notes are invented to fill it;
those arrive with the client's horticultural data or not at all. The internal
schedule codes stay internal: they are derived here for traceability and are
never printed, so a buyer cannot quote a number the client never issued. A
species with several lines gets one "Add all" control that adds only the lines
still missing from the enquiry.
Cards and table rows link to it, every page is in the sitemap, and the JSON-LD
is a WebPage with a breadcrumb plus a Taxon node, never a Product: there is no
price to offer.

### Cards are the default view

The catalogue is read by people choosing a species, not by people auditing a
schedule, so the first view is cards and the table is one click away for the
reader who is checking a list. Density belongs to the table only: a card already
sizes to its own content.

### The card is the link

Clicking anywhere on a card opens its species page. The card is not wrapped in
an anchor, because a group card holds add controls; instead one stretched link
sits behind the content and the add controls are lifted above it. The category
mark, title and arrow sit on the card face, so the whole rectangle reads as one
target, and the arrow only darkens on hover.

A group card lists at most three sizes and says how many more there are. This
keeps a twelve-line species from setting the height of the grid, and the
remaining sizes are on the page the card opens. No photograph is faked to make a
card look like a product: the category, botanical name, common name and lines
are the content.

### The add control is one control with two states

Before a plant is on the list the control is a bordered button carrying a plus
mark and "Add". The border is rule-coloured at rest, so it reads as a control
without turning a page of cards into a wall of filled buttons; on hover it fills
forest, the one moment the add action becomes the primary colour. An earlier
pass used a quiet text button, and in a card footer it read as a label rather
than something to press. After it is on the list it becomes a minus / quantity /
plus stepper, bordered in forest so the state change is visible without a second
colour. The number shown is the total across every size of that plant, not the
quantity of one line.

## Enquiry

### Three steps, one persisted draft

Plants, details, review. Everything is written to a Zustand store persisted in
`localStorage`, so closing the tab does not lose a half-built list.
`skipHydration` is set and rehydration happens after mount; without that, server
and client render different totals and React reports a hydration mismatch.

### Undo is a snapshot stack, not a command log

Every destructive action pushes the previous lines and details (twenty deep).
Undo restores the snapshot. A command log needed an inverse for each action and
would still be wrong for "add another size", which duplicates structure.

### Nothing is sent from the site

There is no backend, no form endpoint and no email service. The review step
assembles a message and hands it to WhatsApp (`wa.me`) or the user's mail client
(`mailto:`). The copy, CSV and print routes exist because a quote request often
travels through procurement, not chat.

The copy on the review step says this plainly rather than implying the enquiry
has been "submitted".

### Bank details, prices and totals stay out

There is no price field anywhere, in the data or the UI. The footers of the
enquiry panel and the trade page say that quotations are prepared per
specification. A total is a count of lines and plants, never money.

## Import

### BOQ paste and file import share one parser

`src/lib/boq-parser.ts` turns text into rows (name, quantity, size hint), and
`matchBoq` scores each row against the catalogue. CSV and TSV go through
PapaParse; XLSX is a dynamic import of `xlsx`, so the 400 kB library is only
fetched when someone actually drops a spreadsheet.

Nothing is added to the enquiry until the review table is confirmed, and every
row can be re-pointed at a different plant, kept as a custom line, or skipped.

## Pages and SEO

### Every route is static

The catalogue reads `useSearchParams`, which would normally force dynamic
rendering. The view is wrapped in `Suspense` inside the page instead, so the
route is prerendered and the filter state is read on the client. Every route
builds as SSG.

Rejected: reading `searchParams` in the page component. It opts the whole route
into dynamic rendering and the site has nothing to render dynamically.

### One `LocalBusiness` node, one page node

The locale layout emits the business node once. Each page adds a `WebPage`,
`CollectionPage`, `AboutPage` or `ContactPage` with a breadcrumb. There is no
`Product` or `Offer` markup anywhere, because there are no prices: inventing them
for rich results would be a lie in structured data.

### The share image is drawn in code

`src/app/[locale]/opengraph-image.tsx` renders the card with `next/og`, in the
same chalk, forest and rules as the site. It repeats the home page headline and
the live plant count; it does not carry a sheet code, a revision or a scale bar.
It uses literal hex values because Satori cannot read CSS custom properties; this
is the one place raw colours are allowed and it is not part of the stylesheet.

### No `app/not-found.tsx`

The proxy sends every path through a locale, so the only 404 that can render is
`src/app/[locale]/not-found.tsx`, which gets the full layout, theme and
copy. A root-level not-found would have to carry its own `<html>`,
its own inline styles and its own copy.

### Filters are not in the sitemap

One URL per page. `?q=ghaf` is a view of the catalogue, not a page, and indexing
593 thin variants would compete with the catalogue itself.

## Front end

### A catalogue, not a drawing set

An earlier pass dressed the site as a drawing sheet: sheet codes (`L-01`, `A-00`),
a revision letter, a scale bar, figure numbers and a fake plant code per row.
That furniture described an architectural document, not plants, and it made every
page read as a register. It was removed in the design review.

What replaced it: a plain page opening (one heading, one sentence, one action),
rule-bounded sections with generous spacing, real counts only, and the lichen band
for the native range. Plant rows carry the botanical name, the common name where
there is one, a native word badge and the add control. Nothing decorative sits
between the reader and the plant. The floating WhatsApp bubble went too: the
header, footer and contact page already carry the number.

Rejected: keeping the drawing-sheet details as "brand texture". They were invented
metadata, and invented metadata on a plant schedule is a credibility problem.

### A bolder look: deep bands, rounded cards, display type

The second design pass (December 2026) traded the flat, rule-bounded sheet for a
more confident, premium feel. It overrides the older radius and motion rules.

- **Deep band.** Every page opens on `band-deep`, a dark green surface with two
  soft glows mixed from the `lime` and `wadi` tokens. The footer and the home
  closing panel use it too. The band stays dark in both themes, so it has its
  own tokens: `deep`, `deep-raised`, `deep-rule`, `on-deep`, `on-deep-muted`,
  `lime` and `on-lime`. Text on the band uses only the `on-deep*` tokens.
- **Lime is the one bright accent.** It marks the primary action on a band
  (`Button variant="lime"`), the enquiry count and the eyebrow labels. It is
  never text on a light surface: it fails contrast there.
- **Display type.** `--text-hero`, `--text-display` and `--text-section` are
  larger, with tighter tracking (-0.025em to -0.035em).
- **Radii and depth.** `--radius-sm` 8px, `--radius-md` 12px, `--radius-lg`
  18px, `--radius-xl` 28px. Buttons, badges and the nav links are pills. Cards
  are `rounded-lg` with a hairline rule and `shadow-soft`. `shadow-lift` is for
  hover and floating panels. Both shadows are tinted by `--shadow-tint`.
- **No photographs, still.** The visual weight comes from category icons: the
  icon mosaic beside the home hero and the large faint icon on species pages are
  `aria-hidden` decoration. They do not stand in for plant photos.
- **Home density.** Categories are a card grid (2, 3 or 4 columns) with the
  native range as a wide sand card. The hero has one search, one link to the
  catalogue and one link to how trade supply works. The figures sit in a row on
  the band.
- **Catalogue density.** Cards run 3 columns at desktop and 4 at 2xl. A single
  line has a compact Add pill beside its type, not a full-width button. A group
  card shows two sizes; the rest are on the species page.

### Six accents, tied to meaning

The accents are `forest`, `sun`, `clay`, `wadi`, `bloom` and `sand`, each with a
soft tint in `globals.css`. They are assigned, not chosen per page: a category
keeps the same accent and icon in the home index, the filter rail, the catalogue
cards and its species page, so colour is a way of finding a plant rather than
decoration. A page opening takes one accent that describes the page, and its
section rules and icon tiles reuse it.

Components never name a raw colour. `ACCENT` in
`src/components/site/category-visuals.tsx` is the only mapping from an accent to
class names, and it exposes `text`, `soft`, `line`, `top` and `side` so a new use
cannot invent a shade. Labels that take an accent use `mono-label-accent` rather
than `mono-label`, because the latter sets its own slate colour.

Coloured sections that carry text are inset, `rounded-xl` panels in the soft
tint. Cards that carry an accent take a 4px accent rule on top. Rejected: a different colour per page section with no meaning behind it;
that read as a toy, not a nursery.

### Numbers are formatted without a locale

`formatNumber` groups thousands with a fixed comma, so the server and the browser
always render the same string. The one exception is the ICU plural counters,
which format their own number: see the accessibility notes at the end.

### Logical properties throughout

`ms/me`, `ps/pe`, `start/end`, `border-s/border-e`. There is no `ml`, `pl`,
`left` or `text-left` in the codebase. It keeps the stylesheet consistent, and a
second language would not need a single override.

### `useSyncExternalStore` where state lives outside React

The theme toggle and the hydration flag read from `document.documentElement` and
from mount state. The lint rule against setting state in an effect is right:
`useSyncExternalStore` expresses both honestly and cannot tear.

### Motion is short, CSS-only and optional

Three pieces, all in `globals.css`, with no animation library:

- `rise`: a 640ms fade-and-lift on page openings, staggered with
  `--rise-delay`.
- `lift`: cards move up 3px and gain `shadow-lift` on hover.
- Colour transitions of 120 to 220ms on interactive elements.

Under `prefers-reduced-motion`, `rise` is off, `lift` does not move, and every
duration collapses to zero. This replaces the earlier "transitions only" rule.

### Icons carry the label, they do not replace it

lucide-react at one stroke weight. An icon is allowed where it names something
the text already says: a category mark beside its name, a page mark in the
opening tile, a channel mark beside a phone number or an email address. Icons are
`aria-hidden` because the label is always present. No icon-only controls except
where an accessible name and a tooltip already exist (search, filters, add
another size). No icon inside a circle, no icon without a label to point at, no
plant markers or plan-view symbols.

## Language

### English only

The site is published in English. The Arabic scaffold (second message file,
deep-merge fallback, `dir` switching, the header language link) was removed in
the design review: a half-translated catalogue read as a machine artifact, and
the trade audience reads English schedules. `routing` still declares one locale
with an elided prefix, so URLs are `/catalogue` rather than `/en/catalogue`.

Rejected: shipping Arabic with English fallbacks throughout. Missing keys in a
public page are a content failure, not a graceful degradation.

If Arabic comes back it is a translation task plus a `rtl` pass, not a rebuild.

## Accessibility and testing

### The schedule is a list of rows, not a table

A row carries an add control and, when grouped, an expander. That is more than a
grid cell can hold accessibly, so each row is one list item, the container is
`role="list"` with the panel title, and the header is plain aligned text without
column semantics. Tab moves from row to row; nothing intercepts the arrow keys.

### ICU plurals for the counters

The footer read "1 lines · 12 plants". The counts come from
`{lines, plural, one {# line} other {# lines}}`; `select` with numeric keys does
not match in ICU, so a plural is the only form that works. The `#` is formatted
with the message locale, so the digit grouping stays consistent with the rest of
the page. These counts render only after the persisted store hydrates, so server
and browser never disagree.

### Each panel instance owns its ids

Below `xl` the enquiry panel renders twice, in the hidden column and in the sheet.
Identical ids meant `label[for]` bound to the hidden copy and the visible input
fell back to its placeholder as its accessible name. Both components prefix every
id with `useId()` and keep the label next to its own input.

### Removal is undone inside the panel

Undo used to be a toast. On a phone the sheet is full width, so the toast sat
behind it; outside the dialog it is hidden from assistive technology; and when the
last line went, the list unmounted and took the offer with it. The panel now shows
"Removed <plant> · Undo" above the list for eight seconds and moves focus to it.
The remaining toasts (plant added, message copied) are confirmations with no
action, and stay toasts.

### Unknown paths render the site's own 404

`/[locale]/[...rest]/page.tsx` calls `notFound()`. Without it `/anything`
served Next's own 404, which has no `lang`, no layout and no styling. The
catch-all keeps the 404 a page of the site.

## Tooling

### One component layer, restyled to the tokens

Every control comes from `src/components/ui` — the shadcn/ui mix of Radix
primitives and `cva` variants, recorded in `components.json`. The components keep
their upstream structure (so focus management, `aria-*` wiring and form
semantics are not re-invented) but their classes are the site's own tokens:
`paper`, `ink`, `rule`, `forest`, `lichen`. There is no second theme and no CSS
variables layer, so `cssVariables` stays off.

Rejected: hand-rolled buttons and inputs. They drifted — one class string for
links, another for submits, a third for the same button inside a panel.
Rejected: the stock shadcn theme. The site's look, pills and rounded cards
included, comes from its own tokens, not from shadcn's defaults.

Selects are Radix `Select` rather than a native `<select>` restyled: the open
list has to follow the same typography and keyboard model as every other menu
here, and a native popup cannot. Form fields stay uncontrolled through
`register`; only the radio group needs a `Controller`, because Radix owns its
value.

### Formatting is pinned

`.prettierrc.json` sets the style the code already followed: 90 columns, double
quotes, trailing commas, Markdown preserved and wrapped a little narrower. Without
a config, `format:check` compared everything against Prettier's defaults and
would have rewritten every file into a different style. `.prettierignore` keeps
the generated catalogue module, the raw extract in `data/`, build output and the
lockfile out of it, so the check is a real gate in CI rather than a formality.
