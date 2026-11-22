# QA checklist

Sixteen acceptance checks, then the automated sweep, then the manual script.
Nothing here is optional: an item is either ticked with evidence, or it is an
open defect.

Run order: `npm run build`, `npm run lint`, `npm run format:check`,
`npm run typecheck`, `npm run test`, `npm run test:e2e`, then the manual pass on
the production build (`npm run start`), not on dev.

## The fifteen

### 1. Every line in the catalogue is reachable

- `?group=0` lists **593** rows, 24 to a page; the last page holds the remainder.
- The line above the list reads "Showing 1–24 of n" and follows the page.
- Each of the 13 categories shows its own count, and the counts sum to 593.
- Toggling variants changes the number of rows but never the total.
- Nothing types a count by hand: `593` survives only in the generated data.
- The rail, the enquiry panel and the message preview have no scrollbars of their
  own: the document is the only scroller, and both side rules reach the bottom.

### 2. Search finds what a plantsperson would type

- `ghaf` returns Prosopis cineraria first.
- `bouganvilla` (misspelt) returns Bougainvillea.
- `Phoenix` returns the date palm cultivars.
- `zzzz` shows the empty state with the custom-plant form, not a blank table.
- Clearing the query restores the unfiltered list and grouping returns.

### 3. The URL is the state

- Every filter, sort, view, density and page survives a reload.
- Any filter change returns to page one; `?page=` is written only when it is not 1.
- Back and forward move between filter states.
- A shared URL opens the same view, page included, for someone else.

### 4. The enquiry survives a refresh

- Add three plants, set sizes, fill the details, reload: everything is still
  there, including the step.
- An incomplete line is counted in the footer ("n lines · n need details").
- Remove a line: a strip above the list offers Undo for eight seconds, and Undo
  restores it, even when it was the last line.
- Open the site in a second tab: the two tabs converge after a change.

### 5. BOQ import is reviewable, not magic

- Paste 20 mixed lines including one that is not in the catalogue.
- Every row shows a status, and the unmatched row is not silently dropped.
- Re-point a row at a different plant, change a quantity, skip one, keep one as
  custom.
- Nothing is added to the enquiry until the confirm button is pressed.
- The same file as CSV and as XLSX produces the same matches.

### 6. Sending works on a machine with no backend

- WhatsApp opens `wa.me` with the full message: every line, quantity and size.
- Email opens the mail client with the same body.
- Copy puts the message on the clipboard and says so.
- CSV downloads and opens in a spreadsheet with headers, one row per line.
- Print shows the enquiry sheet only, with the site chrome hidden.

### 7. Mobile is a first-class layout

- At 360 px: no horizontal scrolling on any page.
- Filters open in a sheet, the enquiry in a sheet, and a bottom bar stays reachable.
- The table remains usable: rows are tappable and the add control is 44 px.
- The native schedule and the projects list reflow without clipped text.

### 8. Keyboard and screen reader

- Tab reaches the skip link first, then the header, then the main content.
- `/` and `Ctrl/Cmd+K` focus the search box from anywhere on the catalogue.
- Arrow keys, Home and End move between rows; Enter adds; Escape leaves the table.
- Dialogs trap focus, close on Escape, and return focus to the control that
  opened them.
- The enquiry total is announced when it changes (`aria-live`).
- Every icon-only control has an accessible name.

### 9. Contrast passes in both themes

- Body text, slate text, mono labels, button text, focus rings and the sand native
  badge meet AA against their own background, in light and in dark.
- No information is carried by colour alone: native is a badge with a word, not a
  dot.

### 10. Print is a document

- Printing the catalogue prints the schedule, not the nav, footer, rails or buttons.
- Printing the enquiry prints the lines, sizes, details and the honest note.
- Page breaks do not cut a row in half.

### 11. Nothing shifts under the pointer

- Adding a plant does not reorder the list or move the row.
- Typing in the search box does not move the caret or the layout.
- The site ships without photography, so there is no image load to shift anything.
- CLS in Lighthouse is 0.

### 12. Nothing is invented

- No price appears anywhere, in the UI or in structured data.
- Every unverified fact shows `[Confirm with MARS]` and is listed in
  `PLACEHOLDERS.md`.
- The count of placeholders in the rendered site matches the count in that file.

### 13. The design rules hold

See the sweep below. No shadow, gradient, blur, pill button, emoji, em dash or
photograph beside a plant line. No sheet codes, revision letters, scale bars,
fake plant codes or floating WhatsApp bubble: the site is a catalogue, not a
drawing set.

### 14. SEO is real, not nominal

- `/sitemap.xml` lists the 8 URLs.
- `/robots.txt` points at the sitemap and allows everything.
- Every page has a canonical.
- `/opengraph-image` returns a 1200 × 630 PNG that is legible at thumbnail size.
- Every JSON-LD block parses (paste one into the Rich Results test).
- Only one `LocalBusiness` node per page.

### 15. One language, one URL shape

- There is no language switch in the header or the mobile menu.
- Every page is unprefixed (`/catalogue`, not `/en/catalogue`), and no `/ar`
  route exists.
- `<html lang="en">` on every page, with no `dir` override.
- Titles, descriptions and the OG card are English only.

### 16. Every species has a page

- A card name and a table row name open `/catalogue/<slug>`; the breadcrumb
  returns to `/catalogue` and to the category.
- The page lists every line of the species with its name and an add control, and
  a line added there is the same line the list would add.
- A species with several lines has one "Add all" control; used twice, it adds
  nothing the second time because every line is already in the enquiry.
- "Also written as" carries the spellings merged into that page; the native group
  appears only on a native species.
- An unknown slug is a 404, not a rendered shell.
- `/sitemap.xml` carries 450 species URLs plus the eight pages.

## The automated sweep

These must all return nothing except where noted.

```powershell
rg -n "box-shadow|shadow-" src
rg -n "gradient" src
rg -n "backdrop-filter" src
rg -n "framer-motion" package.json src
rg -n "rounded-full" src
rg -n "\u2014" src docs          # em dash
rg -nP "\p{Emoji_Presentation}" src
rg -n "\b(ml|mr|pl|pr)-" src --glob "*.tsx"
rg -n "text-left|text-right|border-l-|border-r-" src --glob "*.tsx"
rg -n "#[0-9a-fA-F]{6}" src --glob "!src/data/*" --glob "!src/app/**/opengraph-image.tsx" --glob "!src/app/globals.css"
```

Three places are allowed to contain hex colours: `src/app/globals.css` (the
token file, light and dark), `src/data/plants.generated.ts` (client colour
swatches carried from the source data) and
`src/app/[locale]/opengraph-image.tsx` (Satori cannot read CSS variables). No
component may.

The shadow sweep has one hit, `!shadow-none` in the toaster, which removes the
shadow sonner draws by default. The number sweep still reports `593`, twice,
inside comments: see item 1. The shape sweep has `rounded-full` in
`src/components/ui/switch.tsx` only: the switch follows shadcn's pill, and the
rest of the control set stays square.

Also:

```powershell
rg -n "593|107|48" src --glob "!src/data/plants.generated.ts"
npm run test
npm run test:e2e
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## The browser suite

`npm run test:e2e` runs Playwright against a production build that the config
builds and starts itself. The desktop project (1440 x 900) runs the whole suite;
the Pixel 7 project runs `pages.spec.ts` only, because the catalogue, enquiry and
audit specs cover behaviour that does not change at phone width.

- `tests/e2e/pages.spec.ts` every page has one `h1` and no horizontal scroll; the
  skip link is the first stop; an unknown address gets the branded 404; sitemap,
  robots and the OG image answer.
- `tests/e2e/catalogue.spec.ts` search mirrors into the URL, a shared URL
  reproduces filters, sort, view and density, a chip removes a filter, paging moves
  through the list and a new filter returns to page one, adding a plant starts the
  stepper, `/` and `Ctrl/Cmd+K` focus the search, a group row expands in the table
  view, a species page opens from a card and keeps its line, and a pasted list is
  matched before anything is added.
- `tests/e2e/enquiry.spec.ts` list to review to WhatsApp and mailto, persistence
  across a reload, remove and undo.
- `tests/e2e/a11y.spec.ts` axe-core at WCAG 2.0 and 2.1, level A and AA, in
  light and dark, on the four pages that carry the shared shell, the catalogue
  and a form: home, catalogue, contact and the 404. The other routes reuse that
  shell, so auditing them again adds minutes and no findings.

CI (`.github/workflows/ci.yml`) runs data build, typecheck, lint, unit tests and
the build on every push, then the browser suite with Chromium. After a build of
your own, `E2E_SKIP_BUILD=1 npm run test:e2e` (PowerShell: set
`$env:E2E_SKIP_BUILD='1'` first) reuses that build and starts only the server.

## Manual script

1. Fresh browser profile, light theme.
2. Home: read the hero, the 13 categories, the native band. Click a category.
3. Catalogue: search `ghaf`, add it, change the size, add another size. Open a
   species page from a card, add a line there, and come back with the breadcrumb.
4. Filter to UAE native, sort native first, switch to the table, go to page 2,
   reload the page: the filters, the view and the page are still there.
5. Paste a plant list with 20 lines, correct two matches, add them.
6. Open the enquiry: set quantities, fill details with a bad phone number, then a
   good one, review, copy the message, download the CSV.
7. Print the review page to PDF: one sheet, no chrome.
8. Switch to dark theme: walk the same pages, check contrast.
9. Resize to 360 px: repeat steps 3, 6 and 7 with touch emulation.
10. Keyboard only: `/`, Tab through a page of the list, Enter, Escape to close a
    dialog.
11. Throttle the network to Slow 3G: the catalogue skeleton appears, nothing
    jumps when the list arrives.
12. Turn on reduced motion: transitions collapse, nothing animates.
13. Open `/sitemap.xml`, `/robots.txt` and `/opengraph-image`.
14. Run Lighthouse on Home, Catalogue, Native and Contact: performance,
    accessibility and best practice should all be green, and CLS 0.

## Known gaps before launch

- Photography: none is used. The site is complete without it; see `PHOTO-GUIDE.md`
  before commissioning any.
- Placeholders: 15 items in `PLACEHOLDERS.md` need a client answer.
- The OG card has not been visually reviewed on a real share preview.
- The axe audit runs at desktop width only. Touch-width contrast and target
  sizes are checked by hand (items 7 and 9 above).
- Lighthouse has not been run on the production build from this machine.
