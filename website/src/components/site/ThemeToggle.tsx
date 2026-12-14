"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** The server snapshot is always light, so hydration never mismatches. */
function getServerTheme(): "light" | "dark" {
  return "light";
}

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("mars-theme", next);
    } catch {
      // Storage can be blocked; the toggle still works for this page.
    }
  };

  return (
    <Button
      type="button"
      variant="quiet"
      size="icon"
      onClick={toggle}
      aria-pressed={theme === "dark"}
      className={className}
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
      ) : (
        <Moon aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
      )}
      <span className="sr-only">{t("theme")}</span>
    </Button>
  );
}
