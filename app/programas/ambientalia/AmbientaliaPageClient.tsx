"use client";

import Image from "next/image";
import Link from "next/link";
import { Fraunces } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import ProgramMap, { type ProgramMapCopy } from "@/components/programs/ProgramMap";
import Falaropo from "@/components/programs/ambientalia/Falaropo";
import { AMBIENTALIA_DATA } from "@/lib/data/programs";
import { AMBIENTALIA_DATA_EN } from "@/lib/data/programs-en";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--amb-display",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

const TEXTS = {
  es: {
    home: "Inicio",
    programs: "Programas",
    current: "En curso",
    sponsorsLabel: "Con el apoyo de",
    mapTitleA: "Un mismo proyecto,",
    mapTitleB: "tres orillas",
    mapBody:
      "Ambientalia se lleva adelante en sitios importantes para las aves playeras, sobre todo en lagos salados. Elegí un punto del mapa.",
    wetlandKicker: "Laguna Mar Chiquita",
    wetlandTitleA: "Todo empieza",
    wetlandTitleB: "en una laguna",
    wetlandLead:
      "El humedal salado más grande de Argentina. Ahí nació Experiencia Ambientalia en 2021 y desde entonces el programa se repite cada año en otros lagos salados del continente, con los jóvenes como protagonistas.",
    wetlandNote:
      "Ocho meses de recorrido, gratis, con encuentros presenciales, clases virtuales y salidas de campo.",
    journeyKicker: "El recorrido",
    journeyTitleA: "Ocho meses",
    journeyTitleB: "de vuelo",
    journeyLead:
      "El programa se sigue como se sigue a una bandada: parada por parada. Estas son las seis del año.",
    stops: [
      {
        title: "Arrancan los docentes",
        body: "Antes de que entren los chicos, los docentes se capacitan sobre la región de Ansenuza y se llevan herramientas para enseñar el humedal en el aula.",
        stages: [0],
      },
      {
        title: "El aula se abre al humedal",
        body: "Clases cortas, desafíos y juegos sobre ecología para empezar a mirar el ecosistema con otros ojos.",
        stages: [1, 7],
      },
      {
        title: "Barro y binoculares",
        body: "Visitas a cada escuela y salidas de campo para ver la biodiversidad del humedal con los propios ojos.",
        stages: [2, 3],
      },
      {
        title: "Del otro lado del continente",
        body: "Intercambios con jóvenes de otros lagos salados, como Mono Lake en California, y acciones junto a la comunidad.",
        stages: [4, 5],
      },
      {
        title: "Cada bandada vuela sola",
        body: "Seguimiento personalizado para que cada equipo saque adelante su proyecto y crezca en el camino.",
        stages: [6],
      },
      {
        title: "La feria y el foro",
        body: "Cada equipo presenta lo que implementó en su comunidad y el año cierra con el Foro de Líderes Ambientales.",
        stages: [8, 9],
      },
    ],
    shoresKicker: "Las tres orillas",
    shoresTitleA: "Un mismo proyecto,",
    shoresTitleB: "tres orillas",
    shoresLead: "El programa viaja con las aves. Estas son las tres orillas que hoy sostienen la experiencia.",
    shoresCta: "Conocer el sitio",
    places: [
      {
        href: "/mar-chiquita",
        name: "Laguna de Mar Chiquita",
        country: "Argentina",
        detail: "Donde nació el programa: 21 localidades de Ansenuza, 8 meses y 62 proyectos comunitarios.",
      },
      {
        href: "/tucuman",
        name: "Tucumán",
        country: "Argentina",
        detail: "El sitio nuevo de 2026, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
      },
      {
        href: "/mono-lake",
        name: "Mono Lake",
        country: "Estados Unidos",
        detail: "El lago salado hermano en California y el intercambio juvenil de 2024.",
      },
    ],
    whoKicker: "Quiénes participan",
    whoTitleA: "La escuela",
    whoTitleB: "como punto de partida",
    whoLead:
      "Estudiantes de 4º a 7º año de escuelas secundarias de la región de Ansenuza, organizados en equipos con un docente tutor.",
    whoFacts: ["4º a 7º año", "Equipos de 3 a 7 estudiantes", "Con docente tutor"],
    whoPlacesLabel: "Localidades",
    enrollmentNote: "Inscripciones cerradas",
    legacyKicker: "Lo que dejan los proyectos",
    legacyTitleA: "Lo que empieza",
    legacyTitleB: "en el aula",
    legacyLead: "Los proyectos no terminan en la escuela: algunos llegaron a la política pública.",
    galleryKicker: "El programa, en fotos",
    blogKicker: "En el blog de FLA",
    faqKicker: "Preguntas frecuentes",
    ctaTitle: "Sumate a la próxima bandada",
    ctaBody: "Escribinos si querés llevar Experiencia Ambientalia a tu escuela o acompañar el programa.",
    ctaButton: "Contactanos",
    backToPrograms: "Ver todos los programas",
  },
  en: {
    home: "Home",
    programs: "Programs",
    current: "Ongoing",
    sponsorsLabel: "With the support of",
    mapTitleA: "One project,",
    mapTitleB: "three shores",
    mapBody:
      "Ambientalia runs at sites that matter for shorebirds, above all salt lakes. Pick a point on the map.",
    wetlandKicker: "Laguna Mar Chiquita",
    wetlandTitleA: "It all starts",
    wetlandTitleB: "in a lagoon",
    wetlandLead:
      "The largest salt wetland in Argentina. Experiencia Ambientalia was born there in 2021, and since then the program has been repeated every year at other salt lakes across the continent, with young people at the centre.",
    wetlandNote:
      "Eight months long, free, with in-person meetups, virtual classes and field trips.",
    journeyKicker: "The journey",
    journeyTitleA: "Eight months",
    journeyTitleB: "of flight",
    journeyLead:
      "The program is followed the way you follow a flock: stop by stop. These are the six stops of the year.",
    stops: [
      {
        title: "Teachers go first",
        body: "Before the students come in, teachers are trained on the Ansenuza region and take tools back to teach the wetland in class.",
        stages: [0],
      },
      {
        title: "The classroom opens to the wetland",
        body: "Short classes, challenges and games about ecology to start looking at the ecosystem with new eyes.",
        stages: [1, 7],
      },
      {
        title: "Mud and binoculars",
        body: "Visits to every school and field trips to see the wetland's biodiversity with your own eyes.",
        stages: [2, 3],
      },
      {
        title: "Across the continent",
        body: "Exchanges with young people from other salt lakes, such as Mono Lake in California, and actions with the community.",
        stages: [4, 5],
      },
      {
        title: "Every flock flies on its own",
        body: "One-to-one follow-up so each team can carry its project forward and grow along the way.",
        stages: [6],
      },
      {
        title: "The fair and the forum",
        body: "Each team presents what it implemented in its community, and the year closes with the Environmental Leaders Forum.",
        stages: [8, 9],
      },
    ],
    shoresKicker: "Three shores",
    shoresTitleA: "One project,",
    shoresTitleB: "three shores",
    shoresLead: "The program travels with the birds. These are the three shores that hold the experience today.",
    shoresCta: "Visit the site",
    places: [
      {
        href: "/mar-chiquita",
        name: "Laguna de Mar Chiquita",
        country: "Argentina",
        detail: "Where the program began: 21 towns in Ansenuza, 8 months and 62 community projects.",
      },
      {
        href: "/tucuman",
        name: "Tucumán",
        country: "Argentina",
        detail: "The new 2026 site, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
      },
      {
        href: "/mono-lake",
        name: "Mono Lake",
        country: "United States",
        detail: "The sister salt lake in California and the 2024 youth exchange.",
      },
    ],
    whoKicker: "Who takes part",
    whoTitleA: "School",
    whoTitleB: "as the starting point",
    whoLead:
      "Students in the last four years of secondary school in the Ansenuza region, organised in teams with a teacher as tutor.",
    whoFacts: ["Last four years", "Teams of 3 to 7 students", "With a teacher tutor"],
    whoPlacesLabel: "Towns",
    enrollmentNote: "Enrollment closed",
    legacyKicker: "What the projects leave behind",
    legacyTitleA: "What starts",
    legacyTitleB: "in the classroom",
    legacyLead: "Projects do not end at school: some of them reached public policy.",
    galleryKicker: "The program, in photos",
    blogKicker: "On FLA's blog",
    faqKicker: "Frequently asked questions",
    ctaTitle: "Join the next flock",
    ctaBody: "Write to us if you want to bring Experiencia Ambientalia to your school or support the program.",
    ctaButton: "Contact us",
    backToPrograms: "See all programs",
  },
};

export default function AmbientaliaPageClient() {
  const { i18n } = useTranslation();
  const isEn = i18n.language.startsWith("en");
  const data = isEn ? AMBIENTALIA_DATA_EN : AMBIENTALIA_DATA;
  const t = isEn ? TEXTS.en : TEXTS.es;
  const reduceMotion = useReducedMotion();

  const journeyRef = useRef<HTMLDivElement | null>(null);
  const routeRef = useRef<SVGSVGElement | null>(null);
  const birdRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const wrap = journeyRef.current;
    const svg = routeRef.current;
    const bird = birdRef.current;
    if (!wrap || !svg || !bird) return;
    const path = svg.querySelector("path");
    if (!path) return;

    const dots = Array.from(wrap.querySelectorAll<HTMLElement>("[data-dot]"));
    const cards = Array.from(wrap.querySelectorAll<HTMLElement>("[data-card]"));
    let length = 0;

    const update = () => {
      if (!length) return;
      const rect = wrap.getBoundingClientRect();
      const start = window.innerHeight * 0.72;
      const span = Math.max(1, rect.height - window.innerHeight * 0.3);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / span));
      path.style.strokeDashoffset = String(length * (1 - progress));
      const point = path.getPointAtLength(Math.max(1, length * progress));
      bird.style.transform = `translate(${point.x - 34}px, ${point.y - 24}px)`;
      const frontier = rect.top + point.y + 30;
      dots.forEach((dot, index) => {
        const r = dot.getBoundingClientRect();
        const passed = r.top + r.height / 2 < frontier;
        dot.dataset.active = passed ? "true" : "false";
        if (cards[index]) cards[index].dataset.active = passed ? "true" : "false";
      });
    };

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      const points = dots.map((dot) => {
        const r = dot.getBoundingClientRect();
        return { x: 60, y: r.top - rect.top + r.height / 2 };
      });
      if (points.length < 2) return;
      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i += 1) {
        const prev = points[i - 1];
        const cur = points[i];
        const mid = (prev.y + cur.y) / 2;
        const bend = i % 2 === 0 ? 46 : -46;
        d += ` C ${prev.x + bend} ${mid}, ${cur.x - bend} ${mid}, ${cur.x} ${cur.y}`;
      }
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      update();
    };

    build();
    const onScroll = () => requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", build);
    window.addEventListener("load", build);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", build);
      window.removeEventListener("load", build);
    };
  }, [reduceMotion, isEn]);

  const ink = "#052a1e";
  const primary = data.colors.primary;
  const secondary = data.colors.secondary;
  const accent = data.colors.accent;
  const paper = "#f7f4e7";

  const mapCopy: ProgramMapCopy = {
    titleA: t.mapTitleA,
    titleB: t.mapTitleB,
    body: t.mapBody,
    ariaLabel: (fullName, country) =>
      isEn ? `${fullName}, ${country}: see the site page` : `${fullName}, ${country}: ver la página del sitio`,
  };

  const facts = data.stats.slice(0, 4);
  const stories = data.successStories.slice(0, 2);
  const images = (data.gallery.images ?? []).slice(0, 3);
  const towns = data.requirements[1] ?? "";

  return (
    <main className={display.variable} style={{ background: paper, color: ink, paddingTop: 129 }}>
      <div className="border-b border-black/5" style={{ background: "#fbfaf3" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-black/45">
            <Link href="/" className="transition-colors hover:text-black/80">
              {t.home}
            </Link>
            <span className="px-2">/</span>
            <Link href="/programas" className="transition-colors hover:text-black/80">
              {t.programs}
            </Link>
            <span className="px-2">/</span>
            <span className="text-black/70">{data.title}</span>
          </nav>
          <span
            className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{ background: `${primary}14`, color: primary }}
          >
            {t.current}
          </span>
        </div>
      </div>

      <ProgramMap colors={data.colors} copy={mapCopy} english={isEn} />

      <section className="border-y border-black/5" style={{ background: "#fbfaf3" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-7 sm:flex-row sm:justify-between">
          <p
            className="text-[11px] uppercase tracking-[0.22em] text-black/40"
            style={{ textAlign: "left" }}
          >
            {t.sponsorsLabel}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {data.sponsors.map((sponsor) => (
              <span
                key={sponsor.name}
                className="text-sm font-semibold tracking-[0.08em]"
                style={{ color: `${ink}99` }}
              >
                {sponsor.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="humedal" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 12%, rgba(2,115,83,0.10), transparent 42%), radial-gradient(circle at 82% 78%, rgba(86,140,48,0.12), transparent 46%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-28">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
              {t.wetlandKicker}
            </p>
            <h2
              className="text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.92] tracking-tight"
              style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
            >
              {t.wetlandTitleA}
              <br />
              <span style={{ fontStyle: "italic", color: primary }}>{t.wetlandTitleB}</span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-black/70" style={{ textAlign: "left" }}>
              {t.wetlandLead}
            </p>
            <p className="mt-5 max-w-md border-l-2 pl-4 text-sm leading-relaxed text-black/55" style={{ borderColor: accent, textAlign: "left" }}>
              {t.wetlandNote}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-9">
            {facts.map((fact) => (
              <div key={fact.label}>
                <p
                  className="text-[clamp(2.6rem,5vw,3.8rem)] leading-none"
                  style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, color: primary }}
                >
                  {fact.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-black/45" style={{ textAlign: "left" }}>
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="recorrido" className="relative overflow-hidden" style={{ background: ink }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(242,191,39,0.5) 0 1px, transparent 1px 74px)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="max-w-2xl">
            <p className="mb-5 text-[11px] uppercase tracking-[0.26em]" style={{ color: accent, textAlign: "left" }}>
              {t.journeyKicker}
            </p>
            <h2
              className="text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.92] text-white"
              style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
            >
              {t.journeyTitleA}{" "}
              <span style={{ fontStyle: "italic", color: accent }}>{t.journeyTitleB}</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65" style={{ textAlign: "left" }}>
              {t.journeyLead}
            </p>
          </div>

          <div ref={journeyRef} className="relative mt-16 md:mt-24">
            <svg
              ref={routeRef}
              className="pointer-events-none absolute left-0 top-0 hidden h-full w-[120px] md:block"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="none"
                stroke={accent}
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.55"
                style={reduceMotion ? { strokeDasharray: "none" } : undefined}
              />
            </svg>
            <div
              ref={birdRef}
              className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
              style={reduceMotion ? { transform: "translate(26px, 0px)" } : undefined}
            >
              <Falaropo size={68} color={accent} />
            </div>

            <div className="space-y-6 md:space-y-10">
              {t.stops.map((stop, index) => {
                const detail = stop.stages
                  .map((stageIndex) => data.stages[stageIndex]?.title)
                  .filter(Boolean)
                  .join(" · ");
                return (
                  <div key={stop.title} className="flex items-start gap-5 md:gap-10">
                    <div className="relative flex w-4 shrink-0 justify-center self-stretch pt-8 md:w-[120px]">
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 border-l border-dashed md:hidden"
                        style={{ borderColor: `${accent}44` }}
                      />
                      <span
                        data-dot
                        className="relative block h-2.5 w-2.5 rounded-full transition-all duration-500 data-[active=true]:scale-150 md:h-3 md:w-3"
                        style={{ background: accent, boxShadow: `0 0 0 6px ${accent}22` }}
                      />
                    </div>
                    <motion.div
                      data-card
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="flex-1 rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-colors duration-500 data-[active=true]:border-[#f2bf27]/45 data-[active=true]:bg-white/[0.07] md:p-8"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className="text-xs font-semibold tracking-[0.2em]"
                          style={{ color: accent }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-white"
                          style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
                        >
                          {stop.title}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65" style={{ textAlign: "left" }}>
                        {stop.body}
                      </p>
                      {detail && (
                        <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-white/35" style={{ textAlign: "left" }}>
                          {detail}
                        </p>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="orillas" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <p className="mb-5 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
          {t.shoresKicker}
        </p>
        <h2
          className="max-w-2xl text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[0.94]"
          style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
        >
          {t.shoresTitleA}{" "}
          <span style={{ fontStyle: "italic", color: primary }}>{t.shoresTitleB}</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-black/65" style={{ textAlign: "left" }}>
          {t.shoresLead}
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.places.map((place, index) => (
            <motion.div
              key={place.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={place.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#027353]/40 hover:shadow-[0_18px_40px_-24px_rgba(5,42,30,0.5)]"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: secondary, textAlign: "left" }}>
                    {place.country}
                  </p>
                  <h3
                    className="mt-3 text-2xl leading-tight"
                    style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
                  >
                    {place.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/60" style={{ textAlign: "left" }}>
                    {place.detail}
                  </p>
                </div>
                <span
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: primary }}
                >
                  {t.shoresCta}
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="participar" style={{ background: "#eef3e4" }}>
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:items-start md:py-28">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
              {t.whoKicker}
            </p>
            <h2
              className="text-[clamp(2.3rem,5vw,3.9rem)] leading-[0.94]"
              style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
            >
              {t.whoTitleA}
              <br />
              <span style={{ fontStyle: "italic", color: primary }}>{t.whoTitleB}</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-black/70" style={{ textAlign: "left" }}>
              {t.whoLead}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {t.whoFacts.map((fact) => (
                <span
                  key={fact}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-medium"
                  style={{ borderColor: `${primary}33`, color: ink, background: "#ffffffb3" }}
                >
                  {fact}
                </span>
              ))}
            </div>
            <p
              className="mt-7 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
              style={{ background: `${ink}0f`, color: `${ink}aa` }}
            >
              {data.enrollmentInfo.availablePeriod || t.enrollmentNote}
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/80 p-7">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/40" style={{ textAlign: "left" }}>
              {t.whoPlacesLabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-black/65" style={{ textAlign: "left" }}>
              {towns}
            </p>
            <p className="mt-6 border-t border-black/10 pt-5 text-sm leading-relaxed text-black/55" style={{ textAlign: "left" }}>
              {data.enrollmentInfo.description}
            </p>
          </div>
        </div>
      </section>

      <section id="proyectos" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <p className="mb-5 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
          {t.legacyKicker}
        </p>
        <h2
          className="max-w-2xl text-[clamp(2.3rem,5vw,3.9rem)] leading-[0.94]"
          style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
        >
          {t.legacyTitleA}{" "}
          <span style={{ fontStyle: "italic", color: primary }}>{t.legacyTitleB}</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-black/65" style={{ textAlign: "left" }}>
          {t.legacyLead}
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {stories.map((story, index) => (
            <motion.article
              key={story.title}
              initial={{ opacity: 0, y: 26, rotate: index === 0 ? -1.4 : 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: index === 0 ? -1.1 : 0.9 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-sm p-8 shadow-[0_16px_34px_-26px_rgba(5,42,30,0.6)]"
              style={{ background: "#fffdf4" }}
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 left-8 h-6 w-24 rotate-[-2deg]"
                style={{ background: `${accent}66` }}
              />
              <h3
                className="text-2xl leading-tight"
                style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
              >
                {story.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/65" style={{ textAlign: "left" }}>
                {story.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="galeria" style={{ background: "#f2efe2" }}>
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-24">
          <p className="mb-8 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
            {t.galleryKicker}
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {images.map((src, index) => (
              <motion.figure
                key={src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-3deg]"
                  style={{ background: `${accent}80` }}
                />
                <div className="overflow-hidden rounded-sm bg-black/5">
                  <Image
                    src={src}
                    alt={`Experiencia Ambientalia ${index + 1}`}
                    width={720}
                    height={540}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="h-56 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="mb-6 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
          {t.blogKicker}
        </p>
        <div className="divide-y divide-black/10 border-y border-black/10">
          {data.blogPosts.map((post) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 py-5 transition-colors hover:text-[#027353]"
            >
              <span className="text-base leading-snug md:text-lg" style={{ textAlign: "left" }}>
                {post.title}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-sm transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: primary }}
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="preguntas" className="mx-auto max-w-3xl px-4 pb-20 md:pb-28">
        <p className="mb-6 text-[11px] uppercase tracking-[0.26em]" style={{ color: secondary, textAlign: "left" }}>
          {t.faqKicker}
        </p>
        <div className="divide-y divide-black/10 border-t border-black/10">
          {data.faqs.map((faq) => (
            <details key={faq.question} className="group py-4">
              <summary
                className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium leading-snug"
                style={{ textAlign: "left" }}
              >
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-lg leading-none transition-transform duration-300 group-open:rotate-45"
                  style={{ color: primary }}
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-black/65" style={{ textAlign: "left" }}>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden" style={{ background: ink }}>
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:py-24">
          <div className="max-w-xl">
            <h2
              className="text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] text-white"
              style={{ fontFamily: "var(--amb-display), Georgia, serif", fontWeight: 600, textAlign: "left" }}
            >
              {t.ctaTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/65" style={{ textAlign: "left" }}>
              {t.ctaBody}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contactanos"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03]"
                style={{ background: accent, color: ink }}
              >
                {t.ctaButton}
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/programas"
                className="text-sm font-medium text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {t.backToPrograms}
              </Link>
            </div>
          </div>
          <div className="relative hidden shrink-0 md:block">
            <Falaropo size={220} color={accent} />
          </div>
        </div>
      </section>
    </main>
  );
}
