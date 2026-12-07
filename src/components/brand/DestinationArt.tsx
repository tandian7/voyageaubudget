import type { TripType } from "@/domain/types";

/**
 * Illustration éditoriale d'une destination, façon affiche de voyage minimaliste.
 * Générée à partir du slug (variations stables) et du type de voyage principal :
 * plage, montagnes, ville, dunes. Sert tant qu'aucune photographie n'est fournie.
 */

const PALETTES = [
  { sky: "#F3E1CC", sun: "#E87950", far: "#BFC8B4", mid: "#24574A", near: "#173F35", light: "#F6F2E9", sand: "#F4DE9C" },
  { sky: "#D8DFCE", sun: "#E87950", far: "#A9B79C", mid: "#24574A", near: "#173F35", light: "#F6F2E9", sand: "#F3E1CC" },
  { sky: "#F9DCCF", sun: "#E87950", far: "#F0A285", mid: "#24574A", near: "#173F35", light: "#F6F2E9", sand: "#F4DE9C" },
  { sky: "#E87950", sun: "#F6F2E9", far: "#F0A285", mid: "#24574A", near: "#173F35", light: "#F6F2E9", sand: "#F4DE9C" },
] as const;

type Palette = (typeof PALETTES)[number];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function DestinationArt({
  slug,
  tripTypes,
  className = "",
  flightPath = false,
}: {
  slug: string;
  tripTypes: TripType[];
  className?: string;
  flightPath?: boolean;
}) {
  const h = hash(slug);
  const p = PALETTES[h % PALETTES.length];
  const sunX = 70 + ((h >>> 4) % 260);
  const sunY = 72 + ((h >>> 9) % 46);
  const sunR = 30 + ((h >>> 13) % 18);
  const motif = tripTypes.includes("plage") && tripTypes[0] !== "nature" ? "plage" : tripTypes[0] === "nature" ? "nature" : tripTypes[0] === "aventure" ? "dunes" : "ville";

  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden focusable="false">
      <rect width="400" height="300" fill={p.sky} />
      <circle cx={sunX} cy={sunY} r={sunR} fill={p.sun} />
      <circle cx={sunX} cy={sunY} r={sunR + 14} fill="none" stroke={p.sun} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2 6" />
      {flightPath && (
        <g>
          <path d="M-10 150 C 90 60, 220 40, 410 70" fill="none" stroke={p.near} strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 9" />
          <path d="M352 52 l14 6 -14 6 3 -6z" fill={p.near} opacity="0.75" />
        </g>
      )}
      {motif === "plage" && <Beach p={p} h={h} />}
      {motif === "nature" && <Mountains p={p} h={h} />}
      {motif === "dunes" && <Dunes p={p} h={h} />}
      {motif === "ville" && <City p={p} h={h} />}
    </svg>
  );
}

function Beach({ p, h }: { p: Palette; h: number }) {
  const boatX = 230 + ((h >>> 3) % 120);
  return (
    <g>
      <path d="M0 192 C 60 170 110 168 170 188 L170 192 Z" fill={p.far} />
      <rect y="190" width="400" height="110" fill={p.mid} />
      <g stroke={p.light} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M40 214 q12 -6 24 0 t24 0" />
        <path d="M250 226 q12 -6 24 0 t24 0 t24 0" />
        <path d="M130 246 q12 -6 24 0 t24 0" />
      </g>
      <path d={`M${boatX} 186 l14 -30 v30z M${boatX - 4} 188 h26 l-5 6 h-16z`} fill={p.light} />
      <path d="M0 300 V258 C 90 236 190 252 290 300 Z" fill={p.sand} />
      <path d="M0 300 V276 C 70 266 130 276 180 300 Z" fill={p.near} opacity="0.12" />
    </g>
  );
}

function Mountains({ p, h }: { p: Palette; h: number }) {
  const peak = 90 + ((h >>> 5) % 40);
  return (
    <g>
      <path d={`M0 210 L70 135 L130 185 L210 ${peak} L290 178 L345 132 L400 185 V300 H0Z`} fill={p.far} />
      <path d={`M190 ${peak + 22} L210 ${peak} L232 ${peak + 26} L220 ${peak + 20} L210 ${peak + 28} L200 ${peak + 18}Z`} fill={p.light} />
      <path d="M0 246 L95 168 L175 236 L255 158 L335 226 L400 190 V300 H0Z" fill={p.mid} />
      <path d="M0 300 V266 C 110 244 240 252 400 274 V300Z" fill={p.near} />
      <g fill={p.near}>
        <path d="M300 258 l9 -24 9 24z M318 262 l7 -18 7 18z M56 262 l8 -21 8 21z" />
      </g>
    </g>
  );
}

function Dunes({ p, h }: { p: Palette; h: number }) {
  const cx = 70 + ((h >>> 7) % 240);
  return (
    <g>
      <path d="M0 214 C 80 180 150 186 230 210 C 300 230 350 206 400 196 V300 H0Z" fill={p.far} />
      <path d="M0 244 C 90 214 190 222 260 248 C 320 268 360 250 400 240 V300 H0Z" fill={p.mid} />
      <path d="M0 300 V276 C 120 254 260 262 400 286 V300Z" fill={p.near} />
      <path d={`M${cx} 252 v-26 M${cx} 238 h-8 v-8 M${cx} 234 h7 v-10`} stroke={p.near} strokeWidth="5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function City({ p, h }: { p: Palette; h: number }) {
  const heights = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 40 + ((h >>> (i * 3)) % 56));
  const domeAt = 1 + ((h >>> 11) % 5);
  return (
    <g>
      <path d="M0 220 C 90 196 170 204 250 218 C 320 230 360 214 400 206 V300 H0Z" fill={p.far} />
      {heights.map((ht, i) => {
        const x = 18 + i * 48;
        const top = 236 - ht;
        return (
          <g key={i}>
            <rect x={x} y={top} width="40" height={ht + 10} fill={i % 2 ? p.mid : p.near} />
            {i === domeAt && <path d={`M${x} ${top} a20 20 0 0 1 40 0z`} fill={i % 2 ? p.mid : p.near} />}
            {i === domeAt && <rect x={x + 18} y={top - 30} width="4" height="12" fill={i % 2 ? p.mid : p.near} />}
            <path d={`M${x + 12} ${top + 30} v-8 a8 8 0 0 1 16 0 v8z`} fill={p.light} opacity="0.55" />
          </g>
        );
      })}
      <rect y="244" width="400" height="56" fill={p.near} />
      <path d="M0 262 H400" stroke={p.light} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="14 10" />
    </g>
  );
}
