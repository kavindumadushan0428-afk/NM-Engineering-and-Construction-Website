"use client";
import { useEffect, useRef } from "react";

export default function EngineeringMotion() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!.parentElement!;
    const media = matchMedia("(prefers-reduced-motion: no-preference)");
    let cleanup = () => {};
    function init() {
      cleanup();
      if (!media.matches) return;
      let stopped = false,
        active = false,
        frame = 0,
        x = 0,
        y = 0;
      let render: ((progress: number, lift: number) => void) | undefined;
      let dispose = () => {};
      let tilted: HTMLElement | null = null;
      let entered = 0;
      function update() {
        if (!active || frame || !render) return;
        frame = requestAnimationFrame((now) => {
          frame = 0;
          if (!active) return;
          const box = canvas.getBoundingClientRect();
          const phase = Math.min(1, (now - entered) / 4600);
          const lift =
            Math.sin(phase * Math.PI * 3) * Math.sin(phase * Math.PI);
          render?.((innerHeight - box.top) / (innerHeight + box.height), lift);
          if (phase < 1) update();
        });
      }
      function reset() {
        x = y = 0;
        tilted?.style.removeProperty("rotate");
        tilted = null;
        update();
      }
      function pointer(e: PointerEvent) {
        if (e.pointerType !== "mouse") return;
        const bounds = host.getBoundingClientRect();
        x = (e.clientX - bounds.left) / bounds.width - 0.5;
        y = (e.clientY - bounds.top) / bounds.height - 0.5;
        const card = (e.target as Element).closest<HTMLElement>("[data-tilt]");
        if (card !== tilted) {
          tilted?.style.removeProperty("rotate");
          tilted = card;
        }
        if (card) {
          const box = card.parentElement!.getBoundingClientRect();
          const dx = (e.clientX - box.left) / box.width - 0.5;
          const dy = (e.clientY - box.top) / box.height - 0.5;
          card.style.rotate = `${-dy} ${dx} 0 ${Math.hypot(dx, dy) * 11}deg`;
        }
        update();
      }
      async function setup() {
        if (
          (navigator as Navigator & { connection?: { saveData?: boolean } })
            .connection?.saveData ||
          !window.WebGL2RenderingContext ||
          navigator.hardwareConcurrency <= 2
        )
          return;
        const T = await import("three");
        if (stopped) return;
        const gl = canvas.getContext("webgl2", {
          alpha: true,
          antialias: true,
          failIfMajorPerformanceCaveat: true,
        });
        if (!gl) return;
        const renderer = new T.WebGLRenderer({
          canvas,
          context: gl,
          alpha: true,
          antialias: true,
        });
        const scene = new T.Scene();
        const camera = new T.OrthographicCamera(-5, 5, 3, -3, 0.1, 100);
        camera.position.z = 20;
        const model = new T.Group();
        scene.add(model);
        const graphite = new T.LineBasicMaterial({
          color: 0x242424,
          transparent: true,
          opacity: 0.38,
        });
        const red = new T.LineBasicMaterial({
          color: 0xbd272b,
          transparent: true,
          opacity: 0.83,
        });
        function edges(w: number, h: number, d: number) {
          const box = new T.BoxGeometry(w, h, d);
          const geometry = new T.EdgesGeometry(box);
          box.dispose();
          return geometry;
        }
        const slab = edges(4, 0.13, 2.7),
          column = edges(0.09, 1.1, 0.09);
        const floors = [0, 1, 2].map((i) => {
          const floor = new T.Group();
          floor.add(new T.LineSegments(slab, i === 2 ? red : graphite));
          if (i < 2)
            for (const a of [-1.8, 0, 1.8])
              for (const b of [-1.16, 1.16]) {
                const post = new T.LineSegments(column, graphite);
                post.position.set(a, 0.6, b);
                floor.add(post);
              }
          model.add(floor);
          return floor;
        });
        const grid = new T.GridHelper(36, 48, 0xbd272b, 0x626262);
        grid.material.transparent = true;
        grid.material.opacity = 0.085;
        grid.position.y = -2.2;
        grid.rotation.set(0.48, 0.5, 0);
        scene.add(grid);
        render = (progress, lift) => {
          const w = canvas.clientWidth,
            h = canvas.clientHeight;
          if (!w || !h) return;
          const ratio = Math.min(window.devicePixelRatio, 1.5);
          if (
            canvas.width !== Math.floor(w * ratio) ||
            canvas.height !== Math.floor(h * ratio)
          )
            renderer.setDrawingBufferSize(w, h, ratio);
          camera.right = (3 * w) / h;
          camera.left = -camera.right;
          camera.updateProjectionMatrix();
          model.rotation.set(
            0.42 + y * 0.35,
            -0.94 + progress * 0.75 + x * 0.54 + lift * 0.16,
            0,
          );
          model.position.set(
            Math.max(0, camera.right - 3.25) + x * 0.45,
            (progress - 0.5) * 0.6 + lift * 0.18,
            0,
          );
          floors.forEach(
            (floor, i) =>
              (floor.position.y =
                (i - 1) *
                (1.24 + 0.48 * Math.sin(progress * Math.PI) + 0.18 * lift)),
          );
          renderer.render(scene, camera);
          canvas.dataset.ready = "true";
        };
        dispose = () => {
          for (const resource of [slab, column, graphite, red, grid, renderer])
            resource.dispose();
        };
        entered = performance.now();
        update();
      }
      let started = false;
      const observer = new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting;
        if (active) entered = performance.now();
        if (active && !started) {
          started = true;
          void setup().catch(() => {
            delete canvas.dataset.ready;
          });
        }
        update();
      });
      observer.observe(canvas);
      host.addEventListener("pointermove", pointer);
      host.addEventListener("pointerleave", reset);
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      cleanup = () => {
        stopped = true;
        active = false;
        reset();
        observer.disconnect();
        cancelAnimationFrame(frame);
        delete canvas.dataset.ready;
        host.removeEventListener("pointermove", pointer);
        host.removeEventListener("pointerleave", reset);
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
        dispose();
      };
    }
    init();
    media.addEventListener("change", init);
    return () => {
      media.removeEventListener("change", init);
      cleanup();
    };
  }, []);
  return (
    <div className="engineering-scene" aria-hidden="true">
      <canvas ref={ref} />
      <div className="floor-sketch">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
