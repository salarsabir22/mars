import { Building2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import { site, whatsappLink } from "@/config/site";
import { PageHeader } from "@/components/site/PageHeader";
import { ACCENT, type AccentKey } from "@/components/site/category-visuals";
import { JsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROJECTS = ["one", "two", "three"] as const;

/* Sample projects are not a ranking; the colour only keeps the rows apart. */
const PROJECT_ACCENTS = ["wadi", "clay", "bloom"] as const satisfies readonly AccentKey[];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/projects", namespace: "meta.projects" });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const meta = await getTranslations("meta.projects");

  return (
    <div className="mx-auto max-w-[1680px] border-x border-rule">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/projects",
          type: "CollectionPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <PageHeader
        title={t("title")}
        intro={t("intro")}
        icon={<Building2 aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
        accent="wadi"
      />

      <section
        aria-labelledby="samples"
        className="border-b border-rule px-5 py-12 md:px-10 md:py-16"
      >
        <h2 id="samples" className="sr-only">
          {t("sample")}
        </h2>
        <ul className="border-t border-rule">
          {PROJECTS.map((key, index) => {
            const tone = ACCENT[PROJECT_ACCENTS[index] ?? "wadi"];
            return (
              <li
                key={key}
                className={cn(
                  "border-b border-rule border-s-2 py-7 ps-4 md:ps-5",
                  tone.side,
                )}
              >
                <div className="grid grid-cols-1 gap-x-12 gap-y-5 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <p className={cn("num mb-1 text-[12px]", tone.text)}>0{index + 1}</p>
                    <h3 className="max-w-[24ch] text-[20px] font-medium leading-snug text-ink">
                      {t(`${key}.title`)}
                    </h3>
                    <p className="mt-1 text-[13px] text-slate">{t(`${key}.type`)}</p>
                  </div>
                  <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 md:col-span-7">
                    <div>
                      <dt className="text-[12px] text-slate">{t("scope")}</dt>
                      <dd className="mt-1 max-w-[34ch] text-[14px] leading-[1.6] text-ink">
                        {t(`${key}.scope`)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-slate">{t("palette")}</dt>
                      <dd className="mt-1 max-w-[34ch] text-[14px] leading-[1.6] text-ink">
                        {t(`${key}.palette`)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="px-5 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <h2 className="max-w-[24ch] text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.01em]">
              {t("requestTitle")}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-slate">
              {t("requestBody")}
            </p>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <Button asChild>
              <a
                href={whatsappLink(t("requestMessage"))}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t("requestButton")}
              </a>
            </Button>
            <p className="mt-4 text-[13px] leading-5 text-slate">
              {site.phoneDisplay} · {site.email}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
