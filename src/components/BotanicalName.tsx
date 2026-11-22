import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  variant?: string;
  query?: string;
  className?: string;
  as?: "span" | "div" | "p";
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Marks the characters that matched the search query. */
function highlight(text: string, query?: string): ReactNode {
  if (!query) return text;
  const terms = query
    .trim()
    .split(/\s+/)
    .filter((term) => term.length > 1)
    .map(escapeRegExp);
  if (terms.length === 0) return text;
  const pattern = new RegExp(`(${terms.join("|")})`, "gi");
  return text.split(pattern).map((chunk, index) =>
    index % 2 === 1 ? (
      <mark key={`${chunk}-${index}`} className="bg-lichen text-ink">
        {chunk}
      </mark>
    ) : (
      chunk
    ),
  );
}

/**
 * Genus and species in italic, everything else upright: cultivars, "spp.",
 * form notes such as "S/F", and common names that are used as group headings.
 */
export function splitBotanical(name: string): { italic: string; upright: string } {
  const words = name.trim().split(/\s+/);
  const [first = "", second = ""] = words;
  const firstIsGenus = /^[A-Z][a-z-]+$/.test(first);
  if (!firstIsGenus) return { italic: "", upright: name };

  const secondIsEpithet = /^[a-z][a-z.-]*$/.test(second);
  if (!second || second === "spp." || second === "sp.") {
    return { italic: first, upright: name.slice(first.length) };
  }
  if (!secondIsEpithet) return { italic: "", upright: name };
  return {
    italic: `${first} ${second}`,
    upright: name.slice(first.length + 1 + second.length),
  };
}

export function BotanicalName({ name, variant, query, className, as = "span" }: Props) {
  const { italic, upright } = splitBotanical(name);
  const Tag = as;
  return (
    <Tag className={cn("text-ink", className)}>
      {italic ? <em>{highlight(italic, query)}</em> : null}
      {upright ? highlight(upright, query) : null}
      {!italic && !upright ? highlight(name, query) : null}
      {variant ? <span className="text-slate"> {highlight(variant, query)}</span> : null}
    </Tag>
  );
}
