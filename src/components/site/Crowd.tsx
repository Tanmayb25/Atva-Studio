"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * A dark crowd that lights up from the middle as `lit` goes from 0 to 1. People near the cursor
 * light up too. It only draws while something is changing.
 */

const ROWS = 9;
const POINTER_REACH = 130;
/** Unlit, lit, and the few lit in brand orange. */
const COLORS = ["#3b3c3d", "#f0e6d4", "#e24826"];

type Person = { x: number; y: number; row: number; at: number; orange: boolean; glow: number };

/** Fixed pseudo-random numbers, so the crowd looks the same on every visit. */
const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

function rowSize(row: number, width: number) {
  const depth = (row + 1) / ROWS;
  return Math.min(Math.max(width * 0.03, 22), 38) * (0.24 + 0.76 * depth * depth);
}

/** One figure, lit from above and fading to black towards the ground. */
function drawFigure(color: string, size: number, depth: number, scale: number) {
  const sprite = document.createElement("canvas");
  sprite.width = Math.ceil(size * 2.4 * scale);
  sprite.height = Math.ceil(size * 5 * scale);
  const ctx = sprite.getContext("2d")!;
  ctx.scale(scale, scale);
  const middle = size * 1.2;
  const shaded = (x: number, y: number, radius: number) => {
    const shade = ctx.createRadialGradient(x, y - radius * 0.55, 0, x, y, radius * 1.15);
    shade.addColorStop(0, color);
    shade.addColorStop(0.45, `color-mix(in srgb, ${color} 55%, #000100)`);
    shade.addColorStop(1, `color-mix(in srgb, ${color} 12%, #000100)`);
    return shade;
  };
  ctx.fillStyle = shaded(middle, size * 2.3, size * 1.15);
  ctx.beginPath();
  ctx.moveTo(middle - size, size * 5);
  ctx.arc(middle, size * 2.35, size, Math.PI, 0);
  ctx.lineTo(middle + size, size * 5);
  ctx.fill();
  ctx.fillStyle = shaded(middle, size * 0.75, size * 0.62);
  ctx.beginPath();
  ctx.arc(middle, size * 0.75, size * 0.6, 0, Math.PI * 2);
  ctx.fill();
  // The far rows sit deeper in the dark
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = `rgba(0,1,0,${0.6 * (1 - depth)})`;
  ctx.fillRect(0, 0, size * 2.4, size * 5);
  return sprite;
}

function buildCrowd(width: number, height: number) {
  const people: Person[] = [];
  // Back row first, so nearer people are drawn over it
  for (let row = 0; row < ROWS; row++) {
    const depth = (row + 1) / ROWS;
    const size = rowSize(row, width);
    const gap = size * 2.5;
    const count = Math.ceil(width / gap) + 2;
    for (let i = 0; i < count; i++) {
      const seed = row * 211 + i;
      const x = (i - 0.5 + (row % 2) * 0.5 + (noise(seed) - 0.5) * 0.45) * gap;
      const y = height * (0.12 + 0.8 * Math.pow(depth, 1.5)) + (noise(seed + 0.5) - 0.5) * size * 0.8;
      const fromMiddle = Math.abs(x / width - 0.5) * 2;
      people.push({
        x,
        y,
        row,
        at: 0.04 + 0.92 * (0.45 * fromMiddle + 0.55 * noise(seed + 0.25)),
        orange: noise(seed + 0.75) < 0.07,
        glow: 0,
      });
    }
  }
  return people;
}

export default function Crowd({ lit, className }: { lit: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const litRef = useRef(lit);
  const wakeRef = useRef<() => void>(() => {});
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    litRef.current = lit;
    wakeRef.current();
  }, [lit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let people: Person[] = [];
    let sprites: HTMLCanvasElement[][] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    const pointer = { x: -1e4, y: -1e4 };

    const draw = () => {
      raf = 0;
      let moving = false;
      ctx.clearRect(0, 0, width, height);
      for (const p of people) {
        const near = Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / POINTER_REACH);
        const target = Math.max(litRef.current >= p.at ? 1 : 0, near * 0.9);
        const step = target - p.glow;
        if (Math.abs(step) > 0.004 && !reduceMotion) {
          p.glow += step * 0.07;
          moving = true;
        } else {
          p.glow = target;
        }

        const size = rowSize(p.row, width);
        const x = p.x - size * 1.2;
        const y = p.y - size * (0.75 + p.glow * 0.18);
        const [dark, warm, orange] = sprites[p.row];
        ctx.drawImage(dark, x, y, size * 2.4, size * 5);
        if (p.glow > 0.01) {
          ctx.globalAlpha = p.glow;
          ctx.drawImage(p.orange ? orange : warm, x, y, size * 2.4, size * 5);
          ctx.globalAlpha = 1;
        }
      }
      if (moving) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    wakeRef.current = wake;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      people = buildCrowd(width, height);
      sprites = Array.from({ length: ROWS }, (_, row) =>
        COLORS.map((color) => drawFigure(color, rowSize(row, width), (row + 1) / ROWS, scale)),
      );
      // Resizing clears the canvas, so draw now rather than on the next frame
      cancelAnimationFrame(raf);
      draw();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      if (box.bottom < 0) return;
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      wake();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
