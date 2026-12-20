"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuArrowDown, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import s from "./build.module.css";

const stages = [
  [
    "The site",
    "Every plan starts with the land. Access, views and the path of the sun guide where the house sits.",
  ],
  [
    "Site survey",
    "A survey grid sets out the boundaries and the position of the proposed building.",
  ],
  [
    "Floor plan",
    "The plan connects rooms, openings and circulation with the garden.",
  ],
  [
    "Foundation",
    "The base transfers building loads to the ground. The actual foundation depends on the soil and site.",
  ],
  [
    "Columns",
    "The column layout follows the rooms below and supports the next level.",
  ],
  [
    "Beams and slabs",
    "Beams link the columns and support the upper floor and projecting balcony.",
  ],
  [
    "Walls",
    "Partitions give the rooms shape while leaving the corner open to the garden.",
  ],
  [
    "Roof and glazing",
    "Wide eaves shelter tall windows and doors from sun and rain.",
  ],
  [
    "Timber and finishes",
    "Teak screens filter light and improve privacy along the upper floor.",
  ],
  [
    "Garden and light",
    "Palms shade the approach. Low lights mark the path to the veranda.",
  ],
  [
    "The finished house",
    "See how the frame, finishes and garden come together in this tropical house concept.",
  ],
];

export default function BuildStory() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [value, setValue] = useState(100);
  const seek = useRef<((v: number) => void) | null>(null);
  const index = Math.round(value / 10);
  useEffect(() => {
    const area = root.current!,
      frame = panel.current!,
      target = canvas.current!;
    const motion = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height:689px)",
    );
    const connection = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    let stop: () => void = () => {};
    function init() {
      stop();
      if (
        motion.matches ||
        connection.connection?.saveData ||
        (connection.deviceMemory ?? 8) < 4 ||
        navigator.hardwareConcurrency <= 2
      ) {
        area.dataset.compact = "true";
        return;
      }
      // Reserve scroll travel before importing WebGL, including during hash navigation.
      delete area.dataset.compact;
      let disposed = false,
        scheduled = 0,
        current = 0,
        goal = 0,
        previous = 0;
      let scene:
        ReturnType<typeof import("./buildScene").buildScene> | undefined;
      function draw(time: number) {
        scheduled = 0;
        if (!scene || disposed) return;
        const mix = 1 - Math.exp(-Math.min(64, time - previous) / 65);
        previous = time;
        current += mix * (goal - current);
        if (Math.abs(goal - current) < 0.0008) current = goal;
        scene.render(current);
        setValue(Math.round(current * 100));
        if (current !== goal) scheduled = requestAnimationFrame(draw);
      }
      function request() {
        if (!scheduled) scheduled = requestAnimationFrame(draw);
      }
      function scroll() {
        if (disposed) return;
        const rect = area.getBoundingClientRect();
        const range = rect.height - frame.offsetHeight;
        if (range <= 1) return;
        const n = Math.min(
          1,
          Math.max(
            0,
            (parseFloat(getComputedStyle(frame).top) - rect.top) / range,
          ),
        );
        if (!scene) {
          setValue(Math.round(n * 10) * 10);
          return;
        }
        if (goal !== n) {
          goal = n;
          request();
        }
      }
      function lose() {
        cancelAnimationFrame(scheduled);
        scene?.dispose();
        scene = undefined;
        seek.current = null;
        setLive(false);
        scroll();
      }
      const size = new ResizeObserver(() => {
        scroll();
        request();
      });
      const observer = new IntersectionObserver(
        async (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          observer.disconnect();
          try {
            if (!window.WebGL2RenderingContext) return;
            const { buildScene } = await import("./buildScene");
            if (disposed) return;
            const gl = target.getContext("webgl2", {
              antialias: true,
              alpha: true,
              powerPreference: "low-power",
              failIfMajorPerformanceCaveat: true,
            });
            if (!gl) return;
            scene = buildScene(target);
            target.addEventListener("webglcontextlost", lose);
            seek.current = (v) => {
              goal = current = v / 100;
              request();
            };
            setLive(true);
            size.observe(target);
            scroll();
            request();
          } catch {
            if (!disposed) lose();
          }
        },
        { rootMargin: "700px" },
      );
      observer.observe(area);
      window.addEventListener("scroll", scroll, { passive: true });
      size.observe(area);
      scroll();
      stop = () => {
        disposed = true;
        observer.disconnect();
        size.disconnect();
        cancelAnimationFrame(scheduled);
        window.removeEventListener("scroll", scroll);
        target.removeEventListener("webglcontextlost", lose);
        scene?.dispose();
        seek.current = null;
        setLive(false);
        setValue(100);
      };
    }
    init();
    motion.addEventListener("change", init);
    return () => {
      motion.removeEventListener("change", init);
      stop();
    };
  }, []);
  function change(v: number) {
    const next = Math.min(100, Math.max(0, v));
    setValue(next);
    seek.current?.(next);
  }
  return (
    <section
      ref={root}
      id="process"
      className={s.story}
      data-live={live}
      aria-label="Interactive construction study"
    >
      <div className={s.panel} ref={panel}>
        <div className={s.content}>
          <div className={s.header}>
            <p>Construction study &nbsp; / &nbsp; 01</p>
            <a href="#capabilities">
              Skip to capabilities <LuArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className={s.stage}>
            <div className={s.copy}>
              <h2>
                From site <br />
                to home.
              </h2>
              <div className={s.caption}>
                <span>{String(value).padStart(2, "0")}%</span>
                <h3>{stages[index][0]}</h3>
                <p>{stages[index][1]}</p>
              </div>
            </div>
            <div className={s.plot}>
              <canvas ref={canvas} hidden={!live} aria-hidden="true" />
              {!live && (
                <Image
                  src={"/Image/Concepts/stage-" + index + ".webp"}
                  alt={"House concept — " + stages[index][0]}
                  fill
                  unoptimized
                />
              )}
            </div>
          </div>
          <div className={s.controls}>
            <button
              aria-label="Previous building stage"
              disabled={value === 0}
              onClick={() => change((Math.ceil(value / 10) - 1) * 10)}
            >
              <LuChevronLeft />
            </button>
            <input
              type="range"
              aria-label="Construction stage"
              min="0"
              max="100"
              step={live ? 1 : 10}
              value={value}
              aria-valuetext={value + "% — " + stages[index][0]}
              onChange={(e) => change(+e.target.value)}
            />
            <button
              aria-label="Next building stage"
              disabled={value === 100}
              onClick={() => change((Math.floor(value / 10) + 1) * 10)}
            >
              <LuChevronRight />
            </button>
          </div>
          <div className={s.legend}>
            <span>{live ? "Scroll or drag to build" : "Choose a stage"}</span>
            <span>Illustrative concept</span>
          </div>
        </div>
      </div>
    </section>
  );
}
