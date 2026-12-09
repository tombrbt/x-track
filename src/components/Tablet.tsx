// Section "Tablette" : l'application X-TRACK affichée sur une tablette qui se
// redresse au scroll (ContainerScroll, Aceternity UI).
// Le tableau de bord est dessiné en code ; il pourra être remplacé par une capture.
import { ContainerScroll } from "./ui/container-scroll-animation";
import Reveal from "./Reveal";

const vehicles = [
  { plate: "FR-482-XT", driver: "M. Laurent", status: "En route", detail: "82 km/h · A6", tone: "bg-green-400" },
  { plate: "FR-730-KC", driver: "S. Moreau", status: "Alerte", detail: "Porte ouverte", tone: "bg-red-400" },
  { plate: "FR-119-AB", driver: "J. Petit", status: "À l'arrêt", detail: "Dépôt de Lyon", tone: "bg-gray-400" },
  { plate: "FR-556-LM", driver: "A. Girard", status: "Sécurisé", detail: "Verrouillé", tone: "bg-brand-bright" },
  { plate: "FR-204-PD", driver: "N. Roux", status: "En route", detail: "74 km/h · A7", tone: "bg-green-400" },
];

const stats = [
  { label: "Véhicules actifs", value: "24 / 26" },
  { label: "Alertes en cours", value: "1" },
  { label: "Km aujourd'hui", value: "4 812" },
  { label: "Temps de conduite", value: "38 h" },
];

// Positions des camions sur la carte (en %)
const pins = [
  { x: 62, y: 38, alert: false },
  { x: 34, y: 62, alert: true },
  { x: 48, y: 74, alert: false },
  { x: 76, y: 58, alert: false },
];

function FleetDashboard() {
  return (
    <div className="flex h-full flex-col text-left">
      {/* Barre du haut */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="h-5 w-auto" />
          <span className="text-sm font-semibold text-white">Tableau de bord</span>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <div className="w-56 rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-500 ring-1 ring-white/10">
            Rechercher un véhicule…
          </div>
          <div className="grid size-7 place-items-center rounded-full bg-brand/20 text-[11px] font-semibold text-brand-soft">
            TB
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Liste des véhicules */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 md:block">
          <p className="px-5 pt-4 pb-2 text-xs font-semibold text-gray-400">Flotte · 26 véhicules</p>
          <ul>
            {vehicles.map((v, i) => (
              <li
                key={v.plate}
                className={`border-l-2 px-5 py-3 ${i === 0 ? "border-brand bg-white/5" : "border-transparent"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-white">{v.plate}</span>
                  <span className="flex items-center gap-1.5 text-[11px] text-gray-300">
                    <span className={`size-1.5 rounded-full ${v.tone}`} />
                    {v.status}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-gray-500">
                  {v.driver} · {v.detail}
                </p>
              </li>
            ))}
          </ul>
        </aside>

        {/* Carte + indicateurs */}
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-3 md:gap-4 md:p-5">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
                <p className="text-[11px] text-gray-400">{s.label}</p>
                <p className="mt-0.5 text-base font-semibold text-white md:text-lg">{s.value}</p>
              </div>
            ))}
          </div>

          <div
            className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-gray-900 ring-1 ring-white/10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          >
            {/* Routes */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
              <path d="M0 80 C 20 70, 30 60, 34 62 S 50 72, 48 74 S 70 60, 76 58 S 90 40, 100 30" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <path d="M10 0 C 30 20, 50 30, 62 38 S 85 60, 100 70" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <path d="M10 0 C 30 20, 50 30, 62 38" stroke="#4d90ff" strokeWidth="2.5" strokeDasharray="3 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {/* Camions */}
            {pins.map((p, i) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span className={`absolute inset-0 animate-ping rounded-full ${p.alert ? "bg-red-500/40" : "bg-brand/40"}`} />
                <span className={`relative block size-3.5 rounded-full ring-2 ring-gray-900 ${p.alert ? "bg-red-500" : "bg-brand"}`} />
              </span>
            ))}
            {/* Fiche du véhicule sélectionné */}
            <div className="absolute top-3 right-3 hidden w-52 rounded-lg bg-gray-900/90 p-3 ring-1 ring-white/10 sm:block">
              <p className="font-mono text-xs font-semibold text-white">FR-482-XT</p>
              <p className="mt-1 text-[11px] text-gray-400">A6 · Mâcon (71) · 82 km/h</p>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-green-400">
                <span className="size-1.5 rounded-full bg-green-400" />
                Remorque sécurisée
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Tablet() {
  return (
    <section id="tablette" className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <Reveal>
            <h2 className="text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
              Toute votre flotte,{" "}
              <span className="mt-1 block text-5xl leading-none font-bold sm:text-[6rem]">
                dans votre main
              </span>
            </h2>
            </Reveal>
          </>
        }
      >
        <FleetDashboard />
      </ContainerScroll>
    </section>
  );
}
