"use client";

// Fenêtre trajet.json : le code s'écrit caractère par caractère, une seule fois,
// quand la case arrive à l'écran. Affichage direct si "réduire les animations".
import { useEffect, useMemo, useRef, useState } from "react";

type Token = [text: string, kind: "k" | "s" | "n" | "p"];

const TOKENS: Token[] = [
  ["{\n", "p"],
  ['  "vehicule"', "k"], [": ", "p"], ['"FR-482-XT"', "s"], [",\n", "p"],
  ['  "distance_km"', "k"], [": ", "p"], ["612.4", "n"], [",\n", "p"],
  ['  "duree"', "k"], [": ", "p"], ['"7h42"', "s"], [",\n", "p"],
  ['  "vitesse_moy"', "k"], [": ", "p"], ["79", "n"], [",\n", "p"],
  ['  "arrets"', "k"], [": ", "p"], ["3", "n"], [",\n", "p"],
  ['  "alertes"', "k"], [": [\n", "p"],
  ['    "porte_ouverte"', "s"], [",\n", "p"],
  ['    "sortie_zone"', "s"], ["\n  ],\n", "p"],
  ['  "statut"', "k"], [": ", "p"], ['"securise"', "s"], ["\n}", "p"],
];

const COLORS: Record<Token[1], string> = {
  k: "text-brand-soft", // clés
  s: "text-gray-200", // textes
  n: "text-brand-bright", // nombres
  p: "text-gray-500", // ponctuation
};

const START_DELAY = 1200; // ms : après l'apparition en cascade des cases
const CHAR_DELAY = 22; // ms par caractère
const NEWLINE_DELAY = 120; // ms à chaque retour à la ligne

export default function TypingCode() {
  const ref = useRef<HTMLPreElement>(null);
  const full = useMemo(() => TOKENS.map(([t]) => t).join(""), []);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  // Déclenchement à l'arrivée à l'écran (une seule fois)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(full.length);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [full]);

  // Écriture caractère par caractère
  useEffect(() => {
    if (!started || count >= full.length) return;
    const prev = full[count - 1];
    const delay = count === 0 ? START_DELAY : prev === "\n" ? NEWLINE_DELAY : prev === " " ? 8 : CHAR_DELAY;
    const t = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(t);
  }, [started, count, full]);

  // Découpe du texte visible en segments colorés
  let left = count;
  const visible: { text: string; cls: string }[] = [];
  for (const [text, kind] of TOKENS) {
    if (left <= 0) break;
    const part = text.slice(0, left);
    left -= part.length;
    visible.push({ text: part, cls: COLORS[kind] });
  }

  return (
    <pre ref={ref} className="font-mono text-xs/6 text-gray-300">
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        {visible.map((seg, i) => (
          <span key={i} className={seg.cls}>
            {seg.text}
          </span>
        ))}
        <span className="fx-caret" />
      </span>
    </pre>
  );
}
