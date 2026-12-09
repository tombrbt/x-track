// Icônes animées au survol de la case parente (classe `group` sur la case).
// Base : Heroicons 24/outline (MIT) ; le logo Bluetooth est dessiné dans le même style.
// Les animations sont définies dans globals.css (classes .fx-*).

type IconProps = { className?: string };

const SHIELD =
  "M12 2.714A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z";
const BELL =
  "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5";
const BOLT = "m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z";

function Svg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`overflow-visible ${className ?? ""}`}
    >
      {children}
    </svg>
  );
}

/** Antivol : le bouclier se remplit du bas vers le haut, la coche passe en blanc. */
export function ShieldFillIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <defs>
        <clipPath id="fx-shield-clip" className="fx-shield-clip">
          <rect x="0" y="0" width="24" height="24" />
        </clipPath>
      </defs>
      <path className="fx-shield-fill" clipPath="url(#fx-shield-clip)" d={SHIELD} />
      <path d={SHIELD} />
      <path className="fx-shield-check" d="M9 12.75 11.25 15 15 9.75" />
    </Svg>
  );
}

/** Alertes : la cloche se balance autour de son point d'attache. */
export function BellRingIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <g className="fx-bell">
        <path d={BELL} />
      </g>
    </Svg>
  );
}

/** Contrôle d'accès : logo Bluetooth qui émet des ondes. */
export function BluetoothWavesIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path className="fx-bt" d="m6.75 7.5 9 9L11.25 21V3l4.5 4.5-9 9" />
      <path className="fx-wave" d="M18.75 9.75a3 3 0 0 1 0 4.5" />
      <path className="fx-wave fx-wave2" d="M20.75 7.75a6 6 0 0 1 0 8.5" />
    </Svg>
  );
}

/** Plug & play : un courant fait le tour de l'éclair, puis il s'allume. */
export function BoltChargeIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path className="fx-bolt-fill" d={BOLT} />
      <path d={BOLT} />
      <path className="fx-bolt-run" pathLength={66} d={BOLT} />
    </Svg>
  );
}
