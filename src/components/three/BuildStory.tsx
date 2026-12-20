"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  LuArrowDown,
  LuChevronLeft,
  LuChevronRight,
  LuPlay,
  LuPause,
  LuRotate3D,
  LuRotateCcw,
} from "react-icons/lu";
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
  const [playing, setPlaying] = useState(false);
  const position = useRef(100);
  const orbit = useRef<((radians: number | null) => void) | null>(null);
  const gesture = useRef<{ x: number; pointer: number } | null>(null);
  const seek = useRef<((v: number) => void) | null>(null);
  const index = Math.round(value / 10);
  useEffect(() => {
    const area = root.current!,
      frame = panel.current!,
      target = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 800px), (max-height: 689px)");
    const connection = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    let stop: () => void = () => {};
    function init() {
      stop();
      setPlaying(false);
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
      const manual = compact.matches;
      if (manual) area.dataset.compact = "true";
      else delete area.dataset.compact;
      let disposed = false,
        scheduled = 0,
        current = manual ? position.current / 100 : 0,
        goal = current,
        bearing = 0,
        targetBearing = 0,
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
        bearing += mix * (targetBearing - bearing);
        if (Math.abs(targetBearing - bearing) < 0.0008) bearing = targetBearing;
        scene.render(current, bearing);
        if (!manual) setValue(Math.round(current * 100));
        if (current !== goal || bearing !== targetBearing)
          scheduled = requestAnimationFrame(draw);
      }
      function request() {
        if (!scheduled) scheduled = requestAnimationFrame(draw);
      }
      function scroll() {
        if (disposed || manual) return;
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
        orbit.current = null;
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
            if (manual) current = goal = position.current / 100;
            target.addEventListener("webglcontextlost", lose);
            seek.current = (v) => {
              goal = v / 100;
              if (!manual) current = goal;
              request();
            };
            orbit.current = (angle) => {
              if (angle === null) {
                const fullTurn = Math.PI * 2;
                targetBearing = Math.round(bearing / fullTurn) * fullTurn;
              } else targetBearing += angle;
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
        orbit.current = null;
        setLive(false);
        position.current = 100;
        setValue(100);
      };
    }
    init();
    motion.addEventListener("change", init);
    compact.addEventListener("change", init);
    return () => {
      motion.removeEventListener("change", init);
      compact.removeEventListener("change", init);
      stop();
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const next = Math.min(position.current + 10, 100);
      position.current = next;
      seek.current?.(next);
      setValue(next);
      if (next === 100) setPlaying(false);
    }, 1550);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(root.current!);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [playing]);

  function change(v: number) {
    setPlaying(false);
    const next = Math.min(100, Math.max(0, v));
    position.current = next;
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
            <p>Construction study</p>
            <button
              className={s.play}
              type="button"
              onClick={() => {
                if (value === 100) change(0);
                setPlaying(!playing);
              }}
            >
              {playing ? (
                <LuPause aria-hidden="true" />
              ) : (
                <LuPlay aria-hidden="true" />
              )}
              {playing ? "Pause" : value === 100 ? "Play build" : "Play"}
            </button>
            <a href="#capabilities">
              Skip animation <LuArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className={s.stage}>
            <div className={s.copy}>
              <h2>
                From site <br />
                to home.
              </h2>
              <div className={s.caption}>
                <span>Stage {String(index + 1).padStart(2, "0")} / 11</span>
                <h3 key={index}>{stages[index][0]}</h3>
                <p>{stages[index][1]}</p>
              </div>
            </div>
            <div className={s.plot}>
              <canvas
                ref={canvas}
                hidden={!live}
                aria-hidden="true"
                onPointerDown={(event) => {
                  if (!event.isPrimary || event.button !== 0) return;
                  gesture.current = {
                    x: event.clientX,
                    pointer: event.pointerId,
                  };
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerMove={(event) => {
                  const drag = gesture.current;
                  if (!drag || event.pointerId !== drag.pointer) return;
                  orbit.current?.(
                    ((drag.x - event.clientX) * Math.PI * 1.5) /
                      event.currentTarget.clientWidth,
                  );
                  drag.x = event.clientX;
                }}
                onLostPointerCapture={() => {
                  gesture.current = null;
                }}
              />
              {live && (
                <div className={s.orbit} role="group" aria-label="Model view">
                  <button
                    type="button"
                    onClick={() => orbit.current?.(Math.PI / 4)}
                    aria-label="Rotate house 45 degrees"
                  >
                    <LuRotate3D aria-hidden="true" /> Rotate
                  </button>
                  <button
                    type="button"
                    onClick={() => orbit.current?.(null)}
                    aria-label="Reset house view"
                    title="Reset view"
                  >
                    <LuRotateCcw aria-hidden="true" />
                  </button>
                </div>
              )}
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
          <div
            className={s.controls}
            style={{ "--progress": value + "%" } as React.CSSProperties}
          >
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
              step={10}
              value={value}
              aria-valuetext={
                "Stage " + (index + 1) + " of 11, " + stages[index][0]
              }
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
            <span className={s.scrollTip}>Scroll or drag to build</span>
            <span className={s.dragTip}>Drag to build</span>
            <span>Illustrative concept</span>
          </div>
        </div>
      </div>
    </section>
  );
}
