"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { AMBIENTALIA_DATA } from "@/lib/data/programs";
import type { ProgramColors } from "./types";

export interface PlaceSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface PlaceFact {
  value: string;
  label: string;
}

export interface PlaceLink {
  name: string;
  href: string;
  detail: string;
}

export interface PlaceContent {
  title: string;
  region: string;
  coordinates: string;
  lead: string;
  facts: PlaceFact[];
  sections: PlaceSection[];
  otherPlaces: PlaceLink[];
}

interface PlacePageProps {
  es: PlaceContent;
  en: PlaceContent;
}

const colors: ProgramColors = AMBIENTALIA_DATA.colors;

const CHROME = {
  es: {
    siteLabel: "Sitio del programa",
    others: "Los otros sitios",
    back: "Volver a Experiencia Ambientalia",
    write: "Escribir a la fundación",
  },
  en: {
    siteLabel: "Program site",
    others: "The other sites",
    back: "Back to Experiencia Ambientalia",
    write: "Write to the foundation",
  },
};

export default function PlacePage({ es, en }: PlacePageProps) {
  const { i18n } = useTranslation();
  const isEn = i18n.language.startsWith("en");
  const content = isEn ? en : es;
  const chrome = isEn ? CHROME.en : CHROME.es;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#f4f9ee_18%,#ffffff_42%,#ffffff_100%)]">
      <div className="container mx-auto px-4 pb-16 pt-[9.5rem] md:pb-24 md:pt-[10rem]">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/programas/ambientalia"
            className="inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-800"
          >
            <span aria-hidden="true">←</span> Experiencia Ambientalia
          </Link>

          <header className="mt-6">
            <p
              className="mb-2 text-xs uppercase tracking-[0.18em]"
              style={{ color: colors.secondary }}
            >
              {chrome.siteLabel}
            </p>
            <h1 className="text-4xl leading-tight md:text-5xl font-fla" style={{ color: colors.primary }}>
              {content.title}
            </h1>
            <p className="mt-3 text-base text-gray-600 md:text-lg">{content.region}</p>
            <p className="mt-1 text-sm text-gray-400">{content.coordinates}</p>
          </header>

          <p className="mt-6 text-lg leading-relaxed text-gray-700 md:text-xl">{content.lead}</p>

          <dl className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
            {content.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border p-4"
                style={{ borderColor: `${colors.primary}22`, backgroundColor: `${colors.primary}0a` }}
              >
                <dt className="text-xs text-gray-500">{fact.label}</dt>
                <dd className="mt-1 text-xl font-fla md:text-2xl" style={{ color: colors.primary }}>
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 space-y-8 md:mt-12 md:space-y-10">
            {content.sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-2xl md:text-3xl font-fla" style={{ color: colors.secondary }}>
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-relaxed text-gray-700">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.items && (
                  <ul className="mt-4 space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-2 text-base text-gray-700">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 flex-none rounded-full"
                          style={{ backgroundColor: colors.accent }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-12 md:mt-16">
            <h2 className="mb-4 text-2xl md:text-3xl font-fla" style={{ color: colors.secondary }}>
              {chrome.others}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.otherPlaces.map((place) => (
                <Link
                  key={place.href}
                  href={place.href}
                  className="rounded-2xl border p-5 transition-colors hover:bg-white"
                  style={{ borderColor: `${colors.primary}22` }}
                >
                  <p className="font-fla text-lg" style={{ color: colors.primary }}>
                    {place.name}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{place.detail}</p>
                </Link>
              ))}
            </div>
          </section>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/programas/ambientalia"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: colors.primary }}
            >
              {chrome.back}
            </Link>
            <Link
              href="/contactanos"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm transition-colors hover:bg-white"
              style={{ borderColor: `${colors.primary}44`, color: colors.primary }}
            >
              {chrome.write}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
