"use client";

import { useEffect, useRef, type RefObject } from "react";

import { PILLARS } from "@/data/pillars";

/**
 * Draws the four service pictures as one lenticular print.
 *
 * Every picture is a sheet of 16 angles of the same 3D scene (4 x 4, left to right). A panel is
 * cut into upright slats and each slat shows a slightly different angle, so the objects turn as
 * the pointer crosses the page. When a panel lights up its slats agree on one angle, starting
 * at the pointer, and the picture comes into focus.
 *
 * It fills the "frames" it is given, reading their size on every draw, so the layout stays in CSS.
 */

const GRID = 4;
const VIEWS = GRID * GRID;
const TILE = { width: 560, height: 840 };
/** Phones show the pictures small, and run out of graphics memory at full size. */
const PHONE_TILE = { width: 336, height: 504 };
const INTRO_DELAY = 650;

const VERTEX = `#version 300 es
uniform vec4 uRect; uniform vec2 uCanvas; out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vUv = p;
  vec2 c = (uRect.xy + p * uRect.zw) / uCanvas * 2. - 1.;
  gl_Position = vec4(c.x, -c.y, 0, 1);
}`;

const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray uViews;
uniform vec4 uRect;
uniform vec2 uFade;      // horizontal fade: start, end (in frame widths; start > end fades right)
uniform float uSlats, uClear, uPointer, uAngle, uSpread, uLight, uIntro, uFocus;
in vec2 vUv; out vec4 color;

vec3 view(vec2 uv, float angle){
  float v = clamp(angle, 0., 1.) * ${VIEWS - 1}.;
  float a = floor(v);
  // Hold each angle, then blend quickly: less ghosting than an even crossfade
  float k = smoothstep(.2, .8, v - a);
  return mix(texture(uViews, vec3(uv, a)).rgb, texture(uViews, vec3(uv, min(a + 1., ${VIEWS - 1}.))).rgb, k);
}

void main(){
  float s = vUv.x * uSlats, id = floor(s), f = fract(s) - .5;
  float centre = (id + .5) / uSlats;

  // Focus spreads out from the pointer, slat by slat
  float c = smoothstep(0., 1., uClear * 1.9 - abs(centre - uPointer) * .9);
  float rib = 1. - c;

  // A slat magnifies its own strip of the picture and leans to its own angle
  vec2 p = vec2(centre + f / uSlats * mix(1., 1. + 1.1 * uSpread, rib), vUv.y);
  float angle = uAngle + rib * uSpread * ((centre - .5) * .55 + f * .30);

  // Cover the frame without stretching
  float frame = uRect.z / uRect.w, pic = ${TILE.width}. / ${TILE.height}.;
  vec2 size = frame > pic ? vec2(1., pic / frame) : vec2(frame / pic, 1.);
  vec2 uv = vec2(.5 + (p.x - .5) * size.x, uFocus * (1. - size.y) + p.y * size.y);
  vec3 col = view(uv, angle);

  // Shape of the ridge: dark valleys and a thin lit edge that follows the angle
  float edge = abs(f) * 2.;
  col *= 1. - rib * .72 * pow(edge, 3.5);
  float glint = exp(-pow((f - (uAngle - .5) * .7) * 13., 2.));
  col += rib * glint * (col * .55 + vec3(.012, .011, .010));

  // Opening: slats turn over one after another
  float turn = clamp(uIntro * 1.8 - centre * .8, 0., 1.);
  turn = 1. - pow(1. - turn, 3.);
  col *= smoothstep(turn * .5 + .001, turn * .5 - .06 * (1. - turn), abs(f)) * turn;

  float fade = uFade.x == uFade.y ? 1. : smoothstep(uFade.x, uFade.y, vUv.x);
  color = vec4(col * uLight * fade, 1.);
}`;

/** Resolves to one texture layer per angle. */
async function loadViews(gl: WebGL2RenderingContext, src: string, tile: typeof TILE, signal: AbortSignal) {
  const response = await fetch(src, { signal });
  if (!response.ok) throw new Error(`${src}: ${response.status}`);
  const blob = await response.blob();
  const tiles = await Promise.all(
    Array.from({ length: VIEWS }, (_, i) =>
      createImageBitmap(
        blob,
        (i % GRID) * tile.width,
        Math.floor(i / GRID) * tile.height,
        tile.width,
        tile.height,
      ),
    ),
  );
  if (signal.aborted) return null;

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, tile.width, tile.height, VIEWS);
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, name, value);
  }
  tiles.forEach((image, layer) => {
    gl.texSubImage3D(
      gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, tile.width, tile.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, image,
    );
    image.close();
  });
  return texture;
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Shader failed to link");
  }
  return program;
}

type Props = {
  /** One element per pillar; each picture fills its element. */
  frames: RefObject<(HTMLElement | null)[]>;
  hovered: number | null;
  /** The unfolded panel on phones, which stands in for the hovered one. */
  active: number;
  /** Index of the open pillar, or -1. */
  open: number;
  /** Called when the effect cannot run, so the page can show plain pictures. */
  onUnavailable: () => void;
};

export default function LenticularStage({ frames, hovered, active, open, onUnavailable }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ hovered, active, open });

  useEffect(() => {
    state.current = { hovered, active, open };
  }, [hovered, active, open]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
    if (!gl) {
      onUnavailable();
      return;
    }

    const abort = new AbortController();
    const pointer = { x: 0.5, seen: false };
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      // A finger is scrolling or tapping, not pointing. Following it made the pictures jump.
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX / window.innerWidth;
      pointer.seen = true;
    };
    const onLost = () => {
      cancelAnimationFrame(raf);
      onUnavailable();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("webglcontextlost", onLost);

    const start = async () => {
      const program = createProgram(gl);
      const phone = window.innerWidth < 768;
      const tile = phone ? PHONE_TILE : TILE;
      const sheet = phone ? "angles-phone" : "angles";
      const textures = await Promise.all(
        PILLARS.map((pillar) => loadViews(gl, `/services/${pillar.slug}-${sheet}.webp`, tile, abort.signal)),
      );
      if (abort.signal.aborted) return;

      const at = Object.fromEntries(
        ["uRect", "uCanvas", "uFade", "uSlats", "uClear", "uPointer", "uAngle", "uSpread", "uLight", "uIntro", "uFocus"].map(
          (name) => [name, gl.getUniformLocation(program, name)],
        ),
      );
      gl.useProgram(program);
      gl.enable(gl.SCISSOR_TEST);

      const panels = PILLARS.map(() => ({ clear: 0, light: 0.8, pointer: 0.5, angle: 0.5 }));
      const born = performance.now();
      let last = born;

      const draw = (now: number) => {
        raf = requestAnimationFrame(draw);
        const step = Math.min((now - last) / 1000, 0.05);
        last = now;
        const ease = (rate: number) => 1 - Math.exp(-rate * step);

        const box = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.round(box.width * ratio);
        const height = Math.round(box.height * ratio);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        gl.viewport(0, 0, width, height);
        gl.scissor(0, 0, width, height);
        gl.clearColor(0, 1 / 255, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(at.uCanvas, box.width, box.height);

        const { open: opened } = state.current;
        const phone = box.width < 768;
        const hot = phone ? state.current.active : state.current.hovered;

        panels.forEach((panel, index) => {
          const frame = frames.current?.[index]?.getBoundingClientRect();
          if (!frame) return;
          const isOpen = opened === index;
          const lit = isOpen || (opened === -1 && hot === index);
          const dim = opened === -1 && hot !== null && !lit;

          // The object follows the pointer; until there is one (or on touch) it sways by itself
          const local = pointer.seen
            ? (pointer.x * box.width - (frame.left - box.left)) / Math.max(frame.width, 1)
            : 0.5;
          const sway = 0.5 + 0.34 * Math.sin((now - born) / 2600 + index * 1.3);
          const target = !pointer.seen
            ? sway
            : lit
              ? Math.min(Math.max(local, 0), 1)
              : 0.5 + (pointer.x - (index + 0.5) / PILLARS.length) * 0.6;
          panel.angle += (Math.min(Math.max(target, 0), 1) - panel.angle) * ease(5);
          panel.pointer += (Math.min(Math.max(local, 0), 1) - panel.pointer) * ease(8);
          panel.clear += ((lit ? 1 : phone ? 0.25 : 0) - panel.clear) * ease(lit ? 3.2 : 5);
          const light = isOpen ? (phone ? 0.3 : 0.62) : lit ? 1.12 : dim ? (phone ? 0.55 : 0.42) : 0.86;
          panel.light += (light - panel.light) * ease(5);

          if (frame.width < 2 || !textures[index]) return;
          const x = frame.left - box.left;
          const y = frame.top - box.top;
          gl.scissor(
            Math.round(x * ratio),
            Math.round((box.height - y - frame.height) * ratio),
            Math.max(Math.round(frame.width * ratio), 0),
            Math.max(Math.round(frame.height * ratio), 0),
          );
          gl.bindTexture(gl.TEXTURE_2D_ARRAY, textures[index]);
          gl.uniform4f(at.uRect, x, y, frame.width, frame.height);
          if (isOpen && !phone) gl.uniform2f(at.uFade, 1, 0.55);
          else if (!isOpen && phone) gl.uniform2f(at.uFade, 0, 0.45);
          else gl.uniform2f(at.uFade, 0, 0);
          gl.uniform1f(at.uSlats, phone && !isOpen ? 12 : 14);
          gl.uniform1f(at.uClear, panel.clear);
          gl.uniform1f(at.uPointer, panel.pointer);
          gl.uniform1f(at.uAngle, panel.angle);
          gl.uniform1f(at.uSpread, PILLARS[index].spread);
          gl.uniform1f(at.uLight, panel.light);
          gl.uniform1f(at.uFocus, 0.34);
          gl.uniform1f(
            at.uIntro,
            Math.min(Math.max((now - born - INTRO_DELAY - index * 130) / 1300, 0), 1),
          );
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        });
      };
      raf = requestAnimationFrame(draw);
    };

    start().catch((error) => {
      if (abort.signal.aborted) return;
      console.warn("Service pictures fall back to stills:", error);
      onUnavailable();
    });

    return () => {
      abort.abort();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [frames, onUnavailable]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
