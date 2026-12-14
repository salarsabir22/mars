import { notFound } from "next/navigation";

/**
 * Any unknown path inside a locale lands here so the 404 is drawn in the site
 * layout and language. Without this catch-all Next would fall back to its own
 * unbranded, unlocalised error page.
 */
export default function CatchAllPage() {
  notFound();
}
