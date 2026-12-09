"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { createTruckFlow, IMAGE_SIZE, type TruckFlowHandle, type TruckFlowOptions } from "./truckFlowEngine";

export interface TruckDataFlowProps extends TruckFlowOptions {
  /** Image nettoyée (sans les points). Par défaut : /truck-hero-clean.webp dans /public. */
  src?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  /** Contenu affiché par-dessus (titre, CTA…). */
  children?: ReactNode;
}

/**
 * Image du camion connecté avec flux de données animé.
 * - Mode "cover" (défaut) : remplit son conteneur, idéal pour un hero (donne-lui une hauteur).
 * - Mode "contain" : garde l'image entière ; le composant prend alors le ratio de l'image.
 */
export default function TruckDataFlow({
  src = "/truck-hero-clean.webp",
  alt = "Camion connecté transmettant ses données à un boîtier télématique",
  className,
  style,
  children,
  fit = "cover",
  position = [0.5, 0.5],
  speed,
  pause,
  stagger,
  pulse,
  color,
  sparkles,
  ripples,
  reducedMotion,
}: TruckDataFlowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flowRef = useRef<TruckFlowHandle | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    flowRef.current = createTruckFlow(canvasRef.current, { fit, position, speed, pause, stagger, pulse, color, sparkles, ripples, reducedMotion });
    return () => {
      flowRef.current?.destroy();
      flowRef.current = null;
    };
    // Création unique ; les changements passent par setOptions ci-dessous.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    flowRef.current?.setOptions({ fit, position, speed, pause, stagger, pulse, color, sparkles, ripples, reducedMotion });
  }, [fit, position[0], position[1], speed, pause, stagger, pulse, color, sparkles, ripples, reducedMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  const objectPosition = `${position[0] * 100}% ${position[1] * 100}%`;

  return (
    <div
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#050b16",
        ...(fit === "contain" ? { aspectRatio: `${IMAGE_SIZE.w} / ${IMAGE_SIZE.h}` } : null),
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={IMAGE_SIZE.w}
        height={IMAGE_SIZE.h}
        decoding="async"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: fit, objectPosition, display: "block" }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      />
      {children ? <div style={{ position: "relative", height: "100%" }}>{children}</div> : null}
    </div>
  );
}
