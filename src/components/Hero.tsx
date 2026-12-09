// Tailwind Plus — Heroes / "Split with code example" (sans logo ni badge "What's new"),
// couleurs X-TRACK, fenêtre de code remplacée par l'animation TruckDataFlow.
// Animation d'entrée : classes .hero-* définies dans globals.css.
import type { CSSProperties } from "react";
import TruckDataFlow from "./truck-data-flow/TruckDataFlow";

// Titre découpé en mots pour l'apparition mot par mot
const TITLE: { text: string; accent?: boolean }[] = [
  { text: "La nouvelle génération de" },
  { text: "sécurité connectée", accent: true },
  { text: "pour les flottes de camions" },
];

const WORD_START = 0.15; // s
const WORD_STEP = 0.07; // s entre deux mots

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  let i = 0;
  const words = TITLE.flatMap((part) =>
    part.text.split(" ").map((w) => ({ w, accent: part.accent, d: WORD_START + i++ * WORD_STEP }))
  );
  const afterTitle = WORD_START + words.length * WORD_STEP;

  return (
    <section id="top" className="bg-ink-900 font-inter">
      <div className="relative isolate overflow-hidden bg-linear-to-b from-brand-deep/10">
        <div className="w-full pt-24 pb-56 sm:pb-72 lg:grid lg:min-h-screen lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:px-8 lg:pt-40 lg:pb-96">
          <div className="px-6 sm:pl-10 lg:pr-0 lg:pl-12">
            <div>
              <div className="max-w-2xl">
                <h1
                  aria-label={TITLE.map((p) => p.text).join(" ")}
                  className="text-5xl font-semibold tracking-tight text-pretty text-white sm:text-7xl"
                >
                  {words.map(({ w, accent, d }, k) => (
                    <span key={k} aria-hidden="true">
                      <span
                        className={`hero-word ${accent ? "text-brand-bright" : ""}`}
                        style={delay(d)}
                      >
                        {w}
                      </span>{" "}
                    </span>
                  ))}
                </h1>
                <p
                  className="hero-rise mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8"
                  style={delay(afterTitle + 0.05)}
                >
                  Surveillez, sécurisez et pilotez vos véhicules grâce à un
                  boîtier intelligent conçu pour le transport professionnel.
                </p>
                <div
                  className="hero-rise mt-10 flex items-center gap-x-6"
                  style={delay(afterTitle + 0.2)}
                >
                  <a
                    href="#contact"
                    className="rounded-md bg-brand px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-brand-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Demander une démo
                  </a>
                  <a href="#points-cles" className="text-sm/6 font-semibold text-white">
                    Découvrir la solution <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 px-6 sm:mt-24 md:max-w-3xl lg:mt-0 lg:w-screen lg:px-0">
            <div
              aria-hidden="true"
              style={delay(0)}
              className="hero-sweep absolute inset-y-0 right-1/2 -z-10 -mr-10 w-[200%] skew-x-[-30deg] bg-gray-800/30 shadow-xl ring-1 shadow-brand-bright/10 ring-white/5 md:-mr-20 lg:-mr-36"
            />
            <div className="hero-frame shadow-lg md:rounded-3xl" style={delay(0.35)}>
              <div className="relative bg-ink-900 [clip-path:inset(0)] md:[clip-path:inset(0_round_var(--radius-3xl))] lg:max-w-3xl">
                {/* Animation : flux de données camion → boîtier (canvas) */}
                <TruckDataFlow fit="contain" className="block w-full" />
                {/* Reflet lumineux qui traverse le cadre une fois */}
                <div aria-hidden="true" className="hero-shine" style={delay(1.3)} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-white/10 ring-inset md:rounded-3xl"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-ink-900 sm:h-32" />
      </div>
    </section>
  );
}
