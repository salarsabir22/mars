# Placeholders

Every fact on this site either comes from the client's own catalogue data or is
marked `[Confirm with MARS]`. This file is the list of everything in the second
group. Nothing here may be quietly guessed and left in place: either the client
confirms it, or the phrase stays literal.

Format: **what** · where it appears · what we need.

## Business details

| #   | Item                   | Where it appears                            | Current state                                                                          | What we need                                                                            |
| --- | ---------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | Opening hours          | `/contact` (hours row)                      | `[Confirm with MARS]`                                                                  | Weekday and Saturday hours, and whether visits are by appointment                       |
| 2   | Founded year           | `/about` (facts)                            | `[Confirm with MARS]`                                                                  | Year the nursery opened                                                                 |
| 3   | Nursery area           | `/about` (facts)                            | `[Confirm with MARS]`                                                                  | Area in hectares or square metres                                                       |
| 4   | Team size              | `/about` (facts)                            | `[Confirm with MARS]`                                                                  | Number of staff, or a range                                                             |
| 5   | Certifications         | `/about` (facts), `/trade` (FAQ)            | `[Confirm with MARS]`                                                                  | Accreditation names and numbers, or "none held"                                         |
| 6   | Lead times             | `/trade` (FAQ: "What are your lead times?") | `[Confirm with MARS]`                                                                  | Typical dispatch window for ready stock                                                 |
| 7   | Minimum order          | `/trade` (FAQ: "Is there a minimum order?") | `[Confirm with MARS]`                                                                  | Whether there is one, and its value or volume                                           |
| 8   | Visiting hours         | `/trade` (FAQ: "Can we visit the nursery?") | `[Confirm with MARS]`                                                                  | Days, times, and who to ask for                                                         |
| 9   | Map location           | `/contact` (map block)                      | Designed placeholder block, no embed                                                   | Google Maps place link or coordinates; the block is sized for an embed                  |
| 10  | Project references     | `/projects` (three samples)                 | Titles, types, scopes and palettes are illustrative; location is `[Confirm with MARS]` | Real projects with client permission, or an instruction to keep the page generic        |
| 11  | Company profile        | `/projects` (request button)                | Opens WhatsApp with a request message; no file exists                                  | A PDF profile, or confirmation that the request-by-message flow is acceptable           |
| 12  | Import claim           | Home facts ("6 countries")                  | `6 countries` from the client's existing catalogue page                                | Confirmation that six is current, or the correct number                                 |
| 13  | Delivery coverage      | `/trade` (FAQ: "Do you deliver to site?")   | "Yes, across the UAE"                                                                  | Confirmation, plus any excluded areas or access limits                                  |
| 14  | Contact details        | Header, footer, `/contact`, structured data | `+971 56 891 8269`, `contact@marsgarden.ae`, Warsan 3, `marsgarden.ae`                 | Confirmation that all four are the trade contact, not a retail line                     |
| 15  | Legal name and licence | Footer, structured data                     | `MARS Evergreen Garden LLC`                                                            | Confirmation of the registered spelling; trade licence number if it should be published |

## Content we wrote

These are written by us, in the client's voice, from the brief. They are not
`[Confirm with MARS]` placeholders, but they are claims and the client should
read them before launch:

- The four-line nursery statement on the home page (`home.growerPoints`).
- The stock standard and team paragraphs on `/about`.
- The specification guide on `/trade` (how clear trunk and trunk diameter are
  measured). This is standard horticultural practice, not a client statement.
- The three planting palettes on `/uae-native`. The species are real and in the
  catalogue; the combination is our suggestion.
- The native groupings (trees, shrubs, grasses, halophytes). Derived from genus,
  not supplied by the client. See `DECISIONS.md`.

## Data

The catalogue figures are derived from `data/plants.raw.json` and are correct as
of the last `npm run build:data`:

- 593 plant lines
- 13 categories
- 48 variant groups
- 107 native lines
- 79 distinct native species

None of these numbers is typed into a component. If the client adds plants, the
counts, the facet counts, the page count and the page metadata all follow.
