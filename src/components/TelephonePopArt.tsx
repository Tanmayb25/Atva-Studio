/**
 * Generates a thick, hand-drawn-looking coiled-cord path between two points
 * as an alternating zig-zag of quadratic beziers, so the phone illustration
 * below never needs hand-tuned SVG path coordinates.
 */
function coilPath(x1: number, y1: number, x2: number, y2: number, bumps = 5, amplitude = 9) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const px = -(dy / len);
  const py = dx / len;
  const segments = bumps * 2;
  let d = `M ${x1} ${y1}`;
  for (let i = 1; i <= segments; i++) {
    const t = i / segments;
    const bx = x1 + dx * t;
    const by = y1 + dy * t;
    const side = i % 2 === 0 ? 1 : -1;
    d += ` Q ${bx + px * amplitude * side} ${by + py * amplitude * side} ${bx} ${by}`;
  }
  return d;
}

const CORD_PATH = coilPath(221, 143, 200, 173, 5, 9);
const KEYPAD_FILLS = ["#e24826", "#c73a1c"];

/** Flat, bold corded-telephone silhouette — the centerpiece of the pop-art panel. */
function PhoneIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      role="img"
      aria-label="Illustration of a retro corded telephone"
    >
      {/* coiled cord, drawn first so the handset sits on top of it */}
      <path d={CORD_PATH} fill="none" stroke="#18242e" strokeWidth={7} strokeLinecap="round" />

      {/* base unit */}
      <rect x={40} y={170} width={220} height={100} rx={18} fill="#dfd3be" stroke="#18242e" strokeWidth={6} />

      {/* mini LED readout on the base */}
      <rect x={64} y={190} width={172} height={24} rx={5} fill="#18242e" />
      <rect x={74} y={198} width={14} height={8} rx={1} fill="#c7f003" />
      <rect x={94} y={198} width={14} height={8} rx={1} fill="#c7f003" />
      <rect x={114} y={198} width={14} height={8} rx={1} fill="#c7f003" opacity={0.45} />

      {/* keypad */}
      {Array.from({ length: 9 }).map((_, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <rect
            key={i}
            x={72 + col * 44}
            y={226 + row * 15}
            width={30}
            height={11}
            rx={4}
            fill={KEYPAD_FILLS[i % 2]}
            stroke="#18242e"
            strokeWidth={2}
          />
        );
      })}

      {/* handset, tilted as if just lifted off the hook */}
      <g transform="rotate(25 150 110)">
        <rect x={70} y={90} width={64} height={40} rx={20} fill="#dfd3be" stroke="#18242e" strokeWidth={6} />
        <rect x={128} y={102} width={76} height={16} rx={8} fill="#dfd3be" stroke="#18242e" strokeWidth={6} />
        <rect x={196} y={90} width={64} height={40} rx={20} fill="#dfd3be" stroke="#18242e" strokeWidth={6} />
        <circle cx={102} cy={110} r={9} fill="#e24826" stroke="#18242e" strokeWidth={3} />
        <circle cx={228} cy={110} r={9} fill="#e24826" stroke="#18242e" strokeWidth={3} />
      </g>
    </svg>
  );
}

/** Comic-style burst — two overlapping rounded squares, colored via `currentColor`. */
function Starburst({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden>
      <span className="absolute inset-0 rounded-[6px] bg-current" style={{ transform: "rotate(0deg)" }} />
      <span className="absolute inset-0 rounded-[6px] bg-current" style={{ transform: "rotate(45deg)" }} />
    </span>
  );
}

/**
 * Right-hand art panel for the Contact card — a 90s-pop composition (bold
 * halftone dots, comic starbursts, a speech bubble) built entirely from CSS
 * and SVG in brand colors, centered on a flat retro telephone illustration.
 */
export default function TelephonePopArt() {
  return (
    <div className="relative flex h-full min-h-[280px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#e2582f] via-[#e24826] to-[#c73a1c] p-10 sm:min-h-[360px] lg:min-h-full">
      {/* halftone texture */}
      <div className="bg-halftone absolute inset-0 opacity-35" aria-hidden />
      {/* vignette so the art settles into the card's corners */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18242e]/35 via-transparent to-[#18242e]/10"
        aria-hidden
      />

      {/* starbursts */}
      <Starburst className="absolute top-8 left-6 h-14 w-14 text-[#dfd3be]/90 md:top-10 md:left-10 md:h-20 md:w-20" />
      <Starburst className="absolute right-8 bottom-12 h-10 w-10 text-[#c7f003] md:right-12 md:bottom-16 md:h-14 md:w-14" />
      <Starburst className="absolute top-10 right-10 h-6 w-6 text-white/80 md:top-14 md:right-16 md:h-8 md:w-8" />

      {/* speech bubble */}
      <div className="absolute bottom-8 left-6 -rotate-6 rounded-2xl rounded-bl-sm border-[3px] border-[#18242e] bg-[#dfd3be] px-4 py-2 text-xs font-bold tracking-wide text-[#18242e] uppercase shadow-lg md:bottom-10 md:left-10 md:text-sm">
        Ring Ring!
      </div>

      {/* phone illustration */}
      <PhoneIllustration className="relative z-10 h-[200px] w-[200px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] sm:h-[240px] sm:w-[240px] md:h-[280px] md:w-[280px] lg:h-[320px] lg:w-[320px]" />
    </div>
  );
}
