import type { CategorySlug } from "@/lib/catalogue/types";

/**
 * Photography from Unsplash (unsplash.com/license: free to use, no
 * attribution required). Each entry is the Unsplash photo id and the alt
 * text that describes what is actually in the frame.
 */
export type PhotoSource = { id: string; alt: string };

const p = (id: string, alt: string): PhotoSource => ({ id, alt });

export const photos = {
  hero: p("1470058869958-2a77ade41c02", "Dense tropical foliage under a glasshouse canopy"),
  seedlings: p("1523348837708-15d4a09cfac2", "Young plants coming up in nursery pots"),
  handsSoil: p("1611843467160-25afb8df1074", "Hands working seedlings into fresh soil"),
  handsSprout: p("1542601906990-b4d3fb778b09", "Cupped hands holding a young seedling"),
  gardening: p("1524247108137-732e0f642303", "Gardeners planting flowers along a garden bed"),
  pottedPlants: p("1592150621744-aca64f48394a", "Potted foliage plants lined up on a bench"),
  lushGarden: p("1598902108854-10e335adac99", "A lush planted garden with young trees and shrubs"),
  pottedRange: p("1585320806297-9794b3e4eeae", "A garden path between clipped hedges and roses"),
  villaPool: p("1580587771525-78b9dba3b914", "A modern villa with a lawn and swimming pool"),
  villaNight: p("1600585154340-be6161a56a0c", "A contemporary house and planted garden at dusk"),
  villaWhite: p("1613490493576-7fde63acd811", "A white villa beside a long swimming pool"),
  villaPalms: p("1512917774080-9991f1c4c750", "A white villa terrace framed by planting"),
  dunes: p("1473580044384-7ba9967e16a0", "Sand dunes under a low desert sun"),
  desertRange: p("1547234935-80c7145ec969", "Red desert sand below rocky mountains"),
  dubai: p("1512453979798-5ea266f8880c", "The Dubai skyline at sunrise"),
  avenue: p("1519331379826-f10be5486c6f", "A path through an avenue of mature shade trees"),
  monstera: p("1545165375-1b744b9ed444", "Large split monstera leaves"),
  mistyTree: p("1528183429752-a97d0bf99b5a", "A lone tree in a misty field at dawn"),
  topiary: p("1520412099551-62b6bafeb5bb", "A clipped topiary standard in a pot"),
} as const;

/** One photograph per catalogue category, for the category index. */
export const categoryPhotos: Record<CategorySlug, PhotoSource> = {
  palms: p("1506953823976-52e1fdc0149a", "Coconut palms leaning over a sandy shore"),
  trees: p("1502082553048-f009c37129b9", "A broad-canopied tree standing in open grassland"),
  shrubs: p("1585320806297-9794b3e4eeae", "Flowering shrubs and clipped hedges along a path"),
  "ground-covers": p("1446071103084-c257b5f70672", "A carpet of succulent rosettes"),
  climbers: p("1600411833196-7c1f6b1a8b90", "A trailing philodendron in a hanging pot"),
  "fruit-trees": p("1557800636-894a64c1696f", "A ripe mandarin with its leaves"),
  succulents: p("1520302630591-fd1c66edc19d", "A mixed bed of succulents and echeverias"),
  grasses: p("1533460004989-cef01064af7e", "Fresh green grass blades with dew"),
  herbs: p("1466692476868-aef1dfb1e735", "Herb seedlings in a propagation tray"),
  "shaped-plants": p("1520412099551-62b6bafeb5bb", "A clipped topiary standard in a pot"),
  aquatics: p("1474557157379-8aa74a6ef541", "A water lily in bloom among lily pads"),
  seasonal: p("1490750967868-88aa4486c946", "Orange poppies flowering in the sun"),
  "indigenous-plants-of-uae": p("1473580044384-7ba9967e16a0", "Sand dunes under a low desert sun"),
  "indoor-plants": p("1592150621744-aca64f48394a", "Potted foliage plants lined up on a bench"),
};

/** An Unsplash CDN URL at the given width, cropped and compressed by Unsplash. */
export function unsplashUrl(id: string, width: number, quality = 72): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}
