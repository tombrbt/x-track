"use client";

// Bulle de position affichée au-dessus du repère GPS, au survol de la case
// Géolocalisation (classe `group` sur la case). Les coordonnées "bougent" toutes
// les 10 s, comme un camion en mouvement.
import { useEffect, useState } from "react";

const START = { lat: 46.30694, lng: 4.82833 };
const STEP = { lat: 0.0021, lng: 0.0009 };
const REFRESH = 10; // s

export default function GeoTooltip() {
  const [age, setAge] = useState(2);
  const [pos, setPos] = useState(START);

  useEffect(() => {
    const id = setInterval(() => {
      setAge((a) => {
        if (a + 1 > REFRESH) {
          setPos((p) => ({ lat: p.lat + STEP.lat, lng: p.lng + STEP.lng }));
          return 0;
        }
        return a + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-10 w-max -translate-x-1/2 translate-y-1.5 scale-95 rounded-[10px] bg-gray-900/90 px-3 py-2 opacity-0 ring-1 ring-white/10 transition duration-250 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
    >
      <p className="flex items-center gap-1.5 text-xs font-medium text-white">
        <span className="size-1.5 rounded-full bg-green-400" />
        A6 · Mâcon (71)
      </p>
      <p className="mt-0.5 font-mono text-[11px] text-brand-soft">
        {pos.lat.toFixed(5)}° N, {pos.lng.toFixed(5)}° E
      </p>
      <p className="mt-0.5 text-[11px] text-gray-400">
        82 km/h · mis à jour il y a {age} s
      </p>
      {/* Petite flèche vers le repère */}
      <span className="absolute top-full left-1/2 size-2.5 -translate-x-1/2 -translate-y-[5px] rotate-45 border-r border-b border-white/10 bg-gray-900/90" />
    </div>
  );
}
