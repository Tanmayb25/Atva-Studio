"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Draws the home video through a lens.
 *
 * On first load the lens opens from the middle of the screen: the picture bends and splits into
 * color at its rim while lights drift past, then everything settles into the plain video. After
 * that, each change of `ripple` sends one soft ring of distortion outwards.
 */

/**
 * Longest wait for the video's first frame before opening anyway, in ms. The video fades in from
 * black, so one that arrives late still blends in.
 */
const MAX_WAIT = 900;
const MIN_WAIT = 550;
const OPEN_MS = 2600;
const RIPPLE_MS = 2200;
/** Keep drawing briefly after leaving, while the curtain covers the view. */
const LEAVE_MS = 1100;

const VERTEX = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0, 1); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uVideo;
uniform vec2 uSize, uVideoSize;
uniform float uOpen, uRipple, uTime, uBright;
out vec4 color;

const vec3 ORANGE = vec3(1., .33, .12), WARM = vec3(1., .82, .62), COOL = vec3(.55, .74, 1.);

float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }

vec3 video(vec2 p){
  // p is centred and measured in screen heights; cover the screen without stretching
  float screen = uSize.x / uSize.y, clip = uVideoSize.x / uVideoSize.y;
  vec2 uv = p / (screen > clip ? vec2(screen, screen / clip) : vec2(clip, 1.)) + .5;
  return texture(uVideo, clamp(uv, .001, .999)).rgb;
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5 * uSize) / uSize.y;
  p.y = -p.y;
  float r = length(p);
  vec2 dir = p / max(r, 1e-4);
  float corner = length(uSize / uSize.y) * .5;

  // Opening: the lens grows past the corners while its strength fades
  float ease = uOpen * uOpen * (3. - 2. * uOpen);
  float radius = ease * (corner + .55);
  float strength = 1. - smoothstep(.55, 1., uOpen);
  float rim = smoothstep(radius * .35, radius + .001, r) * strength;
  float bend = rim * rim * .42;
  float zoom = mix(.72, 1., smoothstep(0., 1., uOpen));

  // Ripple: one ring travelling outwards
  float ring = exp(-pow((r - uRipple * (corner + .3)) * 5.5, 2.));
  float wave = ring * sin(uRipple * 3.14159) * .030;

  vec2 q = p * zoom * (1. - bend) - dir * wave;
  vec2 split = dir * (bend * .11 + wave * .32);
  vec3 col = vec3(video(q + split).r, video(q).g, video(q - split).b) * uBright;

  // Only the inside of the lens shows the video
  float inside = smoothstep(radius + .012, radius - .05, r);
  col *= mix(inside, 1., step(1., uOpen));

  // Lights: a bright rim, a wide streak, and soft discs drifting outwards
  float d = r - radius;
  float glow = exp(-abs(d) * 26.) * .55 + exp(-abs(d) * 7.) * .13;
  float side = .5 + .5 * sin(atan(p.y, p.x) * 2. + uTime * .9);
  float born = smoothstep(0., .08, uOpen);
  col += mix(ORANGE, COOL, side * .75) * glow * strength * born;

  float flash = exp(-uOpen * 5.5) * born;
  col += WARM * flash * (exp(-abs(p.y) * 90.) * exp(-abs(p.x) * 1.6) + .35 * exp(-r * 9.));

  float show = sin(clamp(uOpen * 1.08, 0., 1.) * 3.14159);
  if (show > .001) {
    for (int i = 0; i < 18; i++) {
      float n = float(i), a = hash(n + 1.) * 6.2832;
      float travel = mix(.12, 1.15, hash(n + 7.)) * (.35 + 1.15 * uOpen);
      vec2 at = vec2(cos(a), sin(a)) * travel * vec2(1.25, .8);
      float size = mix(.012, .085, hash(n + 13.)) * (.6 + uOpen * .8);
      float e = length(p - at);
      float disc = smoothstep(size, size * .82, e) * (.55 + .45 * smoothstep(size * .4, size, e));
      vec3 tint = hash(n + 19.) < .45 ? ORANGE : hash(n + 19.) < .75 ? WARM : COOL;
      col += tint * disc * show * mix(.05, .24, hash(n + 23.));
    }
  }

  // Break up banding in the soft glows
  col += (hash(dot(gl_FragCoord.xy, vec2(.0131, .0717)) + uTime) - .5) / 255.;
  color = vec4(col, 1.);
}`;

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
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

type Props = {
  video: RefObject<HTMLVideoElement | null>;
  active: boolean;
  /** Change this number to send a ripple through the picture. */
  ripple: number;
  /** How bright the video is shown, 0 to 1. */
  brightness: number;
  /** Called once, when the lens starts to open. */
  onOpen: () => void;
};

export default function LensReel({ video, active, ripple, brightness, onOpen }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const wakeRef = useRef<() => void>(() => {});
  const rippleRef = useRef({ last: ripple, start: -Infinity });

  useEffect(() => {
    activeRef.current = active;
    if (active) wakeRef.current();
  }, [active]);

  useEffect(() => {
    if (rippleRef.current.last === ripple) return;
    rippleRef.current = { last: ripple, start: performance.now() };
  }, [ripple]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", { alpha: false, antialias: false });
    const program = gl && createProgram(gl);
    if (!canvas || !gl || !program) {
      // The plain video underneath is the fallback
      if (canvas) canvas.style.display = "none";
      onOpen();
      return;
    }

    gl.useProgram(program);
    const at = Object.fromEntries(
      ["uSize", "uVideoSize", "uOpen", "uRipple", "uTime", "uBright"].map((name) => [
        name,
        gl.getUniformLocation(program, name),
      ]),
    );
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [name, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, name, value);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 1, 0, 255]));

    const born = performance.now();
    let waitingSince = born;
    let opened: number | null = null;
    let leftAt: number | null = null;
    let frameTime = -1;
    let raf = 0;

    const draw = (now: number) => {
      raf = 0;
      if (activeRef.current) leftAt = null;
      else leftAt ??= now;
      if (leftAt === null || now - leftAt < LEAVE_MS) raf = requestAnimationFrame(draw);

      const source = video.current;
      const hasFrame = !!source && source.readyState >= 2 && source.videoWidth > 0;
      if (opened === null) {
        // Nothing to open while another page covers this one
        if (!activeRef.current) waitingSince = now;
        const waited = now - waitingSince;
        if (waited > MIN_WAIT && (hasFrame || waited > MAX_WAIT)) {
          opened = now;
          onOpen();
        }
      }
      if (hasFrame && source.currentTime !== frameTime) {
        frameTime = source.currentTime;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      }

      // The video is 1080p, so there is nothing to gain from a larger canvas
      const scale = Math.min(window.devicePixelRatio || 1, 1920 / Math.max(canvas.clientWidth, 1), 2);
      const width = Math.max(Math.round(canvas.clientWidth * scale), 1);
      const height = Math.max(Math.round(canvas.clientHeight * scale), 1);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(at.uSize, width, height);
      gl.uniform2f(at.uVideoSize, source?.videoWidth || 16, source?.videoHeight || 9);
      gl.uniform1f(at.uOpen, opened === null ? 0 : Math.min((now - opened) / OPEN_MS, 1));
      const ripplePhase = Math.min((now - rippleRef.current.start) / RIPPLE_MS, 1);
      gl.uniform1f(at.uRipple, 1 - (1 - ripplePhase) * (1 - ripplePhase));
      gl.uniform1f(at.uTime, ((now - born) / 1000) % 100);
      gl.uniform1f(at.uBright, brightness);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onLost = () => {
      cancelAnimationFrame(raf);
      canvas.style.display = "none";
      if (opened === null) onOpen();
    };
    wakeRef.current = wake;
    canvas.addEventListener("webglcontextlost", onLost);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [video, brightness, onOpen]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}
