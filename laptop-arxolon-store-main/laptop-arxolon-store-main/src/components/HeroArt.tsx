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


/** Detailed hero girl — sample composition, original artwork.
    Long straight hair, oval face, sweater body, arms to desk laptop. */
function Girl({ top, sleeve, glasses=false, headphones=false, blazer=false, tucked=false, laptop }: {
  top:string; sleeve:string; glasses?:boolean; headphones?:boolean; blazer?:boolean; tucked?:boolean; laptop?:React.ReactNode;
}) {
  const skin="#F0BE96", skinD="#D99A6C", hair="#33200F", hairL="#4A2E18";
  return (<g>
    {/* hair behind body */}
    <path d="M142 258 L148 104 Q150 24 220 20 Q290 24 292 104 L298 258 Q268 270 258 244 L182 244 Q172 270 142 258Z" fill={hair}/>
    <path d="M160 60 Q156 150 162 240 M280 60 Q284 150 278 240" stroke={hairL} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7}/>
    {/* neck + ears + face */}
    <path d="M206 132 h28 v34 q-14 10 -28 0Z" fill={skinD}/>
    {/* face; tucked = hair behind small neat ears, no hair over ears */}
    <ellipse cx={220} cy={94} rx={43} ry={54} fill={skin}/>
    {tucked && (<g fill={skin}>
      <ellipse cx={176} cy={102} rx={7} ry={11}/><ellipse cx={264} cy={102} rx={7} ry={11}/>
      <path d="M174 97 q5 5 0 10 M266 97 q-5 5 0 10" fill="none" stroke={skinD} strokeWidth={2.4} strokeLinecap="round"/>
    </g>)}
    {/* centre-part hair framing face */}
    <path d="M220 38 Q176 40 172 96 Q186 58 220 52 Q254 58 268 96 Q264 40 220 38Z" fill={hair}/>
    {tucked ? (<g fill={hair}>
      <path d="M174 82 Q166 150 172 232 L192 232 Q182 150 186 90 Q178 88 174 82Z"/>
      <path d="M266 82 Q274 150 268 232 L248 232 Q258 150 254 90 Q262 88 266 82Z"/>
    </g>) : (<g fill={hair}>
      <path d="M172 84 Q168 160 176 232 L196 232 Q186 150 188 92Z"/>
      <path d="M268 84 Q272 160 264 232 L244 232 Q254 150 252 92Z"/>
    </g>)}
    {tucked && (<g fill={skin}>
      <ellipse cx={175} cy={102} rx={7} ry={11}/><ellipse cx={265} cy={102} rx={7} ry={11}/>
      <path d="M173 97 q5 5 0 10 M267 97 q-5 5 0 10" fill="none" stroke={skinD} strokeWidth={2.4} strokeLinecap="round"/>
    </g>)}
    {/* brows / eyes / nose / lips / blush */}
    <path d="M188 86 Q199 80 211 85 M229 85 Q241 80 252 86" fill="none" stroke={hair} strokeWidth={3.6} strokeLinecap="round"/>
    <ellipse cx={200} cy={100} rx={8} ry={5.5} fill={WHITE}/><ellipse cx={240} cy={100} rx={8} ry={5.5} fill={WHITE}/>
    <circle cx={200} cy={100} r={3.6} fill="#241407"/><circle cx={240} cy={100} r={3.6} fill="#241407"/>
    <circle cx={201.4} cy={98.6} r={1.2} fill={WHITE}/><circle cx={241.4} cy={98.6} r={1.2} fill={WHITE}/>
    <path d="M192 97 Q200 92 208 97 M232 97 Q240 92 248 97" fill="none" stroke="#241407" strokeWidth={2.6} strokeLinecap="round"/>
    <path d="M221 104 Q225 114 219 119 Q216 121 213 119" fill="none" stroke={skinD} strokeWidth={3} strokeLinecap="round"/>
    <path d="M206 131 Q220 141 234 131 Q227 138 220 138 Q213 138 206 131Z" fill="#B85C48"/>
    <ellipse cx={188} cy={121} rx={10} ry={5.5} fill="#EE9B7A" opacity={0.55}/>
    <ellipse cx={252} cy={121} rx={10} ry={5.5} fill="#EE9B7A" opacity={0.55}/>
    {glasses && (<g fill="none" stroke="#1D2733" strokeWidth={3.4}>
      <circle cx={200} cy={100} r={17}/><circle cx={240} cy={100} r={17}/>
      <path d="M217 97 Q220 94 223 97 M183 96 L172 90 M257 96 L268 90" strokeLinecap="round"/></g>)}
    {headphones && (<g>
      <path d="M174 96 Q178 34 220 32 Q262 34 266 96" fill="none" stroke={ORANGE_D} strokeWidth={11} strokeLinecap="round"/>
      <rect x={162} y={86} width={24} height={46} rx={12} fill={ORANGE}/>
      <rect x={254} y={86} width={24} height={46} rx={12} fill={ORANGE}/>
      <rect x={169} y={96} width={10} height={26} rx={5} fill={ORANGE_D}/>
      <rect x={261} y={96} width={10} height={26} rx={5} fill={ORANGE_D}/></g>)}
    {/* body / sweater */}
    <path d="M118 262 Q124 196 172 176 Q196 190 220 190 Q244 190 268 176 Q316 196 322 262Z" fill={top}/>
    {blazer ? (<g>
      <path d="M188 180 L220 238 L252 180 L238 174 L220 202 L202 174Z" fill={WHITE}/>
      <path d="M206 184 L220 224 L234 184 L226 182 L220 196 L214 182Z" fill={ORANGE}/>
      <path d="M172 176 L202 174 L220 238 L196 262 L150 262 Q142 210 172 176Z" fill={top} opacity={0.92}/>
      <path d="M268 176 L238 174 L220 238 L244 262 L290 262 Q298 210 268 176Z" fill={top} opacity={0.92}/>
    </g>) : (<g>
      <path d="M190 174 Q220 196 250 174 L244 192 Q220 206 196 192Z" fill={WHITE}/>
      <path d="M198 186 Q220 198 242 186" fill="none" stroke={sleeve} strokeWidth={4} strokeLinecap="round"/>
    </g>)}
    {/* arms down to desk, hands beside laptop */}
    <path d="M132 206 Q104 232 102 258 L146 258 Q148 230 162 212Z" fill={sleeve}/>
    <path d="M308 206 Q336 232 338 258 L294 258 Q292 230 278 212Z" fill={sleeve}/>
    <ellipse cx={150} cy={256} rx={17} ry={8} fill={skin}/>
    <ellipse cx={290} cy={256} rx={17} ry={8} fill={skin}/>
    {/* laptop centre */}
    <g>
      <rect x={158} y={176} width={124} height={82} rx={10} fill="#AEBBCB"/>
      <rect x={165} y={183} width={110} height={68} rx={7} fill="#D9E1EC"/>
      {laptop ?? (<g><circle cx={220} cy={217} r={10} fill="#AEBBCB"/><circle cx={220} cy={217} r={4.5} fill={WHITE}/></g>)}
      <path d="M142 272 L298 272 L284 258 L156 258Z" fill="#C4CFDD"/>
      <rect x={198} y={262} width={44} height={5} rx={2.5} fill="#AEBBCB"/>
    </g>
  </g>);
}
function DeskRow(){return(<g><rect x={30} y={258} width={380} height={14} rx={7} fill={INK}/><rect x={56} y={272} width={14} height={32} fill={INK} opacity={0.85}/><rect x={370} y={272} width={14} height={32} fill={INK} opacity={0.85}/></g>);}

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
          <circle cx={220} cy={142} r={124} fill={PALE} opacity={0.34} />
          <circle cx={220} cy={142} r={98} fill={WHITE} opacity={0.14} />
          <Girl top={ORANGE} sleeve={ORANGE_D} glasses tucked />
          <DeskRow />
          <g><rect x={48} y={242} width={66} height={16} rx={4} fill="#2A9D8F"/><rect x={54} y={226} width={58} height={16} rx={4} fill={WHITE}/><rect x={60} y={210} width={50} height={16} rx={4} fill={ORANGE_D}/><rect x={68} y={216} width={28} height={5} rx={2.5} fill={WHITE} opacity={0.9}/></g>
          <g><path d="M344 198 q6 -10 0 -20 M358 198 q6 -10 0 -20" stroke={SKY} strokeWidth={5} fill="none" strokeLinecap="round" className="nc-hero-steam"/><rect x={332} y={218} width={38} height={40} rx={7} fill={WHITE}/><path d="M370 228 q22 6 0 22" fill="none" stroke={WHITE} strokeWidth={7}/><rect x={332} y={218} width={38} height={9} rx={4} fill={CREAM}/></g>
          <g className="nc-hero-bob"><rect x={20} y={102} width={76} height={56} rx={15} fill={INK}/><rect x={36} y={119} width={44} height={9} rx={4.5} fill={ORANGE}/><rect x={36} y={136} width={30} height={9} rx={4.5} fill={SKY}/></g>
          <TickBadge x={384} y={108} r={27} />
          <Sparkle x={340} y={40} s={0.8} /><Sparkle x={92} y={48} s={0.65} c={WHITE} />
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
          <circle cx={220} cy={142} r={124} fill={PALE} opacity={0.3} />
          <g><rect x={292} y={22} width={132} height={128} rx={16} fill={PALE} opacity={0.45}/><path d="M358 22 v128 M292 86 h132" stroke={WHITE} strokeWidth={7} opacity={0.7}/><circle cx={392} cy={52} r={15} fill={ORANGE}/><path d="M306 132 q22 -24 44 -8 q20 -18 40 -4" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" opacity={0.8}/></g>
          <Girl top={NAVY} sleeve={NAVY} blazer laptop={<g><rect x={182} y={214} width={16} height={28} rx={4} fill={SKY}/><rect x={204} y={198} width={16} height={44} rx={4} fill={ORANGE}/><rect x={226} y={222} width={16} height={20} rx={4} fill={NAVY} opacity={0.7}/><rect x={248} y={206} width={15} height={36} rx={4} fill="#2A9D8F"/></g>} />
          <DeskRow />
          <g><rect x={48} y={242} width={60} height={16} rx={4} fill="#2A9D8F"/><rect x={54} y={226} width={52} height={16} rx={4} fill={WHITE}/><rect x={60} y={210} width={44} height={16} rx={4} fill={ORANGE_D}/></g>
          <g><path d="M356 258 l5 -30 h34 l5 30z" fill={ORANGE_D}/><path d="M378 228 q-24 -8 -28 -36 q24 4 28 36 M378 228 q2 -32 22 -44 q6 26 -22 44" fill="none" stroke="#3E9B6B" strokeWidth={9} strokeLinecap="round"/></g>
          <g className="nc-hero-bob"><rect x={20} y={42} width={66} height={58} rx={15} fill={INK}/><rect x={35} y={72} width={10} height={17} rx={3} fill={SKY}/><rect x={49} y={61} width={10} height={28} rx={3} fill={ORANGE}/><rect x={63} y={52} width={10} height={37} rx={3} fill={WHITE}/></g>
          <g className="nc-hero-bob" style={{animationDelay:"0.7s"}}><circle cx={398} cy={182} r={25} fill={WHITE}/><rect x={383} y={173} width={30} height={19} rx={4} fill="none" stroke={NAVY} strokeWidth={3.4}/><path d="M384 175 l14 10 l14 -10" fill="none" stroke={ORANGE_D} strokeWidth={3.4} strokeLinecap="round"/></g>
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
          <path d="M96 306 L96 152 a124 124 0 0 1 248 0 L344 306z" fill={INK} opacity={0.5} />
          <path d="M122 306 L122 164 a98 98 0 0 1 196 0 L318 306z" fill={SKY} opacity={0.26} />
          <ellipse cx={220} cy={288} rx={128} ry={22} fill={ORANGE} opacity={0.92} />
          <Girl top={WHITE} sleeve={ORANGE} headphones laptop={<g><text x={220} y={226} textAnchor="middle" fontSize={28} fontWeight={800} fill={NAVY}>{"</>"}</text><rect x={192} y={236} width={56} height={8} rx={4} fill={ORANGE}/></g>} />
          <path d="M132 300 q88 -34 176 0 q-16 18 -48 12 l-80 0 q-32 6 -48 -12z" fill={NAVY} />
          <g className="nc-hero-bob"><rect x={24} y={122} width={78} height={52} rx={14} fill={WHITE}/><text x={63} y={157} textAnchor="middle" fontSize={23} fontWeight={800} fill={NAVY}>{"</>"}</text></g>
          <g className="nc-hero-bob" style={{animationDelay:"0.7s"}}><rect x={338} y={118} width={72} height={56} rx={14} fill={ORANGE}/><circle cx={357} cy={135} r={6} fill={NAVY}/><path d="M347 162 l17 -17 l11 11 l8 -8 l16 14z" fill={NAVY}/></g>
          <g fill={ORANGE} className="nc-hero-bob" style={{animationDelay:"1.1s"}}><circle cx={372} cy={80} r={9}/><rect x={378} y={44} width={6} height={38} rx={3}/><path d="M378 44 q20 2 18 18 q-8 -10 -18 -8z"/></g>
          <Sparkle x={78} y={62} s={0.85} />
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
