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
      <path d={`M${x - 16} ${y - 6} q6 -4 12 -1 M${x + 4} ${y - 7} q6 -3 12 1`} fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={x - 10} cy={y + 3} r={2.8} fill={INK} />
      <circle cx={x + 10} cy={y + 3} r={2.8} fill={INK} />
      <path d={`M${x + 1} ${y + 5} q3 5 -1 8`} fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" opacity={0.65} />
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
          {/* halo */}
          <circle cx={220} cy={140} r={120} fill={PALE} opacity={0.34} />
          <circle cx={220} cy={140} r={94} fill={WHITE} opacity={0.14} />
          {/* long dark hair behind shoulders, both sides */}
          <path d="M220 22 q74 0 76 78 l4 128 q0 22 -24 20 l-112 0 q-24 2 -24 -20 l4 -128 q2 -78 76 -78z" fill="#2B1B12" />
          {/* neck */}
          <rect x={205} y={136} width={30} height={40} rx={12} fill="#C68642" />
          <path d="M205 142 q15 14 30 0 l0 16 q-15 10 -30 0z" fill="#A96F35" opacity={0.55} />
          {/* ears + face */}
          <circle cx={173} cy={104} r={11} fill="#D99A5B" />
          <circle cx={267} cy={104} r={11} fill="#D99A5B" />
          <ellipse cx={220} cy={100} rx={48} ry={54} fill="#E3A869" />
          {/* hair top + side strands framing face */}
          <path d="M170 96 q-4 -62 50 -64 q54 2 50 64 q-8 -34 -26 -44 q-24 -12 -48 0 q-18 10 -26 44z" fill="#2B1B12" />
          <path d="M168 78 q-14 70 -6 150 l26 0 q-12 -82 -6 -142z" fill="#2B1B12" />
          <path d="M272 78 q14 70 6 150 l-26 0 q12 -82 6 -142z" fill="#2B1B12" />
          {/* brows, eyes, nose, smile, cheeks */}
          <path d="M188 88 q11 -6 22 -2 M230 86 q11 -4 22 2" fill="none" stroke="#2B1B12" strokeWidth={4} strokeLinecap="round" />
          <circle cx={199} cy={104} r={4.2} fill={INK} />
          <circle cx={241} cy={104} r={4.2} fill={INK} />
          <circle cx={200.5} cy={102.5} r={1.3} fill={WHITE} />
          <circle cx={242.5} cy={102.5} r={1.3} fill={WHITE} />
          <path d="M221 106 q5 10 -2 15 q-3 2 -7 0" fill="none" stroke="#A96F35" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M204 132 q16 13 32 0" fill="none" stroke="#7A3E1D" strokeWidth={4.4} strokeLinecap="round" />
          <ellipse cx={186} cy={124} rx={10} ry={6} fill="#E8836B" opacity={0.55} />
          <ellipse cx={254} cy={124} rx={10} ry={6} fill="#E8836B" opacity={0.55} />
          {/* round glasses */}
          <g fill="none" stroke={INK} strokeWidth={4.4}>
            <circle cx={199} cy={104} r={20} />
            <circle cx={241} cy={104} r={20} />
            <path d="M219 100 q1 -4 2 0 M179 100 l-12 -6 M261 100 l12 -6" strokeLinecap="round" />
          </g>
          {/* orange top, white collar */}
          <path d="M128 256 q4 -66 52 -84 q40 20 80 0 q48 18 52 84z" fill={ORANGE} />
          <path d="M184 168 q36 24 72 0 l-8 20 q-28 15 -56 0z" fill={WHITE} />
          <path d="M196 174 q24 14 48 0" fill="none" stroke={ORANGE_D} strokeWidth={5} strokeLinecap="round" />
          {/* sleeves, forearms, hands on desk */}
          <path d="M140 206 q-26 22 -28 48 l34 6 q4 -30 16 -44z" fill={ORANGE_D} />
          <path d="M300 206 q26 22 28 48 l-34 6 q-4 -30 -16 -44z" fill={ORANGE_D} />
          <path d="M118 248 q22 8 44 4 M322 248 q-22 8 -44 4" fill="none" stroke="#D99A5B" strokeWidth={17} strokeLinecap="round" />
          <ellipse cx={166} cy={252} rx={15} ry={8} fill="#E3A869" />
          <ellipse cx={274} cy={252} rx={15} ry={8} fill="#E3A869" />
          {/* black desk */}
          <rect x={38} y={256} width={364} height={15} rx={7} fill={INK} />
          <rect x={64} y={271} width={14} height={34} fill={INK} opacity={0.85} />
          <rect x={362} y={271} width={14} height={34} fill={INK} opacity={0.85} />
          {/* books left: teal, white, orange */}
          <g>
            <rect x={56} y={240} width={64} height={16} rx={4} fill="#2A9D8F" />
            <rect x={62} y={224} width={56} height={16} rx={4} fill={WHITE} />
            <rect x={68} y={208} width={48} height={16} rx={4} fill={ORANGE_D} />
            <rect x={76} y={214} width={28} height={5} rx={2.5} fill={WHITE} opacity={0.85} />
          </g>
          {/* grey laptop centre, back lid + logo dot */}
          <g>
            <rect x={162} y={176} width={116} height={80} rx={11} fill={SILVER_D} />
            <rect x={170} y={184} width={100} height={64} rx={8} fill={SILVER} />
            <circle cx={220} cy={216} r={9} fill={SILVER_D} />
            <circle cx={220} cy={216} r={4} fill={WHITE} opacity={0.8} />
            <path d="M146 270 L294 270 L280 256 L160 256z" fill={SILVER} />
            <rect x={198} y={260} width={44} height={5} rx={2.5} fill={SILVER_D} />
          </g>
          {/* mug right with steam */}
          <g>
            <path d="M348 196 q6 -10 0 -20 M362 196 q6 -10 0 -20" stroke={SKY} strokeWidth={5} fill="none" strokeLinecap="round" className="nc-hero-steam" />
            <rect x={336} y={216} width={36} height={40} rx={7} fill={WHITE} />
            <path d="M372 226 q22 6 0 22" fill="none" stroke={WHITE} strokeWidth={7} />
            <rect x={336} y={216} width={36} height={9} rx={4} fill={CREAM} />
          </g>
          {/* chat badge left, tick badge right */}
          <g className="nc-hero-bob">
            <rect x={24} y={104} width={74} height={56} rx={15} fill={INK} />
            <rect x={40} y={121} width={42} height={9} rx={4.5} fill={ORANGE} />
            <rect x={40} y={138} width={28} height={9} rx={4.5} fill={SKY} />
          </g>
          <TickBadge x={380} y={110} r={27} />
          <Sparkle x={336} y={42} s={0.8} />
          <Sparkle x={96} y={52} s={0.65} c={WHITE} />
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
          <circle cx={150} cy={138} r={118} fill={PALE} opacity={0.3} />
          <g>
            <rect x={258} y={24} width={158} height={146} rx={16} fill={PALE} opacity={0.5} />
            <path d="M337 24 v146 M258 97 h158" stroke={WHITE} strokeWidth={7} opacity={0.75} />
            <circle cx={376} cy={58} r={16} fill={ORANGE} opacity={0.95} />
            <path d="M276 150 q24 -26 48 -8 q22 -20 44 -4" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
          </g>
          <path d="M150 30 q62 0 64 66 l3 108 q0 20 -20 18 l-94 0 q-20 2 -20 -18 l3 -108 q2 -66 64 -66z" fill="#241A12" />
          <rect x={137} y={128} width={26} height={34} rx={11} fill="#B97A45" />
          <circle cx={110} cy={96} r={10} fill="#B97A45" />
          <circle cx={190} cy={96} r={10} fill="#B97A45" />
          <ellipse cx={150} cy={92} rx={41} ry={47} fill="#B97A45" />
          <path d="M107 88 q-3 -54 43 -56 q46 2 43 56 q-7 -30 -22 -38 q-21 -10 -42 0 q-15 8 -22 38z" fill="#241A12" />
          <path d="M105 70 q-12 62 -5 132 l22 0 q-10 -72 -5 -124z" fill="#241A12" />
          <path d="M195 70 q12 62 5 132 l-22 0 q10 -72 5 -124z" fill="#241A12" />
          <path d="M123 80 q9 -5 19 -2 M158 78 q10 -3 19 2" fill="none" stroke="#241A12" strokeWidth={3.6} strokeLinecap="round" />
          <circle cx={132} cy={95} r={3.8} fill={INK} />
          <circle cx={168} cy={95} r={3.8} fill={INK} />
          <circle cx={134} cy={93} r={1.2} fill={WHITE} />
          <circle cx={170} cy={93} r={1.2} fill={WHITE} />
          <path d="M151 97 q4 9 -2 13 q-3 2 -6 0" fill="none" stroke="#8A5A2B" strokeWidth={3} strokeLinecap="round" />
          <path d="M136 120 q14 11 28 0" fill="none" stroke="#7A3E1D" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={121} cy={113} rx={9} ry={5} fill="#E8836B" opacity={0.5} />
          <ellipse cx={179} cy={113} rx={9} ry={5} fill="#E8836B" opacity={0.5} />
          <path d="M72 256 q4 -58 44 -74 q34 17 68 0 q40 16 44 74z" fill={NAVY} />
          <path d="M119 178 q31 20 62 0 l-7 17 q-24 13 -48 0z" fill={WHITE} />
          <path d="M136 182 L150 224 L164 182 L156 180 L150 194 L144 180z" fill={ORANGE} />
          <path d="M84 208 q-22 20 -24 46 l30 5 q4 -27 14 -40z" fill={NAVY} />
          <path d="M212 204 q34 14 52 42" fill="none" stroke="#B97A45" strokeWidth={17} strokeLinecap="round" />
          <path d="M66 250 q20 7 40 3" fill="none" stroke="#B97A45" strokeWidth={16} strokeLinecap="round" />
          <ellipse cx={110} cy={253} rx={14} ry={8} fill="#C98A52" />
          <ellipse cx={268} cy={250} rx={14} ry={8} fill="#C98A52" />
          <rect x={34} y={256} width={372} height={15} rx={7} fill={INK} />
          <rect x={58} y={271} width={14} height={34} fill={INK} opacity={0.85} />
          <rect x={368} y={271} width={14} height={34} fill={INK} opacity={0.85} />
          <g>
            <rect x={46} y={240} width={58} height={16} rx={4} fill="#2A9D8F" />
            <rect x={52} y={224} width={50} height={16} rx={4} fill={WHITE} />
            <rect x={58} y={208} width={42} height={16} rx={4} fill={ORANGE_D} />
          </g>
          <g>
            <rect x={222} y={172} width={122} height={84} rx={11} fill={SILVER_D} />
            <rect x={230} y={180} width={106} height={68} rx={8} fill={WHITE} />
            <rect x={244} y={210} width={17} height={30} rx={4} fill={SKY} />
            <rect x={268} y={194} width={17} height={46} rx={4} fill={ORANGE} />
            <rect x={292} y={218} width={17} height={22} rx={4} fill={NAVY} opacity={0.7} />
            <rect x={312} y={202} width={15} height={38} rx={4} fill="#2A9D8F" />
            <path d="M206 270 L360 270 L346 256 L220 256z" fill={SILVER} />
          </g>
          <g>
            <path d="M372 256 l5 -30 h32 l5 30z" fill={ORANGE_D} />
            <path d="M393 226 q-24 -8 -28 -36 q24 4 28 36 M393 226 q2 -32 22 -44 q6 26 -22 44 M393 226 q-4 -28 -20 -38" fill="none" stroke="#3E9B6B" strokeWidth={9} strokeLinecap="round" />
          </g>
          <g className="nc-hero-bob">
            <rect x={22} y={40} width={64} height={58} rx={15} fill={INK} />
            <rect x={37} y={70} width={10} height={17} rx={3} fill={SKY} />
            <rect x={51} y={59} width={10} height={28} rx={3} fill={ORANGE} />
            <rect x={65} y={50} width={10} height={37} rx={3} fill={WHITE} />
          </g>
          <g className="nc-hero-bob" style={{ animationDelay: "0.7s" }}>
            <circle cx={402} cy={196} r={26} fill={WHITE} />
            <rect x={386} y={186} width={32} height={21} rx={4} fill="none" stroke={NAVY} strokeWidth={3.4} />
            <path d="M387 188 l15 11 l15 -11" fill="none" stroke={ORANGE_D} strokeWidth={3.4} strokeLinecap="round" />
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
          <path d="M104 306 L104 150 a116 116 0 0 1 232 0 L336 306z" fill={INK} opacity={0.55} />
          <path d="M128 306 L128 162 a92 92 0 0 1 184 0 L312 306z" fill={SKY} opacity={0.28} />
          <ellipse cx={220} cy={284} rx={122} ry={24} fill={ORANGE} opacity={0.92} />
          <path d="M220 30 q62 0 64 66 l3 108 q0 20 -20 18 l-94 0 q-20 2 -20 -18 l3 -108 q2 -66 64 -66z" fill="#241A12" />
          <rect x={207} y={128} width={26} height={34} rx={11} fill="#E3A869" />
          <circle cx={180} cy={96} r={10} fill="#E3A869" />
          <circle cx={260} cy={96} r={10} fill="#E3A869" />
          <ellipse cx={220} cy={92} rx={41} ry={47} fill="#E3A869" />
          <path d="M177 88 q-3 -54 43 -56 q46 2 43 56 q-7 -30 -22 -38 q-21 -10 -42 0 q-15 8 -22 38z" fill="#241A12" />
          <path d="M175 70 q-12 62 -5 132 l22 0 q-10 -72 -5 -124z" fill="#241A12" />
          <path d="M265 70 q12 62 5 132 l-22 0 q10 -72 5 -124z" fill="#241A12" />
          <path d="M193 80 q9 -5 19 -2 M228 78 q10 -3 19 2" fill="none" stroke="#241A12" strokeWidth={3.6} strokeLinecap="round" />
          <circle cx={202} cy={95} r={3.8} fill={INK} />
          <circle cx={238} cy={95} r={3.8} fill={INK} />
          <circle cx={204} cy={93} r={1.2} fill={WHITE} />
          <circle cx={240} cy={93} r={1.2} fill={WHITE} />
          <path d="M221 97 q4 9 -2 13 q-3 2 -6 0" fill="none" stroke="#8A5A2B" strokeWidth={3} strokeLinecap="round" />
          <path d="M206 120 q14 11 28 0" fill="none" stroke="#7A3E1D" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={191} cy={113} rx={9} ry={5} fill="#E8836B" opacity={0.5} />
          <ellipse cx={249} cy={113} rx={9} ry={5} fill="#E8836B" opacity={0.5} />
          <path d="M176 92 a46 46 0 0 1 88 0" fill="none" stroke={ORANGE} strokeWidth={12} strokeLinecap="round" />
          <rect x={164} y={84} width={22} height={44} rx={11} fill={ORANGE_D} />
          <rect x={254} y={84} width={22} height={44} rx={11} fill={ORANGE_D} />
          <path d="M142 256 q4 -58 44 -74 q34 17 68 0 q40 16 44 74z" fill={WHITE} />
          <path d="M189 178 q31 20 62 0 l-7 17 q-24 13 -48 0z" fill={ORANGE} />
          <path d="M148 262 q6 -72 44 -88 q28 16 56 0 q38 16 44 88z" fill={WHITE} />
          <path d="M192 170 q28 18 56 0 l-6 16 q-22 12 -44 0z" fill={ORANGE} />
          <path d="M150 208 q-26 20 -28 46 l32 6 q4 -28 16 -42z" fill={ORANGE} />
          <path d="M290 208 q26 20 28 46 l-32 6 q-4 -28 -16 -42z" fill={ORANGE} />
          <path d="M128 252 q22 8 44 4 M312 252 q-22 8 -44 4" fill="none" stroke="#D99A5B" strokeWidth={16} strokeLinecap="round" />
          <ellipse cx={174} cy={256} rx={14} ry={8} fill="#E3A869" />
          <ellipse cx={266} cy={256} rx={14} ry={8} fill="#E3A869" />
          <path d="M136 296 q84 -36 168 0 q-14 20 -46 14 l-76 0 q-32 6 -46 -14z" fill={NAVY} />
          <g>
            <rect x={164} y={190} width={112} height={72} rx={11} fill={SILVER_D} />
            <rect x={172} y={198} width={96} height={56} rx={8} fill={WHITE} />
            <text x={220} y={232} textAnchor="middle" fontSize={27} fontWeight={800} fill={NAVY}>{"</>"}</text>
            <rect x={190} y={240} width={60} height={8} rx={4} fill={ORANGE} />
            <path d="M150 274 L290 274 L278 262 L162 262z" fill={SILVER} />
          </g>
          <g className="nc-hero-bob">
            <rect x={28} y={122} width={76} height={52} rx={14} fill={WHITE} />
            <text x={66} y={157} textAnchor="middle" fontSize={23} fontWeight={800} fill={NAVY}>{"</>"}</text>
          </g>
          <g className="nc-hero-bob" style={{ animationDelay: "0.7s" }}>
            <rect x={336} y={118} width={70} height={56} rx={14} fill={ORANGE} />
            <circle cx={355} cy={135} r={6} fill={NAVY} />
            <path d="M345 162 l17 -17 l11 11 l8 -8 l16 14z" fill={NAVY} />
          </g>
          <g fill={ORANGE} className="nc-hero-bob" style={{ animationDelay: "1.1s" }}>
            <circle cx={368} cy={78} r={9} />
            <rect x={374} y={42} width={6} height={38} rx={3} />
            <path d="M374 42 q20 2 18 18 q-8 -10 -18 -8z" />
          </g>
          <Sparkle x={82} y={64} s={0.85} />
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
