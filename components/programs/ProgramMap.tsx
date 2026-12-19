"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  AMBIENTALIA_SITES,
  AMERICAS_FRAME_FULL,
  AMERICAS_FRAME_WIDE,
  AMERICAS_MAP_PATH,
  type MapFrame,
} from "@/lib/data/americas-map";
import type { ProgramColors } from "./types";

export interface ProgramMapCopy {
  titleA: string;
  titleB: string;
  body: string;
  ariaLabel: (fullName: string, country: string) => string;
}

interface ProgramMapProps {
  colors: ProgramColors;
  copy?: ProgramMapCopy;
  english?: boolean;
}

const DEFAULT_COPY: ProgramMapCopy = {
  titleA: "Un mismo proyecto,",
  titleB: "tres orillas",
  body:
    "Ambientalia se lleva adelante en sitios importantes para las aves playeras, sobre todo en lagos salados. Elegí un punto del mapa.",
  ariaLabel: (fullName, country) => `${fullName}, ${country}: ver la página del sitio`,
};

const siteCopy: Record<string, string> = {
  "/mar-chiquita":
    "Donde nació el programa: 21 localidades de Ansenuza, 8 meses y 62 proyectos comunitarios.",
  "/tucuman": "El sitio nuevo de 2026, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
  "/mono-lake": "El lago salado hermano en California y el intercambio juvenil de 2024.",
};

const pct = (value: number, start: number, size: number) => ((value - start) / size) * 100;

function viewBoxOf(frame: MapFrame) {
  return `${frame.x} ${frame.y} ${frame.width} ${frame.height}`;
}

export default function ProgramMap({ colors, copy = DEFAULT_COPY, english = false }: ProgramMapProps) {
  const [activeSite, setActiveSite] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = AMBIENTALIA_SITES.find((site) => site.href === activeSite);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const measure = () => {
      const el = stageRef.current;
      if (!el) return;
      setDims({ width: el.clientWidth, height: el.clientHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const CAMERA_ZOOM = 1.35;
  const cameraScale = (dims.width * CAMERA_ZOOM) / AMERICAS_FRAME_WIDE.width;
  const camera = (mapX: number, mapY: number) => ({
    x: Math.min(
      0,
      Math.max(
        dims.width - AMERICAS_FRAME_WIDE.width * cameraScale,
        dims.width / 2 - (mapX - AMERICAS_FRAME_WIDE.x) * cameraScale,
      ),
    ),
    y: Math.min(
      0,
      Math.max(
        dims.height - AMERICAS_FRAME_WIDE.height * cameraScale,
        dims.height / 2 - (mapY - AMERICAS_FRAME_WIDE.y) * cameraScale,
      ),
    ),
  });

  const monoSite = AMBIENTALIA_SITES.find((site) => site.href === "/mono-lake");
  const marSite = AMBIENTALIA_SITES.find((site) => site.href === "/mar-chiquita");
  const cameraFrom = camera(monoSite?.mapX ?? 364.3, monoSite?.mapY ?? 484.1);
  const cameraToRaw = camera(marSite?.mapX ?? 765, marSite?.mapY ?? 1007.7);
  const southEdge = AMERICAS_FRAME_WIDE.height;
  const cameraTo = {
    x: cameraToRaw.x,
    y: Math.max(
      cameraToRaw.y,
      dims.height + 192 + 24 - southEdge * cameraScale,
    ),
  };
  const cameraMid = { x: (cameraFrom.x + cameraTo.x) / 2, y: (cameraFrom.y + cameraTo.y) / 2 };
  const mapX = useTransform(scrollYProgress, [0, 0.55, 1], [cameraFrom.x, cameraMid.x, cameraTo.x]);
  const mapY = useTransform(scrollYProgress, [0, 0.55, 1], [cameraFrom.y, cameraMid.y, cameraTo.y]);

  const frames: { key: string; frame: MapFrame; className: string; aspect: string }[] = [
    {
      key: "full",
      frame: AMERICAS_FRAME_FULL,
      className: "md:hidden",
      aspect: `${AMERICAS_FRAME_FULL.width} / ${AMERICAS_FRAME_FULL.height}`,
    },
    {
      key: "wide",
      frame: AMERICAS_FRAME_WIDE,
      className: "hidden md:ml-auto md:mr-56 md:block md:h-[calc(100vh-12rem)] md:w-auto lg:mr-56",
      aspect: `${AMERICAS_FRAME_WIDE.width} / ${AMERICAS_FRAME_WIDE.height}`,
    },
  ];

  const renderMarkers = (frame: MapFrame, isWide: boolean) =>
    AMBIENTALIA_SITES.map((site, index) => {
      const left = pct(site.mapX, frame.x, frame.width);
      const top = pct(site.mapY, frame.y, frame.height);
      return (
        <motion.div
          key={`${frame.x}-${site.href}`}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${left}%`, top: `${top}%` }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.3 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 + index * 0.13, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href={site.href}
            aria-label={copy.ariaLabel(site.fullName, english && site.countryEn ? site.countryEn : site.country)}
            onMouseEnter={() => setActiveSite(site.href)}
            onFocus={() => {
              setActiveSite(site.href);
              setZoomed(true);
            }}
            onBlur={() => {
              setActiveSite(null);
              setZoomed(false);
            }}
            className="group relative flex h-4 w-4 cursor-pointer items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80"
          >
            <span
              aria-hidden="true"
              className="absolute h-6 w-6 rounded-full opacity-25 transition-all duration-300 group-hover:h-9 group-hover:w-9 group-hover:opacity-45 group-focus-visible:h-10 group-focus-visible:w-10 group-focus-visible:opacity-50"
              style={{ backgroundColor: colors.accent }}
            />
            <span
              aria-hidden="true"
              className="absolute rounded-full border transition-all duration-500 ease-out"
              style={{
                width: active?.href === site.href ? 30 : 22,
                height: active?.href === site.href ? 30 : 22,
                borderColor: active?.href === site.href ? colors.accent : "rgba(242,191,39,0.45)",
                opacity: active?.href === site.href ? 0.95 : 0.7,
              }}
            />
            <span
              aria-hidden="true"
              className="relative h-2.5 w-2.5 rounded-full border-2 border-white shadow-lg transition-transform duration-300 group-hover:scale-125 group-focus-visible:scale-150 md:h-3 md:w-3"
              style={{ backgroundColor: colors.accent }}
            />
            <span
              className={`absolute top-1/2 w-[150px] -translate-y-1/2 md:w-[180px] ${
                site.labelSide === "left"
                  ? "right-[calc(50%+14px)] text-right"
                  : "left-[calc(50%+14px)] text-left"
              }`}
            >
              <span className="block whitespace-nowrap font-fla text-[11px] leading-tight text-white md:text-[13px]">
                {site.name}
              </span>
              <span
                className="hidden text-[9px] uppercase leading-tight tracking-[0.14em] md:block"
                style={{ color: colors.accent }}
              >
                {english && site.countryEn ? site.countryEn : site.country}
              </span>
              <span className="mt-0.5 hidden text-[11px] leading-snug text-white/60 md:block">
                {english && site.taglineEn ? site.taglineEn : site.tagline}
              </span>
            </span>
          </Link>
        </motion.div>
      );
    });

  return (
    <section
      id="mapa-ambientalia"
      className="relative w-full overflow-hidden md:overflow-visible"
      style={{ background: "linear-gradient(160deg, #052a1e 0%, #0a4531 55%, #093a29 100%)" }}
    >
      <div className="relative w-full">

        <div className="pointer-events-none relative left-0 top-0 z-20 max-w-md px-4 pt-52 pb-2 md:hidden">
          <h2 className="text-4xl leading-[0.95] text-white md:text-5xl lg:text-6xl font-fla">
            {copy.titleA}
            <br />
            <span style={{ color: colors.accent }}>{copy.titleB}</span>
          </h2>
          <p
            className="mt-6 max-w-sm text-sm text-white/70 md:mt-8 md:text-base lg:text-lg"
            style={{ textAlign: "left" }}
          >
            {copy.body}
          </p>
        </div>

        <div className="relative w-full md:hidden" style={{ aspectRatio: `${AMERICAS_FRAME_FULL.width} / ${AMERICAS_FRAME_FULL.height}` }}>
          <div
            className="absolute inset-0"
            style={{
              transform: zoomed ? "scale(1.08)" : "scale(1)",
              transformOrigin: active
                ? `${pct(active.mapX, AMERICAS_FRAME_FULL.x, AMERICAS_FRAME_FULL.width)}% ${pct(active.mapY, AMERICAS_FRAME_FULL.y, AMERICAS_FRAME_FULL.height)}%`
                : "50% 50%",
              transition: reduceMotion ? "none" : "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <svg viewBox={viewBoxOf(AMERICAS_FRAME_FULL)} className="h-full w-full" aria-hidden="true" focusable="false">
              <path
                d={AMERICAS_MAP_PATH}
                fill="rgba(255,255,255,0.07)"
                stroke="rgba(216,238,203,0.5)"
                strokeWidth="1.6"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{ transition: reduceMotion ? "none" : "opacity 400ms ease", opacity: active ? 0.4 : 1 }}
              />
            </svg>
            {renderMarkers(AMERICAS_FRAME_FULL, false)}
          </div>
        </div>

        <div ref={scrollRef} className="relative hidden md:block md:h-[300vh]">
          <div ref={stageRef} className="sticky top-[12rem] h-[calc(100vh-12rem)] overflow-hidden">
            <div className="pointer-events-none absolute left-8 top-4 z-30 hidden max-w-xs md:block">
              <h2 className="text-5xl leading-[0.95] text-white lg:text-6xl font-fla">
                {copy.titleA}
                <br />
                <span style={{ color: colors.accent }}>{copy.titleB}</span>
              </h2>
              <p
                className="mt-6 max-w-[16rem] text-sm text-white/70"
                style={{ textAlign: "left" }}
              >
                {copy.body}
              </p>
            </div>
            <motion.div
              style={{
                x: reduceMotion ? 0 : mapX,
                y: reduceMotion ? 0 : mapY,
                width: reduceMotion ? "100%" : `${CAMERA_ZOOM * 100}%`,
              }}
              className="absolute left-0 top-0"
            >
              <div
                ref={mapRef}
                className="relative w-full"
                style={{ aspectRatio: `${AMERICAS_FRAME_WIDE.width} / ${AMERICAS_FRAME_WIDE.height}` }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    transform: zoomed ? "scale(1.08)" : "scale(1)",
                    transformOrigin: active
                      ? `${pct(active.mapX, AMERICAS_FRAME_WIDE.x, AMERICAS_FRAME_WIDE.width)}% ${pct(active.mapY, AMERICAS_FRAME_WIDE.y, AMERICAS_FRAME_WIDE.height)}%`
                      : "50% 50%",
                    transition: reduceMotion ? "none" : "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <svg viewBox={viewBoxOf(AMERICAS_FRAME_WIDE)} className="h-full w-full" aria-hidden="true" focusable="false">
                    <path
                      d={AMERICAS_MAP_PATH}
                      fill="rgba(255,255,255,0.07)"
                      stroke="rgba(216,238,203,0.5)"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                      style={{ transition: reduceMotion ? "none" : "opacity 400ms ease", opacity: active ? 0.4 : 1 }}
                    />
                  </svg>
                  {renderMarkers(AMERICAS_FRAME_WIDE, true)}
                </div>
                {active && (
                  <div
                    className="pointer-events-none absolute z-30 hidden w-64 md:block"
                    style={{
                      left: `${pct(active.mapX, AMERICAS_FRAME_WIDE.x, AMERICAS_FRAME_WIDE.width)}%`,
                      top: `${pct(active.mapY, AMERICAS_FRAME_WIDE.y, AMERICAS_FRAME_WIDE.height)}%`,
                      transform:
                        pct(active.mapY, AMERICAS_FRAME_WIDE.y, AMERICAS_FRAME_WIDE.height) < 35
                          ? "translate(-50%, 28px)"
                          : "translate(-50%, calc(-100% - 28px))",
                    }}
                  >
                    <div className="rounded-2xl border border-white/15 bg-[#052a1e]/90 p-4 shadow-xl backdrop-blur-sm">
                      <p className="font-fla text-lg text-white" style={{ textAlign: "left" }}>{active.fullName}</p>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.16em]" style={{ color: colors.accent, textAlign: "left" }}>
                        {active.country}
                      </p>
                      <p className="mt-2 text-sm leading-snug text-white/75" style={{ textAlign: "left" }}>{siteCopy[active.href]}</p>
                      <p className="mt-3 text-sm font-fla text-white" style={{ textAlign: "left" }}>Ver la página →</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-2xl gap-3 px-4 pb-14 md:hidden">
        {AMBIENTALIA_SITES.map((site) => (
          <Link
            key={site.href}
            href={site.href}
            className="rounded-2xl border border-white/15 bg-white/5 p-4 transition-colors hover:bg-white/10"
          >
            <p className="font-fla text-lg text-white" style={{ textAlign: "left" }}>{site.fullName}</p>
            <p
              className="mt-0.5 text-xs uppercase tracking-[0.16em]"
              style={{ color: colors.accent, textAlign: "left" }}
            >
              {english && site.countryEn ? site.countryEn : site.country}
            </p>
            <p className="mt-2 text-sm leading-snug text-white/75" style={{ textAlign: "left" }}>
              {siteCopy[site.href]}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
