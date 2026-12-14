import {
  Apple,
  Droplets,
  Fence,
  Flower2,
  Leaf,
  Mountain,
  Sofa,
  Scissors,
  Sprout,
  Sun,
  TreeDeciduous,
  TreePalm,
  Waves,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import type { CategorySlug } from "@/lib/catalogue/types";

/**
 * Six accents, used as identity rather than decoration: a category keeps the
 * same colour and icon in the index, the filter rail and the catalogue cards.
 */
export type AccentKey = "forest" | "sun" | "clay" | "wadi" | "bloom" | "sand";

export const ACCENT: Record<
  AccentKey,
  { text: string; soft: string; line: string; top: string; side: string }
> = {
  forest: {
    text: "text-forest",
    soft: "bg-lichen",
    line: "bg-forest",
    top: "border-t-forest",
    side: "border-s-forest",
  },
  sun: {
    text: "text-sun",
    soft: "bg-sun-soft",
    line: "bg-sun",
    top: "border-t-sun",
    side: "border-s-sun",
  },
  clay: {
    text: "text-clay",
    soft: "bg-clay-soft",
    line: "bg-clay",
    top: "border-t-clay",
    side: "border-s-clay",
  },
  wadi: {
    text: "text-wadi",
    soft: "bg-wadi-soft",
    line: "bg-wadi",
    top: "border-t-wadi",
    side: "border-s-wadi",
  },
  bloom: {
    text: "text-bloom",
    soft: "bg-bloom-soft",
    line: "bg-bloom",
    top: "border-t-bloom",
    side: "border-s-bloom",
  },
  sand: {
    text: "text-sand-ink",
    soft: "bg-sand",
    line: "bg-sand-ink",
    top: "border-t-sand-ink",
    side: "border-s-sand-ink",
  },
};

export const CATEGORY_ICON: Record<CategorySlug, LucideIcon> = {
  palms: TreePalm,
  trees: TreeDeciduous,
  shrubs: Flower2,
  "ground-covers": Sprout,
  climbers: Fence,
  "fruit-trees": Apple,
  succulents: Droplets,
  grasses: Wheat,
  herbs: Leaf,
  "shaped-plants": Scissors,
  aquatics: Waves,
  seasonal: Sun,
  "indigenous-plants-of-uae": Mountain,
  "indoor-plants": Sofa,
};

export const CATEGORY_ACCENT: Record<CategorySlug, AccentKey> = {
  palms: "sun",
  trees: "forest",
  shrubs: "bloom",
  "ground-covers": "wadi",
  climbers: "bloom",
  "fruit-trees": "clay",
  succulents: "wadi",
  grasses: "sun",
  herbs: "forest",
  "shaped-plants": "clay",
  aquatics: "wadi",
  seasonal: "bloom",
  "indigenous-plants-of-uae": "sand",
  "indoor-plants": "forest",
};

export function CategoryIcon({
  slug,
  className,
}: {
  slug: CategorySlug;
  className?: string;
}) {
  const Icon = CATEGORY_ICON[slug];
  return <Icon aria-hidden="true" strokeWidth={1.6} className={className} />;
}
