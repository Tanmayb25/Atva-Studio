"use client";

import { useEffect, useState } from "react";

const COLORS = ["#e24826", "#c7f003", "#dfd3be", "#FF5733", "#ffffff"];
const SHAPES = ["rect", "circle", "triangle"] as const;

type Shape = (typeof SHAPES)[number];

type Piece = {
  id: number;
  left: number; // vw
  delay: number; // s
  duration: number; // s
  drift: number; // px
  spin: number; // deg
  size: number; // px
  color: string;
  shape: Shape;
};

function makePieces(count: number): Piece[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: Math.random() * 1.4,
    duration: 2.8 + Math.random() * 1.8,
    drift: Math.random() * 160 - 80,
    spin: 360 * (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 2),
    size: 6 + Math.random() * 8,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
  }));
}

type ConfettiBurstProps = {
  /** Bump this number (e.g. a counter) to fire a new burst. */
  trigger: number;
  /** How long pieces keep falling before being cleared, in ms. */
  durationMs?: number;
};

/**
 * Full-viewport confetti burst. Renders nothing until `trigger` changes from
 * its initial value, then rains brand-colored pieces for `durationMs` before
 * clearing itself out.
 */
export default function ConfettiBurst({ trigger, durationMs = 5000 }: ConfettiBurstProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);
  // Regenerate pieces during render when `trigger` changes (React's
  // recommended way to adjust state in response to a prop change), rather
  // than as a side effect — keeps the effect below purely a cleanup timer.
  const [seenTrigger, setSeenTrigger] = useState(trigger);
  if (trigger !== seenTrigger) {
    setSeenTrigger(trigger);
    if (trigger !== 0) setPieces(makePieces(110));
  }

  useEffect(() => {
    if (pieces.length === 0) return;
    const t = setTimeout(() => setPieces([]), durationMs);
    return () => clearTimeout(t);
  }, [pieces, durationMs]);

  if (pieces.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[200] overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={
            {
              left: `${p.left}vw`,
              width: p.size,
              height: p.shape === "triangle" ? 0 : p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              backgroundColor: p.shape === "triangle" ? "transparent" : p.color,
              borderRadius: p.shape === "circle" ? "50%" : p.shape === "rect" ? "2px" : 0,
              borderLeft: p.shape === "triangle" ? `${p.size / 2}px solid transparent` : undefined,
              borderRight: p.shape === "triangle" ? `${p.size / 2}px solid transparent` : undefined,
              borderBottom: p.shape === "triangle" ? `${p.size}px solid ${p.color}` : undefined,
              "--drift": `${p.drift}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
