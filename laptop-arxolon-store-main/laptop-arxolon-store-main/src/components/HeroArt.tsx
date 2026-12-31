/**
 * Flat vector hero illustrations (own artwork, Noor navy/light-orange),
 * in the sample's illustration style — no photos in the hero.
 */
export type HeroArtKind = "gift" | "student" | "checks" | "office" | "cod" | "code";

const NAVY = "#08214A";
const ORANGE = "#FDA739";
const ORANGE_D = "#FB9D22";
const CREAM = "#FFF3DF";
const SKY = "#BFD9F2";
const WHITE = "#FFFFFF";

function Sparkles() {
  return (
    <g className="nc-hero-sparkles" fill={ORANGE}>
      <path d="M52 44l3.5 9 9 3.5-9 3.5L52 69l-3.5-9-9-3.5 9-3.5z" />
      <path d="M352 36l3 7.5 7.5 3-7.5 3-3 7.5-3-7.5-7.5-3 7.5-3z" />
      <circle cx="330" cy="96" r="4" />
      <circle cx="66" cy="112" r="4" />
      <circle cx="382" cy="150" r="3" />
      <circle cx="30" cy="180" r="3" />
    </g>
  );
}

function Laptop({ x, y, w, screen }: { x: number; y: number; w: number; screen: React.ReactNode }) {
  const h = w * 0.62;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={NAVY} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={6} fill={WHITE} />
      {screen}
      <path d={`M${x - 14} ${y + h + 12} L${x + w + 14} ${y + h + 12} L${x + w - 6} ${y + h} L${x + 6} ${y + h} Z`} fill={SKY} />
    </g>
  );
}

function Person({ x, y, skin, hair, top, longHair = false }: {
  x: number; y: number; skin: string; hair: string; top: string; longHair?: boolean;
}) {
  return (
    <g>
      {longHair && <rect x={x - 24} y={y - 6} width={48} height={86} rx={22} fill={hair} />}
      <circle cx={x} cy={y + 16} r={21} fill={skin} />
      <path d={`M${x - 21} ${y + 14} a21 21 0 0 1 42 0 l0 -6 a21 15 0 0 0 -42 0 z`} fill={hair} />
      <path d={`M${x - 30} ${y + 104} q0 -58 30 -58 q30 0 30 58 z`} fill={top} />
    </g>
  );
}

export function HeroArt({ kind }: { kind: HeroArtKind }) {
  return (
    <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-hidden="true">
      <circle cx="210" cy="150" r="128" fill={WHITE} opacity="0.14" />
      <circle cx="210" cy="150" r="98" fill={WHITE} opacity="0.10" />
      <Sparkles />

      {kind === "gift" && (
        <g>
          <path d="M150 96 L270 96 L316 236 L104 236 Z" fill={ORANGE} opacity="0.28" className="nc-hero-cone" />
          <g className="nc-hero-rise">
            <Laptop x={138} y={62} w={144} screen={
              <>
                <rect x="150" y="74" width="120" height="72" rx="6" fill={CREAM} />
                <text x="210" y="112" textAnchor="middle" fontSize="30" fontWeight="800" fill={NAVY}>−₹1,000</text>
                <text x="210" y="134" textAnchor="middle" fontSize="12" fontWeight="700" fill={ORANGE_D}>NEW YEAR GIFT</text>
              </>
            } />
          </g>
          <g className="nc-hero-bob">
            <rect x="118" y="196" width="184" height="74" rx="10" fill={ORANGE} />
            <rect x="118" y="196" width="184" height="20" rx="10" fill={ORANGE_D} />
            <rect x="198" y="196" width="24" height="74" fill={NAVY} />
            <path d="M210 196 c-34 -30 -62 -6 -44 10 c14 12 36 -2 44 -10 c8 8 30 22 44 10 c18 -16 -10 -40 -44 -10z" fill={NAVY} />
          </g>
          <g fill={ORANGE}>
            <circle cx="96" cy="150" r="5" /><circle cx="326" cy="138" r="5" />
            <rect x="84" y="196" width="10" height="4" rx="2" transform="rotate(30 89 198)" />
            <rect x="326" y="200" width="10" height="4" rx="2" transform="rotate(-30 331 202)" />
          </g>
        </g>
      )}

      {kind === "student" && (
        <g>
          <circle cx="210" cy="86" r="52" fill={CREAM} opacity="0.9" />
          <Person x={150} y={66} skin="#C68642" hair="#2B2118" top={ORANGE} longHair />
          <rect x="86" y="196" width="248" height="14" rx="7" fill={NAVY} />
          <Laptop x={196} y={118} w={128} screen={
            <>
              <rect x="208" y="130" width="70" height="10" rx="5" fill={SKY} />
              <rect x="208" y="148" width="96" height="10" rx="5" fill={CREAM} />
              <rect x="208" y="166" width="52" height="10" rx="5" fill={ORANGE} />
            </>
          } />
          <g>
            <rect x="96" y="168" width="52" height="12" rx="3" fill={SKY} />
            <rect x="102" y="154" width="46" height="12" rx="3" fill={ORANGE} />
            <rect x="108" y="140" width="40" height="12" rx="3" fill={WHITE} />
          </g>
          <g>
            <rect x="336" y="168" width="26" height="28" rx="5" fill={WHITE} />
            <path d="M362 174 q16 4 0 16" fill="none" stroke={WHITE} strokeWidth="5" />
            <path d="M344 156 q4 -8 0 -14 M354 156 q4 -8 0 -14" stroke={SKY} strokeWidth="4" fill="none" strokeLinecap="round" className="nc-hero-steam" />
          </g>
          <g fontSize="12" fontWeight="800">
            <rect x="52" y="58" width="74" height="26" rx="13" fill={WHITE} />
            <text x="89" y="75" textAnchor="middle" fill={NAVY}>STUDY</text>
            <rect x="300" y="52" width="82" height="26" rx="13" fill={ORANGE} />
            <text x="341" y="69" textAnchor="middle" fill={NAVY}>25 CHECKS</text>
          </g>
        </g>
      )}

      {kind === "checks" && (
        <g>
          <Laptop x={96} y={52} w={228} screen={
            <>
              {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                  <circle cx="128" cy={86 + i * 30} r="10" fill={ORANGE} />
                  <path d={`M123 ${86 + i * 30} l4 4 l7 -8`} stroke={NAVY} strokeWidth="3" fill="none" strokeLinecap="round" />
                  <rect x="148" y={80 + i * 30} width={120 - i * 14} height="11" rx="5.5" fill={i % 2 ? CREAM : SKY} />
                </g>
              ))}
              <rect x="108" y="66" width="204" height="8" rx="4" fill={ORANGE} opacity="0.85" className="nc-hero-scan" />
            </>
          } />
          <g className="nc-hero-bob">
            <circle cx="330" cy="196" r="42" fill={ORANGE} />
            <text x="330" y="196" textAnchor="middle" fontSize="34" fontWeight="800" fill={NAVY}>25</text>
            <text x="330" y="218" textAnchor="middle" fontSize="12" fontWeight="800" fill={NAVY}>CHECKS</text>
          </g>
          <g className="nc-hero-bob" style={{ animationDelay: "0.7s" }}>
            <circle cx="84" cy="216" r="30" fill={WHITE} />
            <path d="M70 216 l10 10 l20 -22" stroke={NAVY} strokeWidth="7" fill="none" strokeLinecap="round" fillOpacity="0" />
          </g>
        </g>
      )}

      {kind === "office" && (
        <g>
          <rect x="52" y="44" width="110" height="76" rx="10" fill={WHITE} opacity="0.92" />
          <rect x="66" y="58" width="58" height="10" rx="5" fill={SKY} />
          <rect x="66" y="76" width="82" height="10" rx="5" fill={CREAM} />
          <rect x="66" y="94" width="44" height="10" rx="5" fill={ORANGE} />
          <Person x={300} y={62} skin="#8D5524" hair="#1D150E" top={SKY} longHair />
          <rect x="76" y="206" width="272" height="14" rx="7" fill={NAVY} />
          <Laptop x={112} y={122} w={140} screen={
            <>
              <rect x="126" y="136" width="18" height="42" rx="4" fill={SKY} />
              <rect x="152" y="122" width="18" height="56" rx="4" fill={ORANGE} />
              <rect x="178" y="146" width="18" height="32" rx="4" fill={NAVY} opacity="0.75" />
              <rect x="204" y="132" width="18" height="46" rx="4" fill={CREAM} />
            </>
          } />
          <g>
            <rect x="330" y="172" width="30" height="34" rx="6" fill={ORANGE} />
            <path d="M360 180 q18 5 0 18" fill="none" stroke={ORANGE} strokeWidth="5" />
          </g>
          <rect x="52" y="150" width="86" height="26" rx="13" fill={WHITE} />
          <text x="95" y="167" textAnchor="middle" fontSize="12" fontWeight="800" fill={NAVY}>OFFICE</text>
        </g>
      )}

      {kind === "cod" && (
        <g>
          <path d="M44 236 C130 170 190 252 268 190 C316 152 348 168 384 128" fill="none" stroke={WHITE} strokeWidth="7" strokeDasharray="2 16" strokeLinecap="round" className="nc-hero-route" />
          <g>
            <path d="M52 150 L96 112 L140 150 Z" fill={ORANGE} />
            <rect x="64" y="148" width="64" height="56" rx="6" fill={WHITE} />
            <rect x="86" y="168" width="20" height="36" rx="4" fill={NAVY} />
          </g>
          <g>
            <path d="M292 116 L330 84 L368 116 Z" fill={SKY} />
            <rect x="302" y="114" width="56" height="48" rx="6" fill={CREAM} />
            <rect x="320" y="130" width="20" height="32" rx="4" fill={ORANGE_D} />
          </g>
          <g className="nc-hero-bob">
            <rect x="158" y="120" width="104" height="66" rx="12" fill={ORANGE} />
            <rect x="158" y="120" width="104" height="18" rx="9" fill={ORANGE_D} />
            <rect x="200" y="120" width="20" height="66" fill={NAVY} />
            <text x="210" y="166" textAnchor="middle" fontSize="15" fontWeight="800" fill={WHITE}>₹890</text>
          </g>
          <circle cx="384" cy="128" r="10" fill={ORANGE} stroke={WHITE} strokeWidth="4" />
          <rect x="128" y="226" width="164" height="30" rx="15" fill={WHITE} />
          <text x="210" y="246" textAnchor="middle" fontSize="13" fontWeight="800" fill={NAVY}>PAY REST AT HOME</text>
        </g>
      )}

      {kind === "code" && (
        <g>
          <Person x={128} y={70} skin="#E0AC69" hair="#241A12" top={WHITE} />
          <path d="M104 84 a26 26 0 0 1 48 0" fill="none" stroke={ORANGE} strokeWidth="9" strokeLinecap="round" />
          <rect x="96" y="80" width="16" height="30" rx="8" fill={ORANGE} />
          <rect x="144" y="80" width="16" height="30" rx="8" fill={ORANGE} />
          <rect x="64" y="206" width="292" height="14" rx="7" fill={NAVY} />
          <Laptop x={188} y={104} w={156} screen={
            <>
              <text x="206" y="140" fontSize="17" fontWeight="800" fill={NAVY}>{"</>"}</text>
              <rect x="244" y="128" width="72" height="10" rx="5" fill={SKY} />
              <rect x="216" y="150" width="96" height="10" rx="5" fill={CREAM} />
              <rect x="216" y="170" width="58" height="10" rx="5" fill={ORANGE} />
              <rect x="282" y="168" width="9" height="14" fill={NAVY} className="nc-hero-cursor" />
            </>
          } />
          <rect x="286" y="52" width="92" height="26" rx="13" fill={ORANGE} />
          <text x="332" y="69" textAnchor="middle" fontSize="12" fontWeight="800" fill={NAVY}>CODING</text>
        </g>
      )}
    </svg>
  );
}
