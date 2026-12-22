"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { LuChevronsLeftRight } from "react-icons/lu";
import s from "./studio.module.css";
export default function Comparison({
  before = "/Image/Concepts/stage-7.webp",
  after = "/Image/Concepts/stage-10.webp",
  study = false,
}: {
  before?: string;
  after?: string;
  study?: boolean;
}) {
  const [value, set] = useState(48);
  const left = study ? "Structure" : "Before",
    right = study ? "Finishes" : "After";
  return (
    <div className={s.comparison}>
      <Image
        src={after}
        fill
        sizes="(max-width:800px) 90vw, 650px"
        alt={right + " view of the building"}
      />
      <Image
        src={before}
        fill
        sizes="(max-width:800px) 90vw, 650px"
        alt={left + " view of the building"}
        style={{ clipPath: "inset(0 " + (100 - value) + "% 0 0)" }}
      />
      <span>{left}</span>
      <span>{right}</span>
      <i style={{ left: value + "%" }}>
        <LuChevronsLeftRight />
      </i>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={"Compare " + left + " and " + right}
        aria-valuetext={value + "% " + left}
        onChange={(e) => set(Number(e.target.value))}
      />
    </div>
  );
}
export function Film({
  src,
  poster,
  captions,
}: {
  src: string;
  poster: string;
  captions: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="button primary"
        onClick={() => {
          ref.current?.showModal();
          void ref.current
            ?.querySelector("video")
            ?.play()
            .catch(() => {});
        }}
      >
        Watch site film ↗
      </button>
      <dialog
        ref={ref}
        className={s.film}
        onClose={() => ref.current?.querySelector("video")?.pause()}
        aria-label="Construction film"
      >
        <button onClick={() => ref.current?.close()}>Close ×</button>
        <video controls playsInline preload="none" src={src} poster={poster}>
          <track kind="captions" src={captions} srcLang="en" default />
        </video>
      </dialog>
    </>
  );
}
