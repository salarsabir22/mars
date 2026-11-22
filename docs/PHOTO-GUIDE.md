# Photo guide

The site ships without photography. Every page is meant to be complete as type
and rules: there is no image slot, no placeholder frame and no stock photograph
waiting to be swapped. That is a decision, not a gap.

## The rule

**Never show a photograph next to a plant line.** The catalogue, the native
schedule and the feature-plant sections are read as a specification. A photograph
of one palm beside one row invites the reader to mistrust every other row that
has no photograph, and no nursery has a picture of all 593 lines.

Photography, if it is ever commissioned, is atmosphere: the nursery, the growing
beds, a specimen being moved. It belongs on the About and Trade pages, where it
describes the place, not the stock.

## If the client supplies photographs

- Use the client's own photographs first. Stock is a last resort and needs a
  licence that permits commercial use; do not download an image from a search
  result without checking.
- Daylight, flat or overcast. No golden-hour glow, heavy contrast, HDR, filters,
  vignettes or black and white.
- No text, watermarks or third-party branding. No identifiable faces without a
  signed release; hands and backs are fine.
- Nothing that reads as a promise: no delivery trucks in another company's livery,
  no projects that are not ours.
- Colour should sit next to chalk (`#f5f4ef`) without fighting it.

## Technical

- Width: 2400 px for a full-width band, 1800 px for a half-column, 1200 px for a
  card. Let `next/image` produce the rest.
- Format: JPEG or WebP source, sRGB, AVIF at build time.
- Crop safe: keep the subject inside the middle 60% so a phone crop still works.
- Put the image in a fixed-ratio container so a load never shifts the layout.
- Caption only when the picture needs a place and a date. No figure numbers, no
  "Fig. 0N" prefixes: the numbering was part of the old drawing-sheet language
  and has been removed from the site.

## Alt text

Describe what is in the frame in one sentence, without adjectives that sell:
"Rows of palms in pots under shade netting" not "beautiful lush palm nursery".
If the image is purely decorative, `alt=""` is acceptable; do not repeat the
caption in the alt text.
