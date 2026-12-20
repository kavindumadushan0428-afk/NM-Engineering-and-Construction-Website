"use client";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuCircleCheck,
  LuChevronLeft,
  LuChevronRight,
  LuExpand,
  LuHardHat,
  LuX,
} from "react-icons/lu";
import { designStudies } from "@/lib/data";
import {
  projects,
  projectStatuses,
  type Project,
  type ProjectStatus,
} from "@/lib/projects";
import s from "./gallery.module.css";

const categories = ["All", ...new Set(designStudies.map((p) => p.category))];
type GalleryItem = Project | (typeof designStudies)[number];

export default function PortfolioCatalog({
  preview = false,
}: {
  preview?: boolean;
}) {
  const [status, setStatus] = useState<ProjectStatus>(
    () =>
      projectStatuses.find((name) => projects.some((p) => p.status === name)) ??
      "Completed",
  );
  const matching = projects.filter((p) => p.status === status);
  return (
    <>
      <div
        className={s.statuses}
        role="group"
        aria-label="Filter projects by status"
      >
        {projectStatuses.map((name) => {
          const Icon = name === "Completed" ? LuCircleCheck : LuHardHat;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={status === name}
              onClick={() => setStatus(name)}
            >
              <Icon aria-hidden="true" />
              {name} Projects
            </button>
          );
        })}
      </div>
      <div role="status" className={matching.length ? "sr-only" : s.notice}>
        {matching.length
          ? `Showing ${status.toLowerCase()} projects`
          : status === "Completed"
            ? "Photos and details of completed projects are coming soon."
            : "Site photos and progress updates are coming soon."}
      </div>
      {matching.length > 0 && (
        <Gallery
          key={status}
          list={preview ? matching.slice(0, 3) : matching}
          preview={preview}
        />
      )}
      {(!preview || projects.length === 0) && (
        <Illustrations preview={preview} />
      )}
    </>
  );
}

function Illustrations({ preview }: { preview: boolean }) {
  const [category, filter] = useState("All");
  const list = preview
    ? [designStudies[0], designStudies[5], designStudies[4]]
    : category === "All"
      ? designStudies
      : designStudies.filter((p) => p.category === category);
  return (
    <section className={s.studies} aria-label="Design illustrations">
      {preview ? (
        <h3>Design illustrations</h3>
      ) : (
        <div className="section-top">
          <h2 className="section-heading">Design illustrations.</h2>
          <p className="body-copy">
            These renderings show ideas for homes, gardens and interiors. They
            are separate from our client portfolio.
          </p>
        </div>
      )}
      {!preview && (
        <div
          className={s.filters}
          role="group"
          aria-label="Filter illustrations"
        >
          {categories.map((c) => (
            <button
              type="button"
              key={c}
              aria-pressed={c === category}
              onClick={() => filter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <Gallery key={category} list={list} preview={preview} />
    </section>
  );
}

function Gallery({ list, preview }: { list: GalleryItem[]; preview: boolean }) {
  const [index, select] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tile = useRef<HTMLButtonElement>(null);
  const slide = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = index === null ? null : list[index];
  useLayoutEffect(() => {
    const modal = dialog.current!;
    const imageArea = slide.current;
    const source = tile.current;
    if (!source || !imageArea || modal.open || index === null) return;
    const box = source.getBoundingClientRect();
    modal.style.setProperty(
      "--origin",
      `inset(${box.top}px ${innerWidth - box.right}px ${innerHeight - box.bottom}px ${box.left}px round 8px)`,
    );
    modal.showModal();
    modal.scrollTop = 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const thumb = source.querySelector("img")!;
    const target = imageArea.getBoundingClientRect();
    const dx = box.left + box.width / 2 - target.left - target.width / 2;
    const dy = box.top + box.height / 2 - target.top - target.height / 2;
    // Match the cover crop on the tile to the contained image in the viewer.
    const aspect =
      thumb.naturalWidth / thumb.naturalHeight || box.width / box.height;
    const scale =
      Math.max(box.width / aspect, box.height) /
      Math.min(target.width / aspect, target.height);
    imageArea.animate(
      [
        { transform: `translate(${dx}px,${dy}px) scale(${scale})` },
        { transform: "none" },
      ],
      { duration: 560, easing: "cubic-bezier(.22,1,.36,1)" },
    );
  }, [index]);
  function move(direction: number) {
    select((i) =>
      i === null ? null : (i + direction + list.length) % list.length,
    );
  }
  return (
    <>
      <div className={preview ? s.preview : s.catalog}>
        {list.map((p, i) => (
          <article
            key={p.id}
            id={("status" in p ? "project-" : "illustration-") + p.id}
          >
            <button
              type="button"
              className={s.tile}
              data-gallery-tile=""
              aria-label={"Enlarge " + p.title}
              onClick={(event) => {
                tile.current = event.currentTarget;
                select(i);
              }}
            >
              <Image
                src={p.image}
                fill
                sizes={
                  preview
                    ? "(max-width:640px) 91vw, 326px"
                    : "(max-width:640px) 91vw, 504px"
                }
                alt={p.alt}
              />
              <span>
                {p.title} <LuExpand aria-hidden="true" />
              </span>
            </button>
            {!preview && (
              <>
                <p>
                  {"location" in p && p.location && (
                    <strong>{p.location} · </strong>
                  )}
                  {p.description}
                </p>
                <Link href={"/book-consultation?service=" + p.service}>
                  Discuss a similar project{" "}
                  <LuArrowUpRight aria-hidden="true" />
                </Link>
              </>
            )}
          </article>
        ))}
      </div>
      <dialog
        className={s.dialog}
        aria-label="Image viewer"
        ref={dialog}
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {current && index !== null && (
          <div className={s.inner}>
            <div className={s.toolbar}>
              <span>
                {"status" in current
                  ? current.status + " project"
                  : "Design illustration"}
                &nbsp; {index + 1} / {list.length}
              </span>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => dialog.current?.close()}
              >
                <LuX />
              </button>
            </div>
            <div
              ref={slide}
              className={s.slide}
              onTouchStart={(e) => {
                const t = e.touches[0];
                start.current =
                  e.touches.length === 1
                    ? { x: t.clientX, y: t.clientY }
                    : null;
              }}
              onTouchEnd={(e) => {
                const from = start.current;
                start.current = null;
                if (!from) return;
                const t = e.changedTouches[0];
                const dx = t.clientX - from.x;
                if (Math.abs(dx) > Math.max(44, Math.abs(t.clientY - from.y)))
                  move(dx < 0 ? 1 : -1);
              }}
            >
              <Image
                key={current.id}
                src={current.image}
                fill
                sizes="(max-width:1440px) 100vw, 1440px"
                loading="eager"
                alt={current.alt}
              />
            </div>
            <div className={s.toolbar}>
              <h3 aria-live="polite">{current.title}</h3>
              {list.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => move(-1)}
                  >
                    <LuChevronLeft />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => move(1)}
                  >
                    <LuChevronRight />
                  </button>
                </>
              )}
            </div>
            <p>
              {"location" in current && current.location && (
                <strong>{current.location} · </strong>
              )}
              {current.description}
            </p>
            <Link
              href={"/book-consultation?service=" + current.service}
              onClick={() => dialog.current?.close()}
            >
              Discuss a similar project <LuArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </dialog>
    </>
  );
}
