"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import HeroBlueprint from "./HeroBlueprint";
import s from "@/app/home.module.css";

const views = [
  {
    image: "/Image/Services/D&B.webp",
    alt: "Engineers checking drawings on the upper floor of a house under construction",
  },
  {
    image: "/Image/Services/Renovation.webp",
    alt: "A house being renovated with scaffolding along the veranda",
  },
  {
    image: "/Image/Concepts/villa.webp",
    alt: "A finished tropical home with deep eaves and timber screens",
  },
];

export default function HeroViews() {
  const [{ active, previous }, setFrame] = useState<{
    active: number;
    previous: number | null;
  }>({ active: 0, previous: null });
  const [firstReady, setFirstReady] = useState(false);

  const ready = useRef(new Set<number>());
  const panorama = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = panorama.current;
    if (!element) return;
    function advance() {
      const loaded = new Set(ready.current);
      setFrame((current) => {
        for (let offset = 1; offset < views.length; offset++) {
          const next = (current.active + offset) % views.length;
          if (loaded.has(next)) {
            return { active: next, previous: current.active };
          }
        }
        return current;
      });
    }

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let visible = false;
    const sync = () => {
      const playing = visible && !document.hidden && !motion.matches;
      element.dataset.visible = String(playing);
      window.clearInterval(timer);
      if (playing) timer = window.setInterval(advance, 20_000);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={panorama} className={s.panorama} data-panorama="">
      {views.map(
        (view, i) =>
          (i === 0 || firstReady) && (
            <picture
              key={view.image}
              data-view={i}
              data-active={i === active}
              data-previous={i === previous}
              data-transition={i === active && previous !== null}
            >
              <Image
                src={view.image}
                alt={view.alt}
                aria-hidden={i !== active}
                data-current={i === active}
                fill
                sizes="(max-aspect-ratio: 16/9) 180vh, 100vw"
                fetchPriority={i === 0 ? "high" : "low"}
                loading={i === 0 ? "eager" : "lazy"}
                onLoad={() => {
                  ready.current.add(i);
                  if (i === 0) setFirstReady(true);
                }}
                onError={() => {
                  ready.current.delete(i);
                  if (i === 0) setFirstReady(true);
                }}
              />
            </picture>
          ),
      )}
      <HeroBlueprint />
    </div>
  );
}
