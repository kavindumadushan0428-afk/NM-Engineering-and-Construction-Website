"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import HeroBlueprint from "./HeroBlueprint";
import s from "@/app/home.module.css";

const views = [
  {
    image: "/Image/Concepts/villa.webp",
    alt: "Tropical home with deep eaves and timber screens overlooking a garden",
  },
  {
    image: "/Image/Concepts/living.webp",
    alt: "A timber-lined living room open to the garden",
  },
  {
    image: "/Image/Projects/project-2.webp",
    alt: "A garden path between a palm and the entrance terrace",
  },
];

const portrait = getImageProps({
  src: "/Image/Projects/project-3.webp",
  alt: "",
  fill: true,
  sizes: "(max-width:640px) 120vh, 100vw",
}).props;

export default function HeroViews() {
  const [{ active, previous }, setFrame] = useState<{
    active: number;
    previous: number | null;
  }>({ active: 0, previous: null });
  const [firstReady, setFirstReady] = useState(false);
  const ready = useRef(new Set<number>());
  const panorama = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const element = panorama.current;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (element) element.dataset.visible = String(visible);
    });
    if (element) observer.observe(element);

    const interval = window.setInterval(() => {
      if (document.hidden || !visible || motion.matches) return;

      setFrame((current) => {
        for (let offset = 1; offset < views.length; offset++) {
          const next = (current.active + offset) % views.length;
          if (ready.current.has(next)) {
            return { active: next, previous: current.active };
          }
        }
        return current;
      });
    }, 20_000);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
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
              {i === 0 && (
                <source
                  media="(max-width: 640px)"
                  sizes={portrait.sizes}
                  srcSet={portrait.srcSet}
                />
              )}
              <Image
                src={view.image}
                alt={view.alt}
                aria-hidden={i !== active}
                data-current={i === active}
                fill
                sizes="(max-aspect-ratio: 1/1) 160vh, 100vw"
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
