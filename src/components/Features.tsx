// Tailwind Plus — Bento grids (version sombre), étendu à 6 cases :
// lg : 4 colonnes × 2 lignes
// [ 0 1 3 5 ]
// [ 0 2 4 5 ]
import type { ComponentType } from "react";
import { MapPin } from "lucide-react";
import { features } from "@/lib/content";
import Reveal from "./Reveal";
import TypingCode from "./TypingCode";
import GeoTooltip from "./GeoTooltip";
import { BellRingIcon, BluetoothWavesIcon, BoltChargeIcon, ShieldFillIcon } from "./icons/animated-icons";

function CellText({ title, text }: { title: string; text: string }) {
  return (
    <>
      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
        {title}
      </p>
      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
        {text}
      </p>
    </>
  );
}

/** Case "moyenne" (colonnes du milieu) : texte + visuel icône */
function SmallCell({
  icon: Icon,
  title,
  text,
  className = "",
  radius = "",
  delay = 0,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  className?: string;
  radius?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={`group relative [transition:opacity_0.7s_ease,transform_0.7s_cubic-bezier(0.2,0.7,0.2,1),scale_0.2s_ease-out] hover:z-10 hover:scale-[1.02] ${className}`}>
      <div className={`absolute inset-px rounded-lg bg-gray-800 ${radius}`} />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
        <div className="px-8 pt-8 sm:px-10 sm:pt-10">
          <CellText title={title} text={text} />
        </div>
        <div className="flex flex-1 items-center justify-center px-8 max-lg:pt-10 max-lg:pb-12 sm:px-10 lg:py-8">
          <Icon className="size-16 stroke-1 text-brand-bright" />
        </div>
      </div>
      <div
        className={`pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 ${radius}`}
      />
    </Reveal>
  );
}

export default function Features() {
  const [geo, antivol, bluetooth, alertes, plug, data] = features;

  return (
    <section id="fonctionnalites" className="py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <Reveal>
          <h2 className="mx-auto max-w-lg text-center font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
            Un boîtier, tout ce dont votre flotte a besoin
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-4 lg:grid-rows-2">
          {/* 0 — Géolocalisation (grande case gauche, mockup téléphone) */}
          <Reveal delay={150} className="group relative [transition:opacity_0.7s_ease,transform_0.7s_cubic-bezier(0.2,0.7,0.2,1),scale_0.2s_ease-out] hover:z-10 hover:scale-[1.02] lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-gray-800 max-lg:rounded-t-4xl lg:rounded-l-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)] lg:rounded-l-[calc(2rem+1px)]">
              <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                <CellText title={geo.title} text={geo.text} />
              </div>
              <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-sm">
                <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-[12cqw] border-x-[3cqw] border-t-[3cqw] border-gray-700 bg-gray-900 outline outline-white/20">
                  {/* Écran : carte stylisée */}
                  <div
                    className="relative size-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  >
                    <svg
                      viewBox="0 0 200 400"
                      preserveAspectRatio="none"
                      className="absolute inset-0 size-full"
                      fill="none"
                    >
                      <path
                        d="M30 390 C 60 320, 150 300, 120 230 S 50 150, 110 90 S 170 40, 150 10"
                        stroke="#4d90ff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="2 8"
                      />
                    </svg>
                    <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <GeoTooltip />
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" />
                      <span className="relative grid size-10 place-items-center rounded-full bg-brand text-white">
                        <MapPin className="size-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-t-4xl lg:rounded-l-4xl" />
          </Reveal>

          {/* 1 & 2 — colonne 2 */}
          <SmallCell
            icon={ShieldFillIcon}
            title={antivol.title}
            text={antivol.text}
            className="lg:col-start-2 lg:row-start-1"
            delay={300}
          />
          <SmallCell
            icon={BluetoothWavesIcon}
            title={bluetooth.title}
            text={bluetooth.text}
            className="lg:col-start-2 lg:row-start-2"
            delay={380}
          />

          {/* 3 & 4 — colonne 3 */}
          <SmallCell
            icon={BellRingIcon}
            title={alertes.title}
            text={alertes.text}
            className="lg:col-start-3 lg:row-start-1"
            delay={450}
          />
          <SmallCell
            icon={BoltChargeIcon}
            title={plug.title}
            text={plug.text}
            className="lg:col-start-3 lg:row-start-2"
            delay={530}
          />

          {/* 5 — Données d'exploitation (grande case droite, fenêtre de code) */}
          <Reveal delay={600} className="relative [transition:opacity_0.7s_ease,transform_0.7s_cubic-bezier(0.2,0.7,0.2,1),scale_0.2s_ease-out] hover:z-10 hover:scale-[1.02] lg:col-start-4 lg:row-span-2 lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-gray-800 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
              <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                <CellText title={data.title} text={data.text} />
              </div>
              <div className="relative min-h-120 w-full grow">
                <div className="absolute top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-gray-900/60 outline outline-white/10">
                  <div className="flex bg-gray-900 outline outline-white/5">
                    <div className="-mb-px flex text-sm/6 font-medium text-gray-400">
                      <div className="border-r border-b border-r-white/10 border-b-white/20 bg-white/5 px-4 py-2 text-white">
                        trajet.json
                      </div>
                      <div className="border-r border-gray-600/10 px-4 py-2">
                        flotte.csv
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pt-6 pb-14">
                    <TypingCode />
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
