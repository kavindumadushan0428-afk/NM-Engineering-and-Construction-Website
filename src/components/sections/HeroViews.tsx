"use client";

import Image, { getImageProps } from "next/image";
import { useState } from "react";
import { LuArrowDown, LuArrowLeft, LuArrowRight } from "react-icons/lu";
import s from "@/app/home.module.css";

const views = [
  {
    image: "/Image/Concepts/villa.webp",
    label: "Exterior",
    alt: "Tropical home with deep eaves and timber screens overlooking a garden",
  },
  {
    image: "/Image/Concepts/living.webp",
    label: "Interior",
    alt: "A timber-lined living room open to the garden",
  },
  {
    image: "/Image/Projects/project-2.webp",
    label: "Landscape",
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
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(0);
  const [loaded, setLoaded] = useState([0]);
  const [failed, setFailed] = useState(false);
  function show(i: number) {
    setFailed(false);
    const next = (i + views.length) % views.length;
    setRequested(next);
    if (loaded.includes(next)) setActive(next);
  }

  return (
    <>
      <div className={s.panorama} data-panorama="">
        {views.map(
          (view, i) =>
            (loaded.includes(i) || i === requested) && (
              <picture key={view.image}>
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
                  fetchPriority={i === 0 ? "high" : "auto"}
                  loading="eager"
                  onLoad={() => {
                    if (!loaded.includes(i)) setLoaded((seen) => [...seen, i]);
                    if (i === requested) setActive(i);
                  }}
                  onError={() => {
                    if (i === requested) setFailed(true);
                  }}
                />
              </picture>
            ),
        )}
      </div>
      <div className={s.heroBase}>
        <a href="#services">
          <LuArrowDown aria-hidden="true" /> Explore services
        </a>
        <div className={s.views} role="group" aria-label="Architectural views">
          <span aria-live="polite">
            {failed ? "Image unavailable" : views[active].label}
          </span>
          <div className={s.counter} aria-hidden="true">
            0{active + 1}
            <i style={{ "--index": active } as React.CSSProperties} />
            03
          </div>
          <button
            type="button"
            aria-label="Previous view"
            onClick={() => show(requested - 1)}
          >
            <LuArrowLeft />
          </button>
          <button
            type="button"
            aria-label="Next view"
            onClick={() => show(requested + 1)}
          >
            <LuArrowRight />
          </button>
        </div>
      </div>
    </>
  );
}
