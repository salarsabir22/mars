"use client";

import { useEffect } from "react";

/**
 * The inline script in the layout sets data-theme before first paint, but a
 * direct hit on an unknown path makes React replace the whole <html> element
 * when the not-found boundary renders, so the attribute goes with it. Re-apply
 * it after mount, and again if the element is swapped, so a 404 keeps the theme
 * the visitor chose.
 */
export function ThemeRestore() {
  useEffect(() => {
    const apply = () => {
      try {
        if (window.localStorage.getItem("mars-theme") === "dark") {
          document.documentElement.dataset.theme = "dark";
        }
      } catch {
        // Storage can be blocked; the page stays in the light theme.
      }
    };

    apply();

    // Only the document's direct children matter here: a new <html> element.
    const observer = new MutationObserver(apply);
    observer.observe(document, { childList: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
