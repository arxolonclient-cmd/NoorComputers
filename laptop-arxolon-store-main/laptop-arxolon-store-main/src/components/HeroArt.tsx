/**
 * Flat vector hero illustrations (own artwork, Noor navy/light-orange),
 * matching the sample hero composition: illustration fills the right side,
 * people at desks, gift box, check laptop, route, coder — no photos.
 */
export type HeroArtKind = "gift" | "student" | "checks" | "office" | "cod" | "code" | "rental";

const NAVY = "#08214A";
const INK = "#0B1B33";
const ORANGE = "#FDA739";
const ORANGE_D = "#FB9D22";
const CREAM = "#FFF3DF";
const SKY = "#BFD9F2";
const PALE = "#DCEAF8";
const WHITE = "#FFFFFF";
const SILVER = "#C9D4E2";
const SILVER_D = "#9FB2C8";

function Firework({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g stroke={c} strokeWidth={3.4} strokeLinecap="round" className="nc-hero-sparkles">
      {rays.map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <line key={a} x1={x + Math.cos(r) * 9 * s} y1={y + Math.sin(r) * 9 * s}
            x2={x + Math.cos(r) * 22 * s} y2={y + Math.sin(r) * 22 * s} />
        );
      })}
      <circle cx={x} cy={y} r={3.4 * s} fill={c} stroke="none" />
    </g>
  );
}

function Sparkle({ x, y, s = 1, c = ORANGE }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <path className="nc-hero-sparkles" fill={c}
      d={`M${x} ${y - 13 * s} L${x + 3.6 * s} ${y - 3.6 * s} L${x + 13 * s} ${y} L${x + 3.6 * s} ${y + 3.6 * s} L${x} ${y + 13 * s} L${x - 3.6 * s} ${y + 3.6 * s} L${x - 13 * s} ${y} L${x - 3.6 * s} ${y - 3.6 * s} Z`} />
  );
}

/** Silver laptop, front facing. screen = inner content coordinates. */
function Laptop({ x, y, w, dark = false, children }: {
  x: number; y: number; w: number; dark?: boolean; children?: React.ReactNode;
}) {
  const h = w * 0.64;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={11} fill={SILVER_D} />
      <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={7} fill={dark ? INK : WHITE} />
      {children}
      <path d={`M${x - 16} ${y + h + 13} L${x + w + 16} ${y + h + 13} L${x + w - 4} ${y + h} L${x + 4} ${y + h} Z`} fill={SILVER} />
      <rect x={x + w / 2 - 22} y={y + h + 3} width={44} height={5} rx={2.5} fill={SILVER_D} />
    </g>
  );
}

function Face({ x, y, skin, hair, glasses = false }: {
  x: number; y: number; skin: string; hair: string; glasses?: boolean;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={27} fill={skin} />
      <path d={`M${x - 27} ${y - 4} a27 27 0 0 1 54 0 l0 -8 a27 19 0 0 0 -54 0 z`} fill={hair} />
      <circle cx={x - 10} cy={y + 3} r={2.8} fill={INK} />
      <circle cx={x + 10} cy={y + 3} r={2.8} fill={INK} />
      <path d={`M${x - 8} ${y + 13} q8 7 16 0`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <circle cx={x - 17} cy={y + 11} r={5} fill={ORANGE} opacity={0.45} />
      <circle cx={x + 17} cy={y + 11} r={5} fill={ORANGE} opacity={0.45} />
      {glasses && (
        <g fill="none" stroke={INK} strokeWidth={3.2}>
          <circle cx={x - 11} cy={y + 3} r={10.5} />
          <circle cx={x + 11} cy={y + 3} r={10.5} />
          <path d={`M${x - 1} ${y + 1} h2 M${x - 21} ${y} l-7 -3 M${x + 21} ${y} l7 -3`} />
        </g>
      )}
    </g>
  );
}

function TickBadge({ x, y, r = 24 }: { x: number; y: number; r?: number }) {
  return (
    <g className="nc-hero-bob">
      <circle cx={x} cy={y} r={r} fill={WHITE} />
      <path d={`M${x - r * 0.45} ${y} l${r * 0.32} ${r * 0.34} l${r * 0.62} -${r * 0.68}`}
        fill="none" stroke={ORANGE_D} strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Desk({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={15} rx={7} fill={INK} />
      <rect x={x + 22} y={y + 15} width={13} height={42} fill={INK} opacity={0.85} />
      <rect x={x + w - 35} y={y + 15} width={13} height={42} fill={INK} opacity={0.85} />
    </g>
  );
}

function Books({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={62} height={15} rx={4} fill={SKY} />
      <rect x={x + 6} y={y - 15} width={54} height={15} rx={4} fill={ORANGE} />
      <rect x={x + 12} y={y - 30} width={46} height={15} rx={4} fill={WHITE} />
      <rect x={x + 18} y={y - 25} width={26} height={5} rx={2.5} fill={SKY} />
    </g>
  );
}

export function HeroArt({ kind }: { kind: HeroArtKind }) {
  return (
    <svg viewBox="0 0 440 310" className="h-auto w-full" role="img" aria-hidden="true">
      {kind === "gift" && (
        <g>
          <Firework x={52} y={52} c={WHITE} />
          <Firework x={388} y={44} c={ORANGE} s={0.85} />
          <Firework x={366} y={132} c={WHITE} s={0.6} />
          <Sparkle x={92} y={122} />
          <Sparkle x={348} y={196} s={0.8} c={WHITE} />
          {/* light cone */}
          <path d="M168 108 L272 108 L330 252 L110 252 Z" fill={CREAM} opacity={0.3} className="nc-hero-cone" />
          {/* rising laptop */}
          <g className="nc-hero-rise">
            <Laptop x={142} y={38} w={156} dark>
              <text x={220} y={102} textAnchor="middle" fontSize={31} fontWeight={800} fill={ORANGE}>−₹1,000</text>
              <text x={220} y={126} textAnchor="middle" fontSize={12.5} fontWeight={700} letterSpacing={2} fill={WHITE}>NEW YEAR GIFT</text>
            </Laptop>
          </g>
          {/* leaning lid with bow */}
          <g transform="rotate(-24 92 214)">
            <rect x={28} y={196} width={132} height={34} rx={9} fill={ORANGE_D} />
            <rect x={84} y={196} width={20} height={34} fill={WHITE} />
          </g>
          <g fill={WHITE}>
            <ellipse cx={66} cy={178} rx={21} ry={12} transform="rotate(-28 66 178)" />
            <ellipse cx={104} cy={178} rx={21} ry={12} transform="rotate(28 104 178)" />
            <circle cx={85} cy={182} r={8} fill={CREAM} />
          </g>
          {/* open box */}
          <g className="nc-hero-bob">
            <path d="M126 208 L314 208 L300 292 L140 292 Z" fill={ORANGE} />
            <path d="M126 208 L314 208 L308 238 L132 238 Z" fill={ORANGE_D} />
            <rect x={208} y={208} width={24} height={84} fill={WHITE} />
            <ellipse cx={220} cy={208} rx={94} ry={13} fill={CREAM} />
            <ellipse cx={220} cy={208} rx={76} ry={9} fill={NAVY} opacity={0.22} />
          </g>
          <g fill={ORANGE}>
            <circle cx={104} cy={262} r={5} /><circle cx={340} cy={258} r={5} />
            <rect x={84} y={286} width={12} height={5} rx={2.5} transform="rotate(28 90 288)" />
            <rect x={344} y={284} width={12} height={5} rx={2.5} transform="rotate(-28 350 286)" />
          </g>
        </g>
      )}

      {kind === "student" && (
        <g>
          <circle cx={220} cy={132} r={114} fill={PALE} opacity={0.32} />
          {/* long hair behind, girl centred like the sample */}
          <rect x={158} y={36} width={124} height={182} rx={58} fill="#3A2718" />
          <g transform="translate(-70 -30) scale(1.32)"><Face x={220} y={92} skin="#C68642" hair="#3A2718" glasses /></g>
          {/* torso + arms to the laptop in front of her */}
          <path d="M136 242 q6 -96 84 -96 q78 0 84 96 z" fill={ORANGE} />
          <path d="M196 150 q24 16 48 0 l-6 22 q-18 10 -36 0 z" fill={WHITE} />
          <path d="M156 196 q-16 26 -12 44 M284 196 q16 26 12 44" fill="none" stroke="#C68642" strokeWidth={18} strokeLinecap="round" />
          <Desk x={52} y={242} w={336} />
          <Books x={62} y={226} />
          {/* laptop centred in front, clearly visible */}
          <Laptop x={148} y={152} w={144}>
            <rect x={168} y={172} width={80} height={11} rx={5.5} fill={SKY} />
            <rect x={168} y={194} width={104} height={11} rx={5.5} fill={CREAM} />
            <rect x={168} y={216} width={58} height={11} rx={5.5} fill={ORANGE} />
          </Laptop>
          {/* mug */}
          <g>
            <rect x={354} y={208} width={30} height={34} rx={6} fill={WHITE} />
            <path d="M384 216 q19 5 0 19" fill="none" stroke={WHITE} strokeWidth={6} />
            <path d="M363 194 q5 -9 0 -17 M375 194 q5 -9 0 -17" stroke={SKY} strokeWidth={4.5} fill="none" strokeLinecap="round" className="nc-hero-steam" />
          </g>
          {/* badges: chat card + tick */}
          <g className="nc-hero-bob">
            <rect x={30} y={96} width={66} height={50} rx={13} fill={INK} />
            <rect x={44} y={111} width={38} height={8} rx={4} fill={ORANGE} />
            <rect x={44} y={126} width={26} height={8} rx={4} fill={SKY} />
          </g>
          <TickBadge x={366} y={104} />
          <Sparkle x={330} y={40} s={0.8} />
        </g>
      )}

      {kind === "checks" && (
        <g>
          <Sparkle x={48} y={60} />
          <Sparkle x={396} y={84} s={0.85} c={WHITE} />
          <Laptop x={86} y={34} w={268} dark>
            {["Screen", "Keyboard", "Battery", "Ports"].map((label, i) => (
              <g key={label}>
                <circle cx={132} cy={76 + i * 38} r={13} fill={ORANGE} />
                <path d={`M126 ${76 + i * 38} l5 5 l9 -10`} stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <text x={158} y={83 + i * 38} fontSize={20} fontWeight={700} fill={WHITE}>{label}</text>
                <rect x={268} y={69 + i * 38} width={58 - i * 8} height={11} rx={5.5} fill={SKY} opacity={0.75} />
              </g>
            ))}
            <rect x={98} y={48} width={244} height={9} rx={4.5} fill={ORANGE} opacity={0.9} className="nc-hero-scan" />
          </Laptop>
          <g className="nc-hero-bob">
            <circle cx={372} cy={238} r={44} fill={ORANGE} />
            <text x={372} y={240} textAnchor="middle" fontSize={36} fontWeight={800} fill={NAVY}>25</text>
            <text x={372} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} letterSpacing={1.5} fill={NAVY}>CHECKS</text>
          </g>
          <TickBadge x={66} y={244} r={30} />
        </g>
      )}

      {kind === "office" && (
        <g>
          {/* office window */}
          <g>
            <rect x={238} y={26} width={168} height={150} rx={16} fill={PALE} opacity={0.5} />
            <path d="M322 26 v150 M238 101 h168" stroke={WHITE} strokeWidth={7} opacity={0.75} />
            <circle cx={364} cy={62} r={17} fill={ORANGE} opacity={0.9} />
          </g>
          <rect x={96} y={50} width={74} height={138} rx={36} fill="#241A12" />
          <Face x={133} y={86} skin="#8D5524" hair="#241A12" />
          {/* blazer torso */}
          <path d="M84 240 q2 -90 49 -90 q47 0 49 90 z" fill={NAVY} />
          <path d="M118 152 L133 196 L148 152 L140 150 L133 166 L126 150 Z" fill={WHITE} />
          <path d="M164 184 q42 16 58 42" fill="none" stroke="#8D5524" strokeWidth={16} strokeLinecap="round" />
          <Desk x={40} y={240} w={360} />
          <Books x={48} y={224} />
          <Laptop x={196} y={148} w={140}>
            <rect x={216} y={190} width={19} height={34} rx={4} fill={SKY} />
            <rect x={244} y={172} width={19} height={52} rx={4} fill={ORANGE} />
            <rect x={272} y={198} width={19} height={26} rx={4} fill={NAVY} opacity={0.7} />
            <rect x={300} y={182} width={19} height={42} rx={4} fill={CREAM} />
          </Laptop>
          {/* plant */}
          <g>
            <path d="M372 240 l6 -34 h34 l6 34 z" fill={ORANGE_D} />
            <path d="M395 206 q-26 -8 -30 -38 q26 4 30 38 M395 206 q2 -34 24 -46 q6 28 -24 46 M395 206 q-4 -30 -22 -40" fill="none" stroke="#3E9B6B" strokeWidth={9} strokeLinecap="round" />
          </g>
          {/* badges: chart + envelope tick */}
          <g className="nc-hero-bob">
            <rect x={26} y={44} width={60} height={56} rx={14} fill={INK} />
            <rect x={40} y={72} width={9} height={16} rx={3} fill={SKY} />
            <rect x={53} y={62} width={9} height={26} rx={3} fill={ORANGE} />
            <rect x={66} y={54} width={9} height={34} rx={3} fill={WHITE} />
          </g>
          <g className="nc-hero-bob" style={{ animationDelay: "0.7s" }}>
            <rect x={356} y={196} width={0} height={0} fill="none" />
            <circle cx={404} cy={150} r={25} fill={WHITE} />
            <rect x={389} y={140} width={30} height={20} rx={4} fill="none" stroke={NAVY} strokeWidth={3.4} />
            <path d="M390 142 l14 10 l14 -10" fill="none" stroke={ORANGE_D} strokeWidth={3.4} strokeLinecap="round" />
          </g>
        </g>
      )}

      {kind === "cod" && (
        <g>
          <Sparkle x={70} y={56} s={0.85} />
          <Sparkle x={382} y={52} s={0.75} c={WHITE} />
          {/* wavy route */}
          <path d="M66 232 C140 160 196 258 272 188 C322 142 356 160 392 118"
            fill="none" stroke={ORANGE} strokeWidth={7} strokeLinecap="round" className="nc-hero-route" />
          {/* shop house left */}
          <g>
            <path d="M36 168 L88 122 L140 168 Z" fill={ORANGE} />
            <rect x={50} y={166} width={76} height={66} rx={7} fill={WHITE} />
            <rect x={76} y={190} width={24} height={42} rx={5} fill={NAVY} />
            <rect x={58} y={178} width={16} height={16} rx={3} fill={SKY} />
            <rect x={104} y={178} width={16} height={16} rx={3} fill={SKY} />
            <text x={88} y={258} textAnchor="middle" fontSize={15} fontWeight={700} fill={WHITE}>Noor shop</text>
          </g>
          {/* home right */}
          <g>
            <path d="M322 132 L366 94 L410 132 Z" fill={SKY} />
            <rect x={334} y={130} width={64} height={56} rx={7} fill={CREAM} />
            <rect x={355} y={150} width={22} height={36} rx={5} fill={ORANGE_D} />
            <text x={366} y={212} textAnchor="middle" fontSize={15} fontWeight={700} fill={WHITE}>Your door</text>
          </g>
          {/* parcel on route */}
          <g className="nc-hero-bob">
            <rect x={178} y={118} width={92} height={72} rx={12} fill={ORANGE} />
            <rect x={178} y={118} width={92} height={20} rx={10} fill={ORANGE_D} />
            <rect x={214} y={118} width={20} height={72} fill={WHITE} />
            <text x={224} y={172} textAnchor="middle" fontSize={19} fontWeight={800} fill={NAVY}>₹890</text>
          </g>
          <circle cx={392} cy={118} r={11} fill={ORANGE} stroke={WHITE} strokeWidth={4} />
          <rect x={138} y={258} width={186} height={34} rx={17} fill={WHITE} />
          <text x={231} y={280} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={NAVY}>PAY THE REST AT HOME</text>
        </g>
      )}

      {kind === "code" && (
        <g>
          {/* arch backdrop */}
          <path d="M104 292 L104 150 a116 116 0 0 1 232 0 L336 292 Z" fill={INK} opacity={0.55} />
          <path d="M128 292 L128 162 a92 92 0 0 1 184 0 L312 292 Z" fill={SKY} opacity={0.28} />
          {/* cushion */}
          <ellipse cx={220} cy={272} rx={118} ry={26} fill={ORANGE} opacity={0.9} />
          <Face x={220} y={104} skin="#E0AC69" hair="#241A12" />
          {/* headphones */}
          <path d="M188 102 a34 34 0 0 1 64 0" fill="none" stroke={ORANGE} strokeWidth={11} strokeLinecap="round" />
          <rect x={180} y={94} width={19} height={38} rx={9.5} fill={ORANGE_D} />
          <rect x={241} y={94} width={19} height={38} rx={9.5} fill={ORANGE_D} />
          {/* torso */}
          <path d="M172 238 q4 -76 48 -76 q44 0 48 76 z" fill={WHITE} />
          <path d="M186 196 q-24 22 -20 44 M254 196 q24 22 20 44" fill="none" stroke="#E0AC69" strokeWidth={16} strokeLinecap="round" />
          {/* cross-legged */}
          <path d="M140 282 q80 -34 160 0 q-14 20 -44 14 l-72 0 q-30 6 -44 -14z" fill={NAVY} />
          {/* laptop on lap */}
          <Laptop x={162} y={186} w={116}>
            <text x={220} y={228} textAnchor="middle" fontSize={26} fontWeight={800} fill={NAVY}>{"</>"}</text>
            <rect x={188} y={240} width={64} height={9} rx={4.5} fill={ORANGE} />
          </Laptop>
          {/* badges */}
          <g className="nc-hero-bob">
            <rect x={34} y={120} width={72} height={48} rx={13} fill={WHITE} />
            <text x={70} y={152} textAnchor="middle" fontSize={22} fontWeight={800} fill={NAVY}>{"</>"}</text>
          </g>
          <g className="nc-hero-bob" style={{ animationDelay: "0.7s" }}>
            <rect x={338} y={116} width={66} height={52} rx={13} fill={ORANGE} />
            <circle cx={356} cy={132} r={6} fill={NAVY} />
            <path d="M346 158 l16 -16 l11 11 l8 -8 l15 13 z" fill={NAVY} />
          </g>
          <g fill={ORANGE} className="nc-hero-bob" style={{ animationDelay: "1.1s" }}>
            <circle cx={366} cy={76} r={9} />
            <rect x={372} y={40} width={6} height={38} rx={3} />
            <path d="M372 40 q20 2 18 18 q-8 -10 -18 -8z" />
          </g>
          <Sparkle x={84} y={66} s={0.85} />
        </g>
      )}

      {kind === "rental" && (
        <g>
          <Firework x={56} y={48} c={WHITE} s={0.8} />
          <Sparkle x={392} y={60} />
          <Sparkle x={356} y={128} s={0.7} c={WHITE} />
          {/* corporate building */}
          <g className="nc-hero-bob">
            <rect x={150} y={38} width={140} height={196} rx={10} fill={PALE} />
            <rect x={150} y={38} width={140} height={26} rx={10} fill={ORANGE} />
            {[0,1,2,3].map((r) => [0,1,2].map((c) => (
              <rect key={`${r}-${c}`} x={168 + c*40} y={80 + r*34} width={24} height={20} rx={4}
                fill={(r + c) % 2 ? SKY : ORANGE} opacity={(r + c) % 2 ? 1 : 0.85} />
            )))}
            <rect x={202} y={196} width={36} height={38} rx={5} fill={NAVY} />
          </g>
          {/* laptop left, desktop right */}
          <g className="nc-hero-rise">
            <Laptop x={36} y={196} w={128}>
              <rect x={58} y={218} width={84} height={10} rx={5} fill={ORANGE} />
              <rect x={70} y={238} width={60} height={8} rx={4} fill={SKY} />
            </Laptop>
          </g>
          <g className="nc-hero-rise">
            <rect x={300} y={188} width={112} height={76} rx={9} fill={SILVER_D} />
            <rect x={308} y={196} width={96} height={60} rx={6} fill={WHITE} />
            <rect x={322} y={210} width={68} height={10} rx={5} fill={ORANGE} />
            <rect x={334} y={230} width={44} height={8} rx={4} fill={SKY} />
            <rect x={348} y={264} width={16} height={16} fill={SILVER_D} />
            <rect x={326} y={280} width={60} height={8} rx={4} fill={SILVER} />
          </g>
          {/* minimum 5 badge */}
          <g className="nc-hero-bob">
            <circle cx={330} cy={92} r={40} fill={ORANGE} />
            <circle cx={330} cy={92} r={40} fill="none" stroke={WHITE} strokeWidth={4} strokeDasharray="7 6" />
            <text x={330} y={90} textAnchor="middle" fontSize={17} fontWeight={800} fill={NAVY}>MIN</text>
            <text x={330} y={116} textAnchor="middle" fontSize={26} fontWeight={800} fill={NAVY}>5</text>
          </g>
          <TickBadge x={104} y={120} r={25} />
        </g>
      )}
    </svg>
  );
}
