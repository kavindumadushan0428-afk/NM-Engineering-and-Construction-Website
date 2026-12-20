"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const samples = 8;
const planUrl = "/Image/architectural-study.svg";

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D drawing;
uniform vec2 viewport;
uniform float radius;
uniform vec2 path[${samples}];
uniform float lightInk;
out vec4 pixel;

void main() {
  vec2 point = uv * viewport;
  float field = 0.;
  // Overlapping soft brushes reveal the same stationary drawing.
  for (int i = 0; i < ${samples}; ++i) {
    float age = float(i) / ${samples}.0;
    vec2 d = (point - path[i]) / (radius * (1. - age * .38));
    float coverage = max(0., 1. - dot(d,d));
    field = max(field, coverage * coverage * (1. - age * age));
  }
  vec4 line = texture(drawing, point / vec2(880., 600.));
  float red = smoothstep(.08, .36, line.r - line.g);
  vec3 ink = mix(vec3(.19,.165,.136), vec3(.99,.96,.87), lightInk);
  ink = mix(ink, vec3(.74,.15,.17), red * (1. - .5 * lightInk));
  float graphite = line.a * (.23 + .10 * lightInk + .12 * red);
  float paper = .052 + lightInk * .005;
  vec3 tint = mix(vec3(.89,.76,.59), ink, graphite / (graphite + paper));
  pixel = vec4(tint, (graphite + paper) * field);
}`;

function createBrush(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  const program = gl?.createProgram();
  if (!gl || !program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  if (!texture) {
    gl.deleteProgram(program);
    return;
  }
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  const viewport = gl.getUniformLocation(program, "viewport");
  const path = gl.getUniformLocation(program, "path[0]");
  const radius = gl.getUniformLocation(program, "radius");
  const lightInk = gl.getUniformLocation(program, "lightInk");
  let width = 0;
  let height = 0;
  let ratio = 1;
  return {
    render(points: Float32Array, size: number, light: number) {
      if (width !== innerWidth || height !== innerHeight) {
        width = innerWidth;
        height = innerHeight;
        ratio = Math.min(devicePixelRatio, 1.5, 1920 / Math.max(width, height));
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(viewport, width, height);
        gl.uniform1f(radius, size);
      }
      // Only shade the part of the page covered by the brush.
      let left = width,
        right = 0,
        top = height,
        bottom = 0;
      for (let i = 0; i < points.length; i += 2) {
        left = Math.min(left, points[i]);
        right = Math.max(right, points[i]);
        top = Math.min(top, points[i + 1]);
        bottom = Math.max(bottom, points[i + 1]);
      }
      gl.disable(gl.SCISSOR_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(
        Math.floor((left - size) * ratio),
        Math.floor((height - bottom - size) * ratio),
        Math.ceil((right - left + 2 * size) * ratio),
        Math.ceil((bottom - top + 2 * size) * ratio),
      );
      gl.uniform1f(lightInk, light);
      gl.uniform2fv(path, points);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}

export default function LightWake() {
  const path = usePathname();
  const previousPath = useRef(path);
  const canvas = useRef<HTMLCanvasElement>(null);
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reveal = curtain.current!.animate(
      [
        { transform: "translate3d(0,0,0)", opacity: 0.94 },
        { transform: "translate3d(101%,0,0)", opacity: 0.55 },
      ],
      { duration: 650, easing: "cubic-bezier(.65,0,.2,1)" },
    );
    return () => reveal.cancel();
  }, [path]);

  useEffect(() => {
    const surface = canvas.current!;
    const enabled = matchMedia(
      "(prefers-reduced-motion: no-preference) and (forced-colors: none) and (any-pointer: fine)",
    );
    const points = new Float32Array(samples * 2);
    let brush: ReturnType<typeof createBrush>;
    let frame = 0;
    let lastMove = 0;
    let lastPaint = 0;
    let x = 0,
      y = 0,
      light = 0,
      targetLight = 0,
      opacity = 0;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      opacity = 0;
      surface.style.opacity = "0";
    }
    function paint(now: number) {
      const dt = Math.min(64, Math.max(0, now - lastPaint));
      lastPaint = now;
      const elapsed = Math.max(0, now - lastMove);
      if (elapsed > 1050) return clear();
      // Time-based damping keeps the response consistent on faster displays.
      const lead = 1 - Math.exp(-dt / 42);
      const follow = 1 - Math.exp(-dt / 64);
      points[0] += (x - points[0]) * lead;
      points[1] += (y - points[1]) * lead;
      for (let i = 2; i < points.length; i++) {
        points[i] += (points[i - 2] - points[i]) * follow;
      }
      light += (targetLight - light) * (1 - Math.exp(-dt / 125));
      const fade = Math.max(0, (elapsed - 120) / 930);
      const target = 1 - fade * fade * (3 - 2 * fade);
      opacity = Math.min(target, opacity + dt / 170);
      surface.style.opacity = String(opacity);
      if (brush) {
        brush.render(
          points,
          Math.min(225, Math.max(145, innerHeight * 0.235)),
          light,
        );
      } else {
        surface.style.maskImage = `radial-gradient(circle 200px at ${points[0]}px ${points[1]}px, #0004, transparent)`;
      }
      frame = requestAnimationFrame(paint);
    }
    function move(event: PointerEvent) {
      if (
        !enabled.matches ||
        event.pointerType === "touch" ||
        event.buttons ||
        !event.isPrimary
      )
        return;
      x = event.clientX;
      y = event.clientY;
      targetLight =
        event.target instanceof Element &&
        event.target.closest(
          "[data-architecture-hero], #projects, .site-footer, .service-card-image, [data-service-image], [data-gallery-tile], .page-hero-visual",
        )
          ? 1
          : 0;
      lastMove = performance.now();
      if (frame) return;
      for (let i = 0; i < points.length; i += 2) {
        points[i] = x;
        points[i + 1] = y;
      }
      light = targetLight;
      lastPaint = lastMove;
      frame = requestAnimationFrame(paint);
    }
    function release() {
      clear();
      brush?.dispose();
      brush = undefined;
      delete surface.dataset.initialized;
      surface.style.maskImage = "";
    }
    const drawing = new Image();
    function prepare() {
      release();
      if (!enabled.matches) return;
      if (!drawing.src) drawing.src = planUrl;
      if (drawing.naturalWidth) brush = createBrush(surface, drawing);
      surface.dataset.initialized = brush ? "webgl" : "css";
    }
    drawing.onload = prepare;
    prepare();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", clear);
    window.addEventListener("resize", clear);
    document.addEventListener("visibilitychange", clear);
    surface.addEventListener("webglcontextlost", release);
    enabled.addEventListener("change", prepare);
    return () => {
      drawing.onload = null;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", clear);
      window.removeEventListener("resize", clear);
      document.removeEventListener("visibilitychange", clear);
      surface.removeEventListener("webglcontextlost", release);
      enabled.removeEventListener("change", prepare);
      release();
    };
  }, []);
  return (
    <>
      <canvas ref={canvas} className="light-wake" aria-hidden="true" />
      <div ref={curtain} className="page-curtain" aria-hidden="true" />
    </>
  );
}
