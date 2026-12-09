/**
 * truckFlowEngine.ts
 * Moteur d'animation (canvas 2D, sans dépendance) pour l'image du camion connecté.
 * Toutes les coordonnées sont exprimées dans le repère de l'image source (1152 × 864).
 */

export type FlowPoint = [number, number];

export interface FlowPath {
  id: string;
  kind: "trailer" | "cable";
  /** Points dans l'ordre du flux : départ (A) → arrivée (B). */
  points: FlowPoint[];
}

export const IMAGE_SIZE = { w: 1152, h: 864 } as const;

/** Lignes de la remorque : de l'avant (cabine) vers l'arrière (portes). */
/** Câbles : du camion vers le boîtier. */
export const PATHS: FlowPath[] = [
  { id: "t0", kind: "trailer", points: [[865,259.8],[864.7,259.5],[861.1,256.1],[857.3,252.8],[853.4,249.6],[849.4,246.6],[845.2,243.9],[840.9,241.5],[836.4,239.3],[831.7,237.5],[826.9,236],[822.1,234.8],[817.1,234.1],[812.1,233.7],[807.2,233.7],[802.2,234],[797.2,234.7],[792.3,235.5],[787.4,236.6],[782.6,237.9],[777.8,239.4],[773.1,241.1],[768.5,243],[763.9,245],[759.4,247.2],[755,249.5],[750.6,252],[746.3,254.6],[742.1,257.2],[738,260],[733.9,262.9],[729.8,265.8],[725.8,268.8],[721.8,271.9],[717.9,274.9],[714,278.1],[710.1,281.2],[706.2,284.4],[702.3,287.5],[698.4,290.6],[694.6,293.8],[690.7,297],[686.8,300.1],[682.6,302.9],[678.4,305.5],[674.2,308.2],[670.1,311],[666,313.9],[661.9,316.8],[657.7,319.6],[653.5,322.3],[649.3,325],[645.1,327.6],[640.8,330.2],[636.5,332.7],[632.2,335.2],[627.8,337.7],[623.5,340.2],[619.1,342.6],[614.7,345],[610.3,347.4],[605.9,349.8],[601.4,352],[597,354.2],[592.4,356.3],[587.9,358.4],[583.3,360.5],[578.8,362.6],[574.3,364.9],[569.9,367.2],[565.4,369.4],[560.9,371.5],[556.3,373.5],[551.7,375.4],[547,377.2],[542.4,379],[537.8,381],[533.3,383.2],[528.8,385.4],[524.4,387.7],[519.9,390],[515.4,392.2],[511,394.5],[506.5,396.7],[502,398.9],[497.5,401.2],[493.1,403.4],[488.6,405.6],[484.1,407.8],[479.6,410.1],[475.2,412.3],[470.7,414.6],[466.3,416.9],[461.8,419.2],[457.4,421.5],[452.9,423.8],[448.5,426],[444,428.3],[439.6,430.5],[435.1,432.7],[430.5,434.9],[426,436.9],[421.4,438.9],[416.8,440.8],[412.1,442.6],[407.4,444.3],[402.7,445.9],[397.9,447.5],[393.1,448.9],[388.3,450.2],[383.4,451.4],[378.5,452.4],[373.6,453.3],[368.7,454],[363.7,454.6],[358.7,455]] },
  { id: "t1", kind: "trailer", points: [[868.5,270.6],[868.2,270.4],[864.2,267.5],[860,264.8],[855.6,262.4],[851.1,260.2],[846.4,258.5],[841.6,257.1],[836.7,256],[831.8,255.3],[826.8,255],[821.8,255],[816.8,255.4],[811.8,256.2],[807,257.3],[802.2,258.7],[797.4,260.3],[792.8,262],[788.2,264],[783.6,266.2],[779.2,268.5],[774.8,270.9],[770.5,273.5],[766.3,276.1],[762.2,278.9],[758.1,281.8],[754.1,284.9],[750.2,287.9],[746.3,291.1],[742.5,294.3],[738.7,297.6],[734.9,300.9],[731.1,304.1],[727.4,307.4],[723.6,310.7],[719.8,314],[716.1,317.3],[712.3,320.6],[708.5,323.8],[704.7,327],[700.8,330.3],[697,333.4],[693.1,336.6],[689.2,339.8],[685.3,342.8],[681.3,345.9],[677.3,348.8],[673.2,351.7],[669.1,354.6],[665,357.4],[660.8,360.2],[656.6,362.9],[652.4,365.5],[648.1,368.1],[643.8,370.7],[639.5,373.2],[635.2,375.7],[630.8,378.2],[626.5,380.6],[622.1,383],[617.7,385.4],[613.3,387.7],[608.8,390],[604.3,392.3],[599.9,394.5],[595.4,396.7],[590.8,398.8],[586.3,400.9],[581.8,403],[577.2,405],[572.6,407.1],[568.1,409.1],[563.5,411.2],[558.9,413.2],[554.4,415.2],[549.8,417.3],[545.3,419.5],[540.8,421.6],[536.3,423.7],[531.7,425.8],[527.1,427.8],[522.6,429.9],[518.1,432.1],[513.6,434.3],[509.2,436.6],[504.8,439],[500.4,441.3],[495.9,443.7],[491.5,446],[487.1,448.4],[482.8,450.8],[478.4,453.3],[474,455.7],[469.7,458.2],[465.3,460.6],[461,463.1],[456.6,465.5],[452.2,467.8],[447.8,470.2],[443.3,472.5],[438.9,474.8],[434.5,477.1],[430,479.4],[425.5,481.6],[421,483.7],[416.4,485.8],[411.8,487.7],[407.2,489.6],[402.5,491.3],[397.8,493],[393,494.6],[388.3,496.1],[383.5,497.5],[378.6,498.7],[373.8,499.9],[368.9,501],[364,502],[359,502.7]] },
  { id: "t2", kind: "trailer", points: [[868.1,277.3],[863.4,276.3],[858.5,275.3],[853.5,274.5],[848.6,274],[843.6,273.9],[838.6,274.2],[833.6,274.9],[828.8,276.1],[824,277.5],[819.3,279.2],[814.6,281],[810,283],[805.5,285.1],[801,287.4],[796.6,289.7],[792.3,292.3],[788.1,294.9],[783.9,297.6],[779.8,300.4],[775.7,303.4],[771.7,306.4],[767.8,309.4],[763.9,312.6],[760,315.8],[756.2,319],[752.5,322.4],[748.8,325.7],[745.1,329.1],[741.5,332.5],[737.8,336],[734.2,339.4],[730.6,342.8],[726.9,346.3],[723.3,349.7],[719.7,353.1],[716,356.6],[712.4,360],[708.7,363.4],[705.1,366.8],[701.3,370.1],[697.6,373.4],[693.8,376.7],[689.9,379.8],[685.9,382.9],[681.9,385.9],[677.9,388.8],[673.8,391.7],[669.6,394.5],[665.4,397.2],[661.2,399.9],[656.9,402.5],[652.7,405],[648.3,407.5],[644,410],[639.6,412.5],[635.2,414.8],[630.8,417.2],[626.4,419.5],[621.9,421.8],[617.5,424.1],[613,426.3],[608.5,428.5],[604,430.7],[599.5,432.9],[595,435],[590.5,437.2],[586,439.3],[581.5,441.5],[577,443.6],[572.4,445.8],[567.9,447.9],[563.4,450.1],[558.9,452.3],[554.4,454.5],[550,456.7],[545.5,458.9],[541,461.2],[536.6,463.5],[532.1,465.8],[527.7,468.2],[523.4,470.6],[519,473],[514.6,475.5],[510.3,477.9],[506,480.4],[501.6,483],[497.3,485.5],[493,488],[488.7,490.6],[484.4,493.2],[480.2,495.8],[475.9,498.4],[471.6,501],[467.4,503.6],[463.1,506.2],[458.9,508.8],[454.6,511.4],[450.3,514],[446,516.6],[441.7,519.2],[437.4,521.7],[433.1,524.3],[428.8,526.7],[424.4,529.1],[420,531.5],[415.5,533.7],[411,535.8],[406.4,537.9],[401.8,539.8],[397.2,541.7],[392.5,543.4],[387.7,545],[383,546.5],[378.1,547.8],[373.3,549.1],[368.4,550.1],[363.5,551.1],[358.6,551.8]] },
  { id: "t3", kind: "trailer", points: [[865.8,287.5],[864.9,287.8],[860.1,289.3],[855.4,290.9],[850.7,292.7],[846.1,294.7],[841.6,296.8],[837.1,299],[832.7,301.4],[828.3,303.7],[823.9,306.1],[819.5,308.6],[815.2,311.1],[811,313.8],[806.8,316.5],[802.7,319.3],[798.5,322.1],[794.5,325],[790.4,327.9],[786.4,330.9],[782.4,334],[778.5,337.1],[774.7,340.3],[770.8,343.5],[767,346.7],[763.3,350.1],[759.6,353.4],[756,356.9],[752.4,360.4],[748.9,363.9],[745.3,367.4],[741.7,370.9],[738.1,374.4],[734.6,377.9],[731,381.4],[727.5,384.9],[723.9,388.4],[720.2,391.8],[716.6,395.2],[712.9,398.6],[709.1,401.9],[705.4,405.2],[701.6,408.5],[697.7,411.7],[693.9,414.8],[689.9,417.9],[685.9,420.9],[681.9,423.9],[677.9,426.9],[673.8,429.8],[669.8,432.7],[665.6,435.5],[661.4,438.2],[657.2,440.9],[652.9,443.5],[648.7,446.1],[644.3,448.6],[640,451.1],[635.7,453.6],[631.3,456.1],[627,458.5],[622.6,460.9],[618.1,463.1],[613.6,465.4],[609.2,467.8],[604.9,470.2],[600.5,472.7],[596.2,475.2],[591.9,477.7],[587.5,480.2],[583.2,482.6],[578.8,485.1],[574.5,487.6],[570.2,490.1],[565.8,492.6],[561.6,495.2],[557.3,497.8],[553.1,500.5],[548.9,503.1],[544.6,505.8],[540.3,508.3],[536,511],[531.8,513.6],[527.6,516.3],[523.5,519.1],[519.3,521.9],[515.2,524.7],[511,527.4],[506.8,530.2],[502.7,533],[498.5,535.8],[494.4,538.6],[490.3,541.5],[486.2,544.4],[482.1,547.2],[478,550.1],[474,553],[469.9,555.9],[465.8,558.8],[461.7,561.6],[457.6,564.5],[453.5,567.4],[449.4,570.2],[445.3,573.1],[441.2,576],[437.1,578.9],[433,581.7],[428.9,584.5],[424.8,587.4],[420.6,590.1],[416.5,592.9],[412.3,595.7],[408.1,598.4],[403.8,601],[399.5,603.6],[395.2,606],[390.7,608.3],[386.2,610.5],[381.7,612.6],[377.1,614.5],[372.4,616.2],[367.6,617.8],[362.9,619.3],[358.1,620.7]] },
  { id: "c0", kind: "cable", points: [[412.6,660.1],[417.1,662.2],[421.6,664.3],[426.2,666.5],[430.7,668.5],[435.3,670.4],[440.1,672.1],[444.8,673.5],[449.6,675],[454.5,676.3],[459.3,677.5],[464.2,678.6],[469,679.7],[474,680.6],[478.9,681.4],[483.9,682.1],[488.8,682.6],[493.8,683.1],[498.8,683.4],[503.8,683.6],[508.8,683.6],[513.8,683.5],[518.8,683.2],[523.8,682.9],[528.8,682.5],[533.7,681.9],[538.7,681.2],[543.6,680.5],[548.5,679.6],[553.5,678.7],[558.4,677.7],[563.2,676.5],[568.1,675.4],[572.9,674.1],[577.7,672.7],[582.5,671.2],[587.2,669.6],[591.9,667.9],[596.6,666.1],[601.2,664.1],[605.8,662.1],[610.4,660.1],[614.9,658],[619.3,655.7],[623.7,653.3],[628.1,650.9],[632.4,648.3],[636.6,645.7],[640.8,642.9],[644.9,640],[649,637.2],[653.1,634.4],[657.2,631.5],[661.2,628.5],[665.1,625.4],[669,622.2],[672.8,618.9],[676.5,615.7],[680.3,612.4],[684,609],[687.7,605.7],[691.5,602.4],[695.3,599.1],[699,595.8],[702.8,592.5],[706.7,589.4],[710.6,586.2],[714.4,583.1],[718.4,580],[722.4,577],[726.4,574.1],[730.6,571.2],[734.7,568.5],[739,565.9],[743.4,563.5],[747.9,561.3],[752.4,559.1],[757,557.1],[761.5,555],[766.1,553.1],[770.8,551.3],[775.5,549.6],[780.2,548],[785,546.5],[789.8,545.2],[794.7,544],[799.6,542.9],[804.5,542],[809.4,541.4],[814.4,541.3],[815.2,541.3]] },
  { id: "c1", kind: "cable", points: [[396.5,683.4],[401,685.7],[405.4,688],[409.9,690.3],[414.3,692.5],[418.9,694.7],[423.4,696.8],[428,698.6],[432.7,700.3],[437.5,701.9],[442.3,703.3],[447.1,704.7],[451.9,706],[456.8,707.1],[461.7,708],[466.6,708.9],[471.6,709.6],[476.5,710.3],[481.5,710.8],[486.5,711.2],[491.5,711.6],[496.5,711.8],[501.5,711.9],[506.5,711.8],[511.5,711.7],[516.5,711.4],[521.4,711],[526.4,710.5],[531.4,709.9],[536.3,709.2],[541.3,708.5],[546.2,707.6],[551.1,706.5],[556,705.4],[560.8,704.2],[565.6,702.9],[570.4,701.5],[575.2,699.9],[579.9,698.3],[584.6,696.6],[589.3,694.7],[593.9,692.8],[598.4,690.8],[603,688.7],[607.5,686.6],[612,684.4],[616.4,682],[620.8,679.6],[625.1,677.1],[629.4,674.5],[633.5,671.7],[637.7,668.9],[641.7,666],[645.8,663.1],[649.8,660.1],[653.7,657],[657.6,653.9],[661.4,650.6],[665.2,647.4],[669,644.1],[672.7,640.7],[676.3,637.3],[679.9,633.8],[683.5,630.3],[687.1,626.8],[690.7,623.3],[694.2,619.8],[697.8,616.4],[701.5,612.9],[705.2,609.6],[708.9,606.3],[712.7,603],[716.6,599.8],[720.4,596.6],[724.4,593.5],[728.3,590.5],[732.4,587.5],[736.4,584.6],[740.5,581.8],[744.8,579.2],[749.1,576.7],[753.5,574.2],[757.9,571.9],[762.4,569.7],[766.9,567.6],[771.6,565.7],[776.2,563.9],[780.9,562.2],[785.7,560.7],[790.4,559.1],[795.2,557.7],[800.1,556.5],[805,555.6],[810,555.2],[815,555.2],[815.3,555.2]] },
  { id: "c2", kind: "cable", points: [[418.3,728],[423.1,729.3],[427.9,730.7],[432.6,732.2],[437.4,733.7],[442.3,735],[447.1,736.1],[452,737.1],[456.9,738.1],[461.9,738.9],[466.8,739.6],[471.8,740.2],[476.8,740.7],[481.7,741.1],[486.7,741.3],[491.7,741.5],[496.7,741.6],[501.7,741.6],[506.7,741.4],[511.7,741.2],[516.7,740.8],[521.7,740.3],[526.6,739.7],[531.6,739],[536.5,738.2],[541.4,737.3],[546.3,736.2],[551.2,735.1],[556,733.8],[560.8,732.4],[565.6,730.9],[570.3,729.2],[575,727.5],[579.7,725.7],[584.3,723.9],[588.9,721.9],[593.5,719.9],[598,717.7],[602.4,715.4],[606.9,713.1],[611.3,710.7],[615.6,708.2],[619.9,705.6],[624,702.9],[628.2,700.1],[632.3,697.2],[636.4,694.3],[640.4,691.4],[644.3,688.3],[648.2,685.2],[652,681.9],[655.8,678.6],[659.5,675.2],[663.1,671.8],[666.7,668.4],[670.4,664.9],[674,661.5],[677.5,657.9],[681,654.4],[684.5,650.8],[687.9,647.1],[691.4,643.5],[694.8,639.9],[698.2,636.2],[701.7,632.6],[705.2,629.1],[708.8,625.6],[712.5,622.2],[716.2,618.8],[719.9,615.5],[723.7,612.3],[727.5,609],[731.4,605.9],[735.3,602.8],[739.4,599.8],[743.4,596.9],[747.6,594.1],[751.8,591.5],[756.2,589],[760.6,586.7],[765,584.4],[769.6,582.3],[774.1,580.3],[778.8,578.4],[783.5,576.6],[788.2,575],[792.9,573.4],[802,571.5]] },
];

/** Contour du boîtier (pour que les ondes passent derrière lui). */
const BOX_POLYGON: FlowPoint[] = [[915,448],[1054,515],[1062,612],[1012,675],[945,722],[895,705],[815,648],[795,585],[830,500],[870,485]];
const BOX_CENTER: FlowPoint = [925, 585];

export interface TruckFlowOptions {
  /** Cadrage, identique à object-fit sur l'image. */
  fit?: "cover" | "contain";
  /** Position du cadrage [x, y] entre 0 et 1 (comme object-position). */
  position?: [number, number];
  /** Multiplicateur de vitesse des boules (1 = défaut). */
  speed?: number;
  /** Pause moyenne, en secondes, entre l'arrivée d'une boule et le départ de la suivante sur la même ligne. */
  pause?: number;
  /** Écart minimum, en secondes, entre deux départs sur des lignes différentes. */
  stagger?: number;
  /** Intensité de la pulsation des lignes, 0 à 1.5 (0.7 = défaut). */
  pulse?: number;
  /** Couleur de la lueur. */
  color?: string;
  /** Particules d'ambiance autour des lignes. */
  sparkles?: boolean;
  /** Ondes autour du boîtier à l'arrivée des données. */
  ripples?: boolean;
  /** Force le mode sans mouvement (sinon suit prefers-reduced-motion). */
  reducedMotion?: boolean;
}

const DEFAULTS: Required<Omit<TruckFlowOptions, "reducedMotion">> = {
  fit: "cover",
  position: [0.5, 0.5],
  speed: 1,
  pause: 0.8,
  stagger: 0.4,
  pulse: 0.7,
  color: "#2f8bff",
  sparkles: true,
  ripples: true,
};

interface Track {
  path: FlowPath;
  xs: Float32Array;
  ys: Float32Array;
  cum: Float32Array;
  length: number;
  chunks: { path: Path2D; mid: number }[];
  /** Une seule boule par ligne : la ligne est occupée tant qu'elle n'est pas arrivée. */
  busy: boolean;
  nextLaunch: number;
  flash: number;
  phase: number;
}

interface Particle {
  track: Track;
  d: number;
  v: number;
  size: number;
  trail: number;
  bright: number;
}

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
}

interface Ripple {
  age: number;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function buildTrack(path: FlowPath): Track {
  const P = path.points;
  const SUB = 8;
  const pts: number[] = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)];
    for (let s = 0; s < SUB; s++) {
      const t = s / SUB, t2 = t * t, t3 = t2 * t;
      for (let k = 0; k < 2; k++) {
        pts.push(
          0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)
        );
      }
    }
  }
  pts.push(P[P.length - 1][0], P[P.length - 1][1]);
  const n = pts.length / 2;
  const xs = new Float32Array(n), ys = new Float32Array(n), cum = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    xs[i] = pts[2 * i];
    ys[i] = pts[2 * i + 1];
    cum[i] = i === 0 ? 0 : cum[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
  }
  const length = cum[n - 1];
  // Découpe en petits tronçons pour la pulsation qui se propage le long de la ligne.
  const chunks: Track["chunks"] = [];
  const CH = 12;
  let start = 0;
  for (let i = 1; i < n; i++) {
    if (cum[i] - cum[start] >= CH || i === n - 1) {
      const p = new Path2D();
      p.moveTo(xs[start], ys[start]);
      for (let j = start + 1; j <= i; j++) p.lineTo(xs[j], ys[j]);
      chunks.push({ path: p, mid: (cum[start] + cum[i]) / 2 });
      start = i;
    }
  }
  return { path, xs, ys, cum, length, chunks, busy: false, nextLaunch: 0, flash: 0, phase: Math.random() * Math.PI * 2 };
}

function pointAt(tr: Track, d: number): [number, number] {
  const { cum, xs, ys } = tr;
  if (d <= 0) return [xs[0], ys[0]];
  if (d >= tr.length) return [xs[xs.length - 1], ys[ys.length - 1]];
  let lo = 0, hi = cum.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (cum[m] < d) lo = m;
    else hi = m;
  }
  const t = (d - cum[lo]) / (cum[hi] - cum[lo] || 1);
  return [xs[lo] + (xs[hi] - xs[lo]) * t, ys[lo] + (ys[hi] - ys[lo]) * t];
}

function makeSprite(stops: [number, string][], size = 64): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) grad.addColorStop(o, col);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export interface TruckFlowHandle {
  setOptions(o: Partial<TruckFlowOptions>): void;
  destroy(): void;
}

export function createTruckFlow(canvas: HTMLCanvasElement, opts: TruckFlowOptions = {}): TruckFlowHandle {
  const ctx = canvas.getContext("2d")!;
  // Ignore les options non renseignées (undefined) pour ne pas écraser les valeurs par défaut.
  opts = Object.fromEntries(Object.entries(opts).filter(([, v]) => v !== undefined)) as TruckFlowOptions;
  let o = { ...DEFAULTS, ...opts };
  const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const isStill = () => (opts.reducedMotion ?? mq?.matches) === true;

  const tracks = PATHS.map(buildTrack);
  const particles: Particle[] = [];
  const sparkles: Sparkle[] = [];
  const ripples: Ripple[] = [];
  let boxPulse = 0;
  let lastRipple = -10;
  let lastLaunch = -10;

  let glow: HTMLCanvasElement, core: HTMLCanvasElement, rgb: [number, number, number];
  let glowStroke = "", coreStroke = "";
  const buildSprites = () => {
    rgb = hexToRgb(o.color);
    const [r, g, b] = rgb;
    glow = makeSprite([[0, `rgba(${r},${g},${b},0.9)`], [0.25, `rgba(${r},${g},${b},0.35)`], [0.6, `rgba(${r},${g},${b},0.08)`], [1, `rgba(${r},${g},${b},0)`]]);
    const lr = Math.round(r + (255 - r) * 0.75), lg = Math.round(g + (255 - g) * 0.75), lb = Math.round(b + (255 - b) * 0.75);
    core = makeSprite([[0, "rgba(255,255,255,1)"], [0.3, `rgba(${lr},${lg},${lb},0.85)`], [0.7, `rgba(${r},${g},${b},0.2)`], [1, `rgba(${r},${g},${b},0)`]]);
    glowStroke = `rgb(${r},${g},${b})`;
    coreStroke = `rgb(${lr},${lg},${lb})`;
  };
  buildSprites();

  const boxClip = new Path2D();
  boxClip.rect(0, 0, IMAGE_SIZE.w, IMAGE_SIZE.h);
  BOX_POLYGON.forEach(([x, y], i) => (i ? boxClip.lineTo(x, y) : boxClip.moveTo(x, y)));
  boxClip.closePath();

  // ---- Cadrage ----
  let cssW = 0, cssH = 0, dpr = 1, scale = 1, ox = 0, oy = 0;
  const layout = () => {
    const rect = canvas.getBoundingClientRect();
    cssW = rect.width;
    cssH = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(cssW * dpr));
    canvas.height = Math.max(1, Math.round(cssH * dpr));
    const sx = cssW / IMAGE_SIZE.w, sy = cssH / IMAGE_SIZE.h;
    scale = o.fit === "cover" ? Math.max(sx, sy) : Math.min(sx, sy);
    ox = (cssW - IMAGE_SIZE.w * scale) * o.position[0];
    oy = (cssH - IMAGE_SIZE.h * scale) * o.position[1];
    if (isStill()) draw(0, 0);
  };

  // ---- Boules : une seule par ligne, départs décalés ----
  const launch = (tr: Track) => {
    const cable = tr.path.kind === "cable";
    tr.busy = true;
    particles.push({
      track: tr,
      d: 0,
      v: cable ? rand(165, 195) : rand(180, 215),
      size: rand(0.95, 1.15),
      trail: rand(70, 95),
      bright: rand(0.9, 1),
    });
  };
  // Premiers départs étalés, dans un ordre mélangé.
  const scheduleInitial = () => {
    const order = tracks.map((_, i) => i).sort(() => Math.random() - 0.5);
    order.forEach((idx, n) => {
      tracks[idx].busy = false;
      tracks[idx].nextLaunch = 0.2 + n * (o.stagger + rand(0.1, 0.35));
    });
  };
  scheduleInitial();

  const spawnSparkle = () => {
    const tr = tracks[(Math.random() * tracks.length) | 0];
    const [x, y] = pointAt(tr, rand(0, tr.length));
    sparkles.push({ x: x + rand(-28, 28), y: y + rand(-22, 22), vx: rand(-6, 6), vy: rand(-8, 2), age: 0, life: rand(1.5, 4), size: rand(0.25, 0.6) });
  };

  const sprite = (img: HTMLCanvasElement, x: number, y: number, r: number, a: number) => {
    if (a <= 0.003) return;
    ctx.globalAlpha = Math.min(1, a);
    ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
  };

  // ---- Mise à jour ----
  const update = (dt: number, t: number) => {
    const sp = o.speed;
    for (const tr of tracks) {
      tr.flash *= Math.exp(-dt * 3.2);
      if (tr.busy || t < tr.nextLaunch) continue;
      // Pas deux départs en même temps : on décale si une autre ligne vient de partir.
      if (t - lastLaunch < o.stagger) {
        tr.nextLaunch = lastLaunch + o.stagger + rand(0.05, 0.3);
        continue;
      }
      launch(tr);
      lastLaunch = t;
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const ease = 0.65 + 0.35 * smooth(0, 90, p.d); // léger élan au départ
      p.d += p.v * ease * dt * sp;
      if (p.d >= p.track.length) {
        p.track.busy = false;
        p.track.nextLaunch = t + (o.pause * rand(0.6, 1.4)) / Math.max(0.2, sp);
        p.track.flash = Math.min(1.2, p.track.flash + 0.75 * p.bright);
        if (p.track.path.kind === "cable") {
          boxPulse = Math.min(1, boxPulse + 0.6);
          if (o.ripples && t - lastRipple > 0.6) {
            ripples.push({ age: 0 });
            lastRipple = t;
          }
        }
        particles.splice(i, 1);
      }
    }
    boxPulse *= Math.exp(-dt * 1.6);
    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].age += dt;
      if (ripples[i].age > 1.6) ripples.splice(i, 1);
    }
    if (o.sparkles) {
      const target = 40;
      if (sparkles.length < target && Math.random() < 0.5) spawnSparkle();
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.age += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.age > s.life) sparkles.splice(i, 1);
      }
    } else sparkles.length = 0;
  };

  // ---- Rendu ----
  const draw = (t: number, _dt: number) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "butt";
    ctx.lineJoin = "round";

    // 1. Pulsation des lignes : respiration lente + vague qui avance dans le sens du flux.
    if (o.pulse > 0) {
      const still = isStill();
      for (const tr of tracks) {
        const breath = 0.72 + 0.28 * Math.sin(t * 0.9 + tr.phase);
        for (const c of tr.chunks) {
          const w = still ? 0.4 : 0.5 + 0.5 * Math.sin((c.mid / 230) * Math.PI * 2 - t * 2.1 + tr.phase);
          const a = o.pulse * (0.07 + 0.3 * w * w * w) * breath;
          ctx.globalAlpha = Math.min(1, a * 0.35);
          ctx.strokeStyle = glowStroke;
          ctx.lineWidth = 7;
          ctx.stroke(c.path);
          ctx.globalAlpha = Math.min(1, a * 0.9);
          ctx.strokeStyle = coreStroke;
          ctx.lineWidth = 1.6;
          ctx.stroke(c.path);
        }
      }
    }
    if (isStill()) {
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      return;
    }

    // 2. Ondes autour du boîtier (derrière le boîtier).
    if (ripples.length) {
      ctx.save();
      ctx.clip(boxClip, "evenodd");
      for (const r of ripples) {
        const k = r.age / 1.6;
        const rad = 125 + 50 * (1 - Math.pow(1 - k, 2));
        ctx.globalAlpha = 0.3 * (1 - k) * (1 - k);
        ctx.strokeStyle = coreStroke;
        ctx.lineWidth = 1.3 * (1 - k) + 0.4;
        ctx.beginPath();
        ctx.ellipse(BOX_CENTER[0], BOX_CENTER[1], rad, rad * 0.92, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Halo du boîtier quand les données arrivent.
    if (boxPulse > 0.01) {
      sprite(glow, 810, 555, 32 + 12 * boxPulse, 0.4 * boxPulse);
    }

    // 4. Nœuds d'arrivée qui s'allument.
    for (const tr of tracks) {
      if (tr.flash < 0.01) continue;
      const x = tr.xs[tr.xs.length - 1], y = tr.ys[tr.ys.length - 1];
      sprite(glow, x, y, 16 + 14 * tr.flash, 0.6 * tr.flash);
      sprite(core, x, y, 5 + 3 * tr.flash, 0.9 * tr.flash);
    }

    // 5. Particules d'ambiance.
    for (const s of sparkles) {
      const a = Math.sin((Math.PI * s.age) / s.life) * (0.35 + 0.25 * Math.sin(s.age * 9 + s.x));
      sprite(core, s.x, s.y, 4 * s.size + 1, a);
    }

    // 6. Boules de données avec traînée.
    for (const p of particles) {
      const L = p.track.length;
      const fade = smooth(0, 45, p.d) * (1 - smooth(L - 10, L, p.d)) * p.bright;
      const N = 16, step = p.trail / N;
      for (let i = N; i >= 1; i--) {
        const dd = p.d - i * step;
        if (dd < 0) continue;
        const k = 1 - i / N;
        const [x, y] = pointAt(p.track, dd);
        sprite(glow, x, y, p.size * (3 + 5 * k), fade * Math.pow(k, 1.6) * 0.75);
        if (i < 5) sprite(core, x, y, p.size * (2 + 3 * k), fade * k * 0.6);
      }
      const [x, y] = pointAt(p.track, p.d);
      sprite(glow, x, y, p.size * 24, fade * 0.75);
      sprite(core, x, y, p.size * 10, fade);
      sprite(core, x, y, p.size * 4, fade);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  // ---- Boucle ----
  let raf = 0, last = 0, time = 0, visible = true, running = false;
  const frame = (now: number) => {
    raf = 0;
    if (!running) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    time += dt;
    update(dt, time);
    draw(time, dt);
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (running || isStill() || !visible || document.hidden) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  const refresh = () => {
    stop();
    layout();
    if (isStill()) draw(0, 0);
    else start();
  };

  const ro = new ResizeObserver(() => layout());
  ro.observe(canvas);
  const io = new IntersectionObserver((e) => {
    visible = e[0]?.isIntersecting ?? true;
    visible ? start() : stop();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);
  mq?.addEventListener?.("change", refresh);

  refresh();

  return {
    setOptions(input) {
      const n = Object.fromEntries(Object.entries(input).filter(([, v]) => v !== undefined)) as Partial<TruckFlowOptions>;
      const colorChanged = n.color && n.color !== o.color;
      opts = { ...opts, ...n };
      o = { ...o, ...n } as typeof o;
      if (colorChanged) buildSprites();
      refresh();
    },
    destroy() {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq?.removeEventListener?.("change", refresh);
    },
  };
}
