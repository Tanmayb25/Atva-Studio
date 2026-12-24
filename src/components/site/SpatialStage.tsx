"use client";

import { useEffect, useRef, type RefObject } from "react";

import { PILLARS } from "@/data/pillars";

/**
 * Gives the four service pictures real depth.
 *
 * Each picture is one still plus a small depth map of the same 3D scene (white is near). The
 * shader slides near parts further than far ones, by any amount, so the motion has no steps in it.
 * At rest a picture sits behind ribbed glass; when its panel lights up the glass clears from the
 * pointer outwards and the near parts come forward.
 *
 * It fills the "frames" it is given, reading their size on every draw, so the layout stays in CSS.
 */

const PICTURE = { width: 1000, height: 1500 };
const INTRO_DELAY = 650;
/** Sharpness limits, in canvas pixels per CSS pixel. The cost of a frame grows with their square. */
const MAX_RATIO = { phone: 1.5, desktop: 1 };

const VERTEX = `#version 300 es
uniform vec4 uRect; uniform vec2 uCanvas; out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vUv = p;
  vec2 c = (uRect.xy + p * uRect.zw) / uCanvas * 2. - 1.;
  gl_Position = vec4(c.x, -c.y, 0, 1);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uStill, uDepth;
uniform vec4 uRect;
uniform vec2 uFade;      // horizontal fade: start, end (in frame widths; start > end fades right)
uniform vec2 uLean;      // where the viewer stands: -1 to 1, left to right and top to bottom
uniform bool uExact;     // full depth search, for the picture in focus only
uniform float uSlats, uClear, uPointer, uPush, uSpread, uLight, uIntro, uFocus;
in vec2 vUv; out vec4 color;

const float PIC = ${PICTURE.width}. / ${PICTURE.height}.;
const int STEPS = 12;

vec3 view(vec2 uv, vec2 lean){
  // Sharpness is chosen before the shift, which jumps at edges and would leave seams
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec2 middle = vec2(.5, .4);
  // Zoomed in a little, so the edges of the picture never slide into view
  uv = middle + (uv - middle) * .93;

  // How far a point moves per unit of depth: sideways with the viewer, outwards as it comes near
  vec2 travel = lean * vec2(.07, .07 * PIC) + (uv - middle) * uPush * .1;

  if (!uExact) {
    // Behind ribbed glass two quick guesses look the same as the search below
    vec2 guess = uv - travel * (texture(uDepth, uv).r - .5);
    return textureGrad(uStill, uv - travel * (texture(uDepth, guess).r - .5), dx, dy).rgb;
  }

  // Walk from the nearest layer to the first surface, then halve the last step to land on it.
  // Landing exactly matters: a rough guess cuts notches into the edges.
  float near = 1., far = 1.;
  for (int i = 0; i < STEPS; i++) {
    far = near - 1. / float(STEPS);
    if (texture(uDepth, uv - travel * (far - .5)).r >= far) break;
    near = far;
  }
  for (int i = 0; i < 5; i++) {
    float layer = (near + far) * .5;
    if (texture(uDepth, uv - travel * (layer - .5)).r >= layer) far = layer;
    else near = layer;
  }
  return textureGrad(uStill, uv - travel * (far - .5), dx, dy).rgb;
}

void main(){
  float s = vUv.x * uSlats, id = floor(s), f = fract(s) - .5;
  float centre = (id + .5) / uSlats;

  // Focus spreads out from the pointer, slat by slat
  float c = smoothstep(0., 1., uClear * 1.9 - abs(centre - uPointer) * .9);
  float rib = 1. - c;

  // A slat magnifies its own strip of the picture and shows it from its own side
  vec2 p = vec2(centre + f / uSlats * mix(1., 1. + 1.1 * uSpread, rib), vUv.y);
  vec2 lean = uLean + vec2(rib * uSpread * ((centre - .5) * .7 + f * .9), 0.);

  // Cover the frame without stretching
  float frame = uRect.z / uRect.w;
  vec2 size = frame > PIC ? vec2(1., PIC / frame) : vec2(frame / PIC, 1.);
  vec2 uv = vec2(.5 + (p.x - .5) * size.x, uFocus * (1. - size.y) + p.y * size.y);
  vec3 col = view(uv, lean);

  // Shape of the ridge: dark valleys and a thin lit edge that follows the viewer
  float edge = abs(f) * 2.;
  col *= 1. - rib * .72 * pow(edge, 3.5);
  float glint = exp(-pow((f - uLean.x * .35) * 13., 2.));
  col += rib * glint * (col * .55 + vec3(.012, .011, .010));

  // Opening: slats turn over one after another
  float turn = clamp(uIntro * 1.8 - centre * .8, 0., 1.);
  turn = 1. - pow(1. - turn, 3.);
  col *= smoothstep(turn * .5 + .001, turn * .5 - .06 * (1. - turn), abs(f)) * turn;

  float fade = uFade.x == uFade.y ? 1. : smoothstep(uFade.x, uFade.y, vUv.x);
  color = vec4(col * uLight * fade, 1.);
}`;

async function loadTexture(gl: WebGL2RenderingContext, src: string, signal: AbortSignal, detailed: boolean) {
  const response = await fetch(src, { signal });
  if (!response.ok) throw new Error(`${src}: ${response.status}`);
  const image = await createImageBitmap(await response.blob());
  if (signal.aborted) return null;

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  image.close();
  // Smaller copies keep fine dots and lines from flickering as they move
  if (detailed) gl.generateMipmap(gl.TEXTURE_2D);
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, detailed ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }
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
  /** The panel being pointed at, or the unfolded one on touch screens. */
  hovered: number | null;
  /** Index of the open pillar, or -1. */
  open: number;
  /** Called when the effect cannot run, so the page can show plain pictures. */
  onUnavailable: () => void;
};

export default function SpatialStage({ frames, hovered, open, onUnavailable }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ hovered, open });

  useEffect(() => {
    state.current = { hovered, open };
  }, [hovered, open]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
    if (!gl) {
      onUnavailable();
      return;
    }

    const abort = new AbortController();
    const pointer = { x: 0.5, y: 0.5, seen: false };
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      // A finger is scrolling or tapping, not pointing. Following it made the pictures jump.
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX / window.innerWidth;
      pointer.y = event.clientY / window.innerHeight;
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
      const still = phone ? "still-phone" : "still";
      const pictures = await Promise.all(
        PILLARS.map(({ slug }) =>
          Promise.all([
            loadTexture(gl, `/services/${slug}-${still}.webp`, abort.signal, true),
            loadTexture(gl, `/services/${slug}-relief.webp`, abort.signal, false),
          ]),
        ),
      );
      if (abort.signal.aborted) return;

      const at = Object.fromEntries(
        ["uRect", "uCanvas", "uFade", "uLean", "uSlats", "uClear", "uPointer", "uPush", "uDepth", "uExact", "uSpread", "uLight", "uIntro", "uFocus"].map(
          (name) => [name, gl.getUniformLocation(program, name)],
        ),
      );
      gl.useProgram(program);
      gl.uniform1i(at.uDepth, 1);
      gl.enable(gl.SCISSOR_TEST);

      const panels = PILLARS.map(() => ({ clear: 0, light: 0.8, pointer: 0.5, x: 0, y: 0, push: 0, intro: 0 }));
      const born = performance.now();
      let last = born;
      let drawn = "";

      const draw = (now: number) => {
        raf = requestAnimationFrame(draw);
        const step = Math.min((now - last) / 1000, 0.05);
        last = now;
        const ease = (rate: number) => 1 - Math.exp(-rate * step);

        const box = canvas.getBoundingClientRect();
        const phone = box.width < 768;
        const ratio =
          Math.min(window.devicePixelRatio || 1, phone ? MAX_RATIO.phone : MAX_RATIO.desktop);
        const width = Math.round(box.width * ratio);
        const height = Math.round(box.height * ratio);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        const { open: opened, hovered: hot } = state.current;

        const rects = PILLARS.map((_, index) => frames.current?.[index]?.getBoundingClientRect());
        panels.forEach((panel, index) => {
          const frame = rects[index];
          if (!frame) return;
          const isOpen = opened === index;
          const lit = isOpen || (opened === -1 && hot === index);
          const dim = opened === -1 && hot !== null && !lit;

          const middle = frame.left - box.left + frame.width / 2;
          const local = pointer.seen ? (pointer.x * box.width - middle) / Math.max(frame.width, 1) + 0.5 : 0.5;
          // In the lit panel near parts follow the pointer, or drift by themselves without one.
          // The others rest, so only one picture is ever working.
          const time = (now - born) / 1000;
          const x = !lit ? 0 : pointer.seen ? Math.tanh((local - 0.5) * 1.6) : 0.75 * Math.sin(time / 2.1 + index * 1.3);
          const y = !lit ? 0 : pointer.seen ? pointer.y * 2 - 1 : 0.5 * Math.cos(time / 2.7 + index * 1.3);
          panel.x += (x - panel.x) * ease(6);
          panel.y += (y - panel.y) * ease(6);
          panel.push += ((lit ? 1 : 0) - panel.push) * ease(3);
          panel.pointer += (Math.min(Math.max(local, 0), 1) - panel.pointer) * ease(8);
          panel.clear += ((lit ? 1 : phone ? 0.25 : 0) - panel.clear) * ease(lit ? 3.2 : 5);
          const light = isOpen ? (phone ? 0.3 : 0.62) : lit ? 1.12 : dim ? (phone ? 0.55 : 0.42) : 0.86;
          panel.light += (light - panel.light) * ease(5);
          panel.intro = Math.min(Math.max((now - born - INTRO_DELAY - index * 130) / 1300, 0), 1);
        });

        // Once everything has settled, leave the finished picture up instead of drawing it again
        const scene = JSON.stringify([
          width,
          height,
          opened,
          rects.map((rect) => rect && [rect.left, rect.top, rect.width, rect.height].map((value) => Math.round(value * 4))),
          panels.map((panel) => Object.values(panel).map((value) => Math.round(value * 2000))),
        ]);
        if (scene === drawn) return;
        drawn = scene;

        gl.viewport(0, 0, width, height);
        gl.scissor(0, 0, width, height);
        gl.clearColor(0, 1 / 255, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(at.uCanvas, box.width, box.height);

        panels.forEach((panel, index) => {
          const frame = rects[index];
          const isOpen = opened === index;
          if (!frame || frame.width < 2 || !pictures[index][0]) return;
          const left = frame.left - box.left;
          const top = frame.top - box.top;
          gl.scissor(
            Math.round(left * ratio),
            Math.round((box.height - top - frame.height) * ratio),
            Math.max(Math.round(frame.width * ratio), 0),
            Math.max(Math.round(frame.height * ratio), 0),
          );
          pictures[index].forEach((texture, unit) => {
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, texture);
          });
          gl.uniform4f(at.uRect, left, top, frame.width, frame.height);
          if (isOpen && !phone) gl.uniform2f(at.uFade, 1, 0.55);
          else if (!isOpen && phone) gl.uniform2f(at.uFade, 0, 0.45);
          else gl.uniform2f(at.uFade, 0, 0);
          gl.uniform1f(at.uSlats, phone && !isOpen ? 12 : 14);
          gl.uniform1i(at.uExact, isOpen || panel.clear > 0.3 ? 1 : 0);
          gl.uniform1f(at.uClear, panel.clear);
          gl.uniform1f(at.uPointer, panel.pointer);
          gl.uniform2f(at.uLean, panel.x, panel.y);
          gl.uniform1f(at.uPush, panel.push);
          gl.uniform1f(at.uSpread, PILLARS[index].spread);
          gl.uniform1f(at.uLight, panel.light);
          gl.uniform1f(at.uFocus, 0.34);
          gl.uniform1f(at.uIntro, panel.intro);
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
