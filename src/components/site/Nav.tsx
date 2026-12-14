"use client";

import { useState } from "react";
import { ChevronDown, ClipboardList, Menu, TreePalm, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { navItems, site } from "@/config/site";
import { useEnquiryStore } from "@/store/enquiry";
import { useHydrated } from "@/hooks/use-hydrated";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { CatalogueMenu, CategoryLinks } from "@/components/site/CatalogueMenu";
import { cn } from "@/lib/utils";

export function Nav() {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const pathname = usePathname();
  const hydrated = useHydrated();
  const count = useEnquiryStore((state) => state.lines.length);
  const [open, setOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const links = navItems.map((item) => ({
    href: item.href,
    label: t(item.labelKey),
    active:
      item.href === "/catalogue"
        ? pathname === item.href || pathname.startsWith(`${item.href}/`)
        : pathname === item.href,
  }));

  const closeMenu = () => {
    setOpen(false);
    setCategoriesOpen(false);
  };

  return (
    <>
      <header
        data-print="hide"
        className="sticky top-0 z-40 border-b border-rule/70 bg-chalk/85 backdrop-blur-md supports-[backdrop-filter]:bg-chalk/75"
      >
        <div className="mx-auto flex h-16 max-w-[1680px] items-center gap-6 px-5 md:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-deep text-lime shadow-soft">
              <TreePalm aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                {site.shortName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
                Garden LLC · Dubai
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="ms-2 hidden flex-1 items-center gap-1 lg:flex"
          >
            {links.map((link) =>
              link.href === "/catalogue" ? (
                <CatalogueMenu key={link.href} label={link.label} active={link.active} />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className={`inline-flex min-h-9 items-center rounded-full px-3.5 text-[14px] transition-colors duration-[160ms] ${
                    link.active
                      ? "bg-ink text-chalk"
                      : "text-slate hover:bg-lichen hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ms-auto flex items-center gap-1">
            <ThemeToggle className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate transition-colors duration-[120ms] hover:bg-lichen hover:text-ink" />
            <Button asChild className="ms-1 hidden text-[13px] sm:inline-flex">
              <Link href="/enquiry">
                <ClipboardList aria-hidden="true" strokeWidth={1.8} className="h-4 w-4" />
                {t("enquiry")}
                {hydrated && count > 0 ? (
                  <span className="num inline-flex min-w-5 items-center justify-center rounded-full bg-lime px-1.5 text-[11px] leading-5 text-on-lime">
                    {count}
                  </span>
                ) : null}
              </Link>
            </Button>
            <Button
              type="button"
              variant="quiet"
              size="icon"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className="lg:hidden"
            >
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">{t("menu")}</span>
            </Button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-paper lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t("menu")}
        >
          <div className="flex h-16 items-center justify-between border-b border-rule px-5">
            <span className="mono-label">{t("menu")}</span>
            <Button type="button" variant="quiet" size="icon" onClick={closeMenu}>
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">{common("close")}</span>
            </Button>
          </div>
          <nav aria-label="Primary" className="divide-y divide-rule px-5">
            {links.map((link) =>
              link.href === "/catalogue" ? (
                <div key={link.href}>
                  <div className="flex min-h-14 items-center justify-between gap-3">
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="flex min-h-14 flex-1 items-center text-[18px] text-ink"
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={categoriesOpen}
                      onClick={() => setCategoriesOpen((value) => !value)}
                      className="inline-flex h-11 items-center gap-1.5 rounded-sm px-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate"
                    >
                      {t("categories")}
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.8}
                        className={cn(
                          "h-4 w-4 transition-transform duration-[160ms]",
                          categoriesOpen && "rotate-180",
                        )}
                      />
                    </button>
                  </div>
                  {categoriesOpen ? (
                    <div className="pb-3">
                      <CategoryLinks variant="drawer" onPick={closeMenu} />
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-14 items-center justify-between text-[18px] text-ink"
                >
                  {link.label}
                  <span className="font-mono text-[11px] text-slate">{link.href}</span>
                </Link>
              ),
            )}
            <Link
              href="/enquiry"
              onClick={closeMenu}
              className="flex min-h-14 items-center justify-between text-[18px] text-ink"
            >
              {t("enquiry")}
              <span className="font-mono text-[11px] text-slate">
                {hydrated ? count : ""}
              </span>
            </Link>
          </nav>
          <div className="mt-6 flex items-center justify-end border-t border-rule px-5 py-4">
            <ThemeToggle className="inline-flex h-11 items-center gap-2 rounded-sm px-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate" />
          </div>
          <div className="border-t border-rule px-5 py-4 font-mono text-[11px] leading-5 text-slate">
            <p>{site.address.line}</p>
            <p>{site.phoneDisplay}</p>
            <p>{site.email}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
