"use client";

// Camion de la section Points clés : au scroll, séquence « déverrouillage »
//   1. noir total, les clignotants flashent seuls dans le noir
//   2. la lumière studio balaie le camion du haut vers le bas, avec un léger zoom avant
//   3. en cours de balayage, les phares s'allument avec un flash, puis l'habitacle
// Les lumières sont des dégradés positionnés en % sur l'image (1536×1024),
// donc elles restent calées quelle que soit la taille d'affichage.
import { Fragment, useEffect, type CSSProperties } from "react";
import { useAnimate, useInView, useReducedMotion, type Easing } from "framer-motion";

const W = 1536;
const H = 1024;

// ─── Réglages du rythme (en secondes) ────────────────────────────────────────
// Délai avant le début de l'animation une fois la section à l'écran
const START_DELAY = 0.5;
// Début de la lumière studio après START_DELAY : juste après la fin des clignotants
const STUDIO_AFTER: Record<IndicatorStyle, number> = { classic: 0.43, sweep: 0.58 };
// Les phares s'allument pendant le balayage studio, ce délai après son début
const HEADLIGHTS_AFTER_STUDIO = 0.33;

// ─── Phares et habitacle ─────────────────────────────────────────────────────
type LightKind = "core" | "halo" | "streak" | "floor" | "flare" | "cabin";
type Light = { kind: LightKind; x: number; y: number; w: number; h: number; bg: string; clip?: string };

const HEAD_CORE =
  "radial-gradient(closest-side, rgba(255,255,255,1), rgba(225,238,255,.75) 40%, rgba(200,220,255,0) 100%)";
const HEAD_HALO =
  "radial-gradient(closest-side, rgba(205,225,255,.55), rgba(205,225,255,.15) 55%, rgba(205,225,255,0) 100%)";
const STREAK = "radial-gradient(closest-side, rgba(215,230,255,.7), rgba(215,230,255,0))";
const FLOOR = "radial-gradient(closest-side, rgba(225,235,255,.35), rgba(225,235,255,0))";

// x / y = centre de la lumière en pixels sur l'image d'origine
const LIGHTS: Light[] = [
  // Habitacle : lueur chaude limitée au pare-brise + plafonnier
  {
    kind: "cabin", x: 770, y: 329, w: 456, h: 158,
    clip: "polygon(1% 5%, 99% 5%, 100% 100%, 0% 100%)",
    bg: "radial-gradient(ellipse 55% 75% at 50% 18%, rgba(255,210,150,.6), rgba(255,180,110,.2) 55%, rgba(255,170,100,0) 85%)",
  },
  { kind: "cabin", x: 770, y: 268, w: 60, h: 18, bg: "radial-gradient(closest-side, rgba(255,235,200,1), rgba(255,200,140,0))" },

  // Phares principaux + halo + reflet horizontal
  { kind: "core", x: 560, y: 655, w: 95, h: 62, bg: HEAD_CORE },
  { kind: "core", x: 975, y: 655, w: 95, h: 62, bg: HEAD_CORE },
  { kind: "halo", x: 562, y: 660, w: 300, h: 190, bg: HEAD_HALO },
  { kind: "halo", x: 973, y: 660, w: 300, h: 190, bg: HEAD_HALO },
  { kind: "streak", x: 562, y: 656, w: 520, h: 10, bg: STREAK },
  { kind: "streak", x: 973, y: 656, w: 520, h: 10, bg: STREAK },
  // Feux bas (antibrouillards / feux de jour)
  { kind: "core", x: 566, y: 731, w: 95, h: 34, bg: HEAD_CORE },
  { kind: "core", x: 970, y: 731, w: 95, h: 34, bg: HEAD_CORE },
  // Lumière projetée au sol
  { kind: "floor", x: 565, y: 890, w: 440, h: 120, bg: FLOOR },
  { kind: "floor", x: 972, y: 890, w: 440, h: 120, bg: FLOOR },
  // Flash blanc à l'allumage des phares (retombe à 0)
  { kind: "flare", x: 767, y: 662, w: 1100, h: 520,
    bg: "radial-gradient(closest-side, rgba(235,242,255,.55), rgba(210,225,255,.15) 45%, rgba(200,220,255,0))" },
];

// ─── Clignotants ─────────────────────────────────────────────────────────────
type IndicatorStyle = "classic" | "sweep";
type Side = "L" | "R";
type IndicatorPart = "lens" | "core" | "bloom";

// Compartiment bas des blocs optiques (le feu orange lui-même)
const LENS: Record<Side, { x0: number; poly: string; hotspot: number }> = {
  L: { x0: 531, poly: "0% 0%, 87.1% 23.1%, 100% 100%, 4.8% 88.5%", hotspot: 27 },
  R: { x0: 942, poly: "100% 0%, 12.9% 23.1%, 0% 100%, 95.2% 88.5%", hotspot: 73 },
};
const LENS_Y = 667;
const LENS_W = 62;
const LENS_H = 26;

const lensFill = (hotspot: number) =>
  `radial-gradient(ellipse 45% 85% at ${hotspot}% 50%, rgba(255,240,205,1), rgba(255,178,50,1) 32%, rgba(255,128,0,.9) 70%, rgba(225,88,0,.75))`;

// Point chaud de la LED, halos, reflet horizontal et reflet ambré au sol
function indicatorGlows(side: Side) {
  const hot = side === "L" ? 548 : 987;
  const mid = side === "L" ? 562 : 973;
  const streak = side === "L" ? 556 : 979;
  return [
    { part: "core" as const, x: hot, y: 679, w: 34, h: 22,
      bg: "radial-gradient(closest-side, rgba(255,248,225,1), rgba(255,200,110,.6) 50%, rgba(255,160,40,0))" },
    { part: "bloom" as const, x: mid, y: 681, w: 150, h: 90,
      bg: "radial-gradient(closest-side, rgba(255,150,30,.6), rgba(255,120,10,.2) 55%, rgba(255,110,0,0))" },
    { part: "bloom" as const, x: mid, y: 684, w: 340, h: 220,
      bg: "radial-gradient(closest-side, rgba(255,120,10,.22), rgba(255,110,0,0))" },
    { part: "bloom" as const, x: streak, y: 680, w: 260, h: 6,
      bg: "radial-gradient(closest-side, rgba(255,185,95,.55), rgba(255,160,60,0))" },
    { part: "bloom" as const, x: mid, y: 882, w: 300, h: 70,
      bg: "radial-gradient(closest-side, rgba(255,130,20,.2), rgba(255,120,10,0))" },
  ];
}

// Comportement d'ampoule : montée rapide, plateau, extinction avec une petite traîne.
// at / fall en ms ; rise et hold en fraction de fall.
type Pulse = { at: number; rise: number; hold: number; fall: number };
const UP: Easing = [0.3, 0, 0.2, 1];
const DECAY: Easing = [0.1, 0.75, 0.3, 1];

const PULSES: Record<IndicatorStyle, Record<IndicatorPart, Pulse[]>> = {
  // Double flash : ~110 ms allumé, ~110 ms éteint
  classic: {
    lens: [{ at: 0, rise: 0.14, hold: 0.6, fall: 180 }, { at: 220, rise: 0.14, hold: 0.6, fall: 180 }],
    core: [{ at: 0, rise: 0.14, hold: 0.6, fall: 180 }, { at: 220, rise: 0.14, hold: 0.6, fall: 180 }],
    bloom: [{ at: 10, rise: 0.22, hold: 0.62, fall: 200 }, { at: 230, rise: 0.22, hold: 0.62, fall: 200 }],
  },
  // Défilant : la lumière balaie le feu de l'intérieur vers l'extérieur
  sweep: {
    lens: [{ at: 0, rise: 0.02, hold: 0.72, fall: 260 }, { at: 310, rise: 0.02, hold: 0.72, fall: 260 }],
    core: [{ at: 40, rise: 0.2, hold: 0.72, fall: 220 }, { at: 350, rise: 0.2, hold: 0.72, fall: 220 }],
    bloom: [{ at: 20, rise: 0.35, hold: 0.72, fall: 250 }, { at: 330, rise: 0.35, hold: 0.72, fall: 250 }],
  },
};

// Transforme une liste d'impulsions en une seule animation à keyframes
function pulseTrack(pulses: Pulse[]) {
  const values = [0];
  const at = [0];
  const ease: Easing[] = [];
  for (const p of pulses) {
    if (p.at > at[at.length - 1]) {
      values.push(0);
      at.push(p.at);
      ease.push("linear");
    }
    values.push(1, 1, 0);
    at.push(p.at + p.rise * p.fall, p.at + p.hold * p.fall, p.at + p.fall);
    ease.push(UP, "linear", DECAY);
  }
  const total = at[at.length - 1];
  return { values, duration: total / 1000, times: at.map((t) => t / total), ease };
}

const SWEEP_HIDDEN: Record<Side, string> = { L: "inset(0% 0% 0% 100%)", R: "inset(0% 100% 0% 0%)" };
const SWEEP_FULL = "inset(0% 0% 0% 0%)";
const SWEEP_EASE: Easing = [0.4, 0, 0.2, 1];
const EXPO_OUT: Easing = [0.16, 1, 0.3, 1];

// Masque de la lumière studio : un dégradé 3× plus haut que l'image qu'on fait glisser
// (position 100 % = camion caché, 0 % = camion entièrement éclairé)
const STUDIO_MASK = "linear-gradient(to bottom, #000 0%, #000 33.3%, transparent 66.6%)";
const STUDIO_MASK_STYLE: CSSProperties = {
  maskImage: STUDIO_MASK,
  WebkitMaskImage: STUDIO_MASK,
  maskSize: "100% 300%",
  WebkitMaskSize: "100% 300%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "0% 0%",
  WebkitMaskPosition: "0% 0%",
};

// ─── Positionnement ──────────────────────────────────────────────────────────
const pct = (v: number, total: number) => `${(v / total) * 100}%`;

function place(x: number, y: number, w: number, h: number): CSSProperties {
  return { left: pct(x - w / 2, W), top: pct(y - h / 2, H), width: pct(w, W), height: pct(h, H), opacity: 0 };
}

// ─── Composant ───────────────────────────────────────────────────────────────
type TruckUnlockProps = { className?: string; indicatorStyle?: IndicatorStyle };

export default function TruckUnlock({ className = "", indicatorStyle = "classic" }: TruckUnlockProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  // Rejoue à chaque passage : se déclenche dès qu'un tiers de l'image est visible
  const inView = useInView(scope, { amount: 0.35 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) {
      // Retour au noir en sortant de la section
      animate("[data-fade]", { opacity: 0 }, { duration: 0.25 });
      return;
    }

    const studioAt = START_DELAY + STUDIO_AFTER[indicatorStyle];
    const headAt = studioAt + HEADLIGHTS_AFTER_STUDIO;

    if (reduceMotion) {
      // Pas de clignotement ni de mouvement : tout apparaît simplement en fondu
      animate("[data-studio-mask]", { maskPosition: "0% 0%" }, { duration: 0 });
      animate("[data-cam]", { scale: 1.08 }, { duration: 0 });
      animate('[data-studio], [data-light="core"], [data-light="halo"], [data-light="streak"], [data-light="floor"], [data-light="cabin"]',
        { opacity: 1 }, { delay: START_DELAY, duration: 0.6 });
      return;
    }

    // 1. Clignotants, seuls dans le noir
    const pulses = PULSES[indicatorStyle];
    (["lens", "core", "bloom"] as const).forEach((part) => {
      const { values, ...timing } = pulseTrack(pulses[part]);
      animate(`[data-ind="${part}"]`, { opacity: values }, { ...timing, delay: START_DELAY });
    });
    if (indicatorStyle === "sweep") {
      const [first, second] = pulses.lens.map((p) => p.at);
      const end = second + 120;
      (["L", "R"] as const).forEach((side) => {
        animate(
          `[data-fill="${side}"]`,
          { clipPath: [SWEEP_HIDDEN[side], SWEEP_FULL, SWEEP_FULL, SWEEP_HIDDEN[side], SWEEP_FULL] },
          {
            delay: START_DELAY,
            duration: end / 1000,
            times: [first, first + 120, second - 1, second, end].map((t) => t / end),
            ease: [SWEEP_EASE, "linear", "linear", SWEEP_EASE],
          },
        );
      });
    } else {
      animate("[data-fill]", { clipPath: SWEEP_FULL }, { duration: 0 });
    }

    // 2. Zoom avant : le camion grossit légèrement et se pose (il finit à 108 %)
    animate("[data-cam]", { scale: [1, 1.08] }, { delay: studioAt, duration: 1.6, ease: EXPO_OUT });
    // Lumière studio : balayage du haut vers le bas, comme une rampe de projecteurs
    animate("[data-studio]", { opacity: [0, 1] }, { delay: studioAt, duration: 0.35, ease: "easeOut" });
    animate(
      "[data-studio-mask]",
      { maskPosition: ["0% 100%", "0% 0%"] },
      { delay: studioAt, duration: 0.75, ease: [0.45, 0, 0.2, 1] },
    );

    // 3. Phares : allumage franc, flash qui retombe, reflets qui jaillissent
    animate(
      '[data-light="core"]',
      { opacity: [0, 1, 0.55, 1] },
      { delay: headAt, duration: 0.38, times: [0, 0.12, 0.3, 1], ease: "easeOut" },
    );
    animate(
      '[data-light="halo"]',
      { opacity: [0, 1, 0.8] },
      { delay: headAt + 0.02, duration: 0.6, times: [0, 0.2, 1], ease: "easeOut" },
    );
    animate('[data-light="flare"]', { opacity: [0, 1, 0] }, { delay: headAt, duration: 0.52, times: [0, 0.15, 1], ease: DECAY });
    animate(
      '[data-light="streak"]',
      { opacity: [0, 1, 0.9], scaleX: [0.05, 1.25, 1] },
      { delay: headAt, duration: 0.7, times: [0, 0.35, 1], ease: EXPO_OUT },
    );
    animate(
      '[data-light="floor"]',
      { opacity: [0, 1], scaleX: [0.6, 1], scaleY: [0.25, 1] },
      { delay: headAt + 0.06, duration: 0.65, ease: EXPO_OUT },
    );

    // 4. L'habitacle, une fraction après les phares
    animate('[data-light="cabin"]', { opacity: [0, 1] }, { delay: headAt + 0.12, duration: 0.45, ease: "easeOut" });
  }, [inView, reduceMotion, indicatorStyle, animate]);

  return (
    <div ref={scope} className={`relative ${className}`}>
      {/* « Caméra » : porte le léger zoom avant */}
      <div data-cam className="relative" style={{ transformOrigin: "50% 62%" }}>
        <div data-studio-mask className="relative" style={STUDIO_MASK_STYLE}>
          {/* Camion détouré, sans éclairage studio (silhouette sombre) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-studio
            data-fade
            alt="Camion X-TRACK de face"
            src="/keypoints-truck-dark.webp"
            width={W}
            height={H}
            style={{ opacity: 0 }}
            className="block w-full"
          />
          {/* Même camion avec l'éclairage studio */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-studio
            data-fade
            alt=""
            aria-hidden="true"
            src="/keypoints-truck-lit.webp"
            width={W}
            height={H}
            style={{ opacity: 0 }}
            className="absolute inset-0 block size-full"
          />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-screen">
          {LIGHTS.map((light, i) => (
            <div
              key={i}
              data-light={light.kind}
              data-fade
              className="absolute will-change-[opacity,transform]"
              style={{
                ...place(light.x, light.y, light.w, light.h),
                background: light.bg,
                clipPath: light.clip,
                transformOrigin: light.kind === "floor" ? "50% 0%" : "50% 50%",
              }}
            />
          ))}

          {(["L", "R"] as const).map((side) => {
            const lens = LENS[side];
            return (
              <Fragment key={side}>
                <div
                  data-ind="lens"
                  data-fade
                  className="absolute will-change-[opacity]"
                  style={{
                    ...place(lens.x0 + LENS_W / 2, LENS_Y + LENS_H / 2, LENS_W, LENS_H),
                    clipPath: `polygon(${lens.poly})`,
                  }}
                >
                  <div data-fill={side} className="absolute inset-0" style={{ background: lensFill(lens.hotspot) }} />
                </div>
                {indicatorGlows(side).map((g, i) => (
                  <div
                    key={i}
                    data-ind={g.part}
                    data-fade
                    className="absolute will-change-[opacity]"
                    style={{ ...place(g.x, g.y, g.w, g.h), background: g.bg }}
                  />
                ))}
              </Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
