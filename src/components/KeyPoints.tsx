"use client";

// Tailwind Plus — Feature sections / "With product screenshot on left" (version sombre),
// capture remplacée par la photo du camion, avec les feux qui s'allument au scroll.
import { keyPoints } from "@/lib/content";
import TruckUnlock from "@/components/TruckUnlock";
import Reveal from "./Reveal";

export default function KeyPoints() {
  return (
    <section id="points-cles" className="overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:max-w-none lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-16 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-[auto_minmax(0,32rem)] lg:justify-center">
          <div className="lg:-mt-1">
            <div className="lg:max-w-lg">
              <Reveal>
                <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
                  La technologie au service de vos remorques
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-lg/8 text-gray-300">
                  Quatre piliers pour garder le contrôle total de votre flotte, à tout
                  moment et où que vous soyez.
                </p>
              </Reveal>
              <dl className="mt-10 max-w-xl space-y-8 text-base/7 text-gray-400 lg:max-w-none">
                {keyPoints.map((point, i) => (
                  <Reveal key={point.title} delay={320 + i * 120} className="relative pl-9">
                    <dt className="inline font-semibold text-white">
                      <point.icon aria-hidden="true" className="absolute top-1 left-1 size-5 text-brand-bright" />
                      {point.title}.
                    </dt>{" "}
                    <dd className="inline">{point.text}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex items-start justify-end lg:order-first lg:justify-start">
            <TruckUnlock className="w-3xl max-w-none shrink-0 sm:w-228 lg:w-[min(68rem,56vw)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
