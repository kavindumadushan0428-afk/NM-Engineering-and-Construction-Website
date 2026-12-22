"use client";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuMoveHorizontal,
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
  const [status, setStatus] = useState<ProjectStatus | "All">("All");
  const filters = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const bar = filters.current!;
    const selected = bar.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!selected) return;
    const align = () => {
      bar.style.setProperty("--pill-x", selected.offsetLeft + "px");
      bar.style.setProperty("--pill-width", selected.offsetWidth + "px");
      bar.dataset.aligned = "true";
    };
    align();
    const resize = new ResizeObserver(align);
    resize.observe(bar);
    resize.observe(selected);
    return () => resize.disconnect();
  }, [status]);
  const switching = useRef<Animation | null>(null);
  function changeStatus(next: ProjectStatus | "All") {
    switching.current?.cancel();
    if (next === status) return;
    const gallery = filters.current?.parentElement?.querySelector(
      "[data-project-list]",
    );
    if (!gallery || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStatus(next);
      return;
    }
    const fade = gallery.animate(
      [
        { opacity: 1, translate: "0 0" },
        { opacity: 0, translate: "0 -8px" },
      ],
      { duration: 150, easing: "ease-in", fill: "forwards" },
    );
    switching.current = fade;
    fade.onfinish = () => {
      if (switching.current !== fade) return;
      switching.current = null;
      setStatus(next);
    };
  }
  const matching =
    status === "All" ? projects : projects.filter((p) => p.status === status);
  return (
    <>
      <div
        className={s.pills}
        ref={filters}
        data-scroll-reveal=""
        role="group"
        aria-label="Filter projects by status"
      >
        <button
          type="button"
          aria-pressed={status === "All"}
          onClick={() => changeStatus("All")}
        >
          All
        </button>
        {projectStatuses.map((name) => {
          const Icon = name === "Completed" ? LuCircleCheck : LuHardHat;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={status === name}
              onClick={() => changeStatus(name)}
            >
              <Icon aria-hidden="true" />
              {name}
            </button>
          );
        })}
      </div>
      {matching.some((project) => project.sample) && (
        <p className={s.notice}>
          Design studies only. Both status filters show sample projects.
        </p>
      )}
      <div role="status" className={matching.length ? "sr-only" : s.notice}>
        {matching.length
          ? `Showing ${status.toLowerCase()} projects`
          : status === "Completed"
            ? "Photos and details of completed projects are coming soon."
            : "Site photos and progress updates are coming soon."}
      </div>
      {matching.length > 0 && <Gallery key={status} list={matching} preview />}
      {((!preview && projects.some((project) => !project.sample)) ||
        projects.length === 0) && <Illustrations preview={preview} />}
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
  const [active, setActive] = useState(0);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);
  const rotate = (direction: number) =>
    setActive((i) => (i + direction + list.length) % list.length);
  const [index, select] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tile = useRef<HTMLButtonElement>(null);
  const slide = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = index === null ? null : list[index];
  useLayoutEffect(() => {
    const modal = dialog.current!;
    const imageArea = slide.current;
    const source = tile.current;
    if (!source || !imageArea || modal.open || index === null) return;
    const box = (source.querySelector("img") ?? source).getBoundingClientRect();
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
  const closing = useRef<Animation | null>(null);
  function dismiss() {
    const viewer = dialog.current;
    if (!viewer?.open || closing.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      viewer.close();
      return;
    }
    viewer.dataset.exiting = "";
    const source = tile.current?.querySelector("img")?.getBoundingClientRect();
    const visible =
      source &&
      source.top < innerHeight &&
      source.bottom > 0 &&
      source.right > 0 &&
      source.left < innerWidth;
    const exit = viewer.animate(
      [
        { opacity: 1, clipPath: "inset(0px round 0px)" },
        {
          opacity: 0,
          clipPath: visible
            ? `inset(${source.top}px ${innerWidth - source.right}px ${innerHeight - source.bottom}px ${source.left}px round 16px)`
            : "inset(5% round 16px)",
        },
      ],
      { duration: 290, easing: "cubic-bezier(.5,0,.25,1)" },
    );
    closing.current = exit;
    exit.onfinish = () => {
      delete viewer.dataset.exiting;
      closing.current = null;
      viewer.close();
    };
  }
  function move(direction: number) {
    select((i) =>
      i === null ? null : (i + direction + list.length) % list.length,
    );
  }
  return (
    <>
      {preview ? (
        <ProjectStrip
          list={list}
          onOpen={(i, button) => {
            tile.current = button;
            select(i);
          }}
        />
      ) : (
        <div
          className={s.carousel}
          data-project-list=""
          data-scroll-reveal=""
          role="region"
          aria-label="Rotating project gallery"
          onKeyDown={(event) => {
            if (
              list.length < 2 ||
              !["ArrowLeft", "ArrowRight"].includes(event.key)
            )
              return;
            event.preventDefault();
            rotate(event.key === "ArrowRight" ? 1 : -1);
            if ((event.target as HTMLElement).matches("[data-gallery-tile]")) {
              const region = event.currentTarget;
              requestAnimationFrame(() =>
                region
                  .querySelector<HTMLButtonElement>(
                    '[data-gallery-tile][aria-current="true"]',
                  )
                  ?.focus({ preventScroll: true }),
              );
            }
          }}
        >
          {list.length > 1 && (
            <div className={s.hint} aria-hidden="true">
              <LuMoveHorizontal />
              <span>Drag to rotate</span>
              <span>Swipe to rotate</span>
            </div>
          )}
          <div
            ref={track}
            className={s.carouselTrack}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0 || list.length < 2) return;
              swiped.current = false;
              drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            }}
            onPointerMove={(e) => {
              const origin = drag.current;
              if (!origin || origin.id !== e.pointerId) return;
              const dx = e.clientX - origin.x;
              if (
                Math.abs(dx) < 9 ||
                Math.abs(dx) < Math.abs(e.clientY - origin.y)
              )
                return;
              if (!swiped.current) {
                e.currentTarget.setPointerCapture(e.pointerId);
                swiped.current = true;
              }
              e.currentTarget.style.setProperty(
                "--drag",
                Math.max(-60, Math.min(60, dx * 0.45)) + "px",
              );
            }}
            onPointerUp={(e) => {
              const origin = drag.current;
              if (!origin || origin.id !== e.pointerId) return;
              const dx = e.clientX - origin.x;
              if (Math.abs(dx) > Math.max(38, Math.abs(origin.y - e.clientY))) {
                swiped.current = true;
                rotate(dx < 0 ? 1 : -1);
              }
              drag.current = null;
              e.currentTarget.style.removeProperty("--drag");
            }}
            onPointerCancel={(e) => {
              drag.current = null;
              e.currentTarget.style.removeProperty("--drag");
            }}
            onPointerLeave={() => {
              drag.current = null;
            }}
          >
            {list.map((p, i) => {
              const half = Math.floor(list.length / 2);
              const offset =
                ((i - active + half + list.length) % list.length) - half;
              return (
                <article
                  key={p.id}
                  id={("status" in p ? "project-" : "illustration-") + p.id}
                  className={s.carouselCard}
                  style={{
                    transform: `translateX(${offset * 107}%) translateZ(${-Math.abs(offset) * 100}px) rotateY(${-offset * 23}deg)`,
                    zIndex: 10 - Math.abs(offset),
                    visibility: Math.abs(offset) > 1 ? "hidden" : "visible",
                  }}
                >
                  <button
                    type="button"
                    className={s.tile}
                    data-gallery-tile=""
                    aria-current={i === active ? "true" : undefined}
                    aria-label={"Enlarge " + p.title}
                    onClick={(event) => {
                      if (swiped.current && event.detail !== 0) return;
                      setActive(i);
                      tile.current = event.currentTarget;
                      select(i);
                    }}
                  >
                    <Image
                      src={p.image}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 150vw, (max-width: 1280px) 72vw, 900px"
                      alt={p.alt}
                    />
                    <span>
                      <LuExpand aria-hidden="true" />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
          <div className={s.carouselCaption} aria-live="polite">
            <h3 key={list[active].id}>{list[active].title}</h3>
            {!preview && <p>{list[active].description}</p>}
          </div>
          {list.length > 1 && (
            <div className={s.carouselControls}>
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => rotate(-1)}
              >
                <LuChevronLeft />
              </button>
              <span>
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(list.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => rotate(1)}
              >
                <LuChevronRight />
              </button>
            </div>
          )}
        </div>
      )}
      <dialog
        className={s.dialog}
        aria-label="Image viewer"
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
        onClose={() => {
          if (!preview && index !== null) {
            setActive(index);
            track.current
              ?.querySelectorAll<HTMLButtonElement>("[data-gallery-tile]")
              [index]?.focus({ preventScroll: true });
          }
          select(null);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dismiss();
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
                {"sample" in current && current.sample
                  ? "Sample imagery"
                  : "status" in current
                    ? current.status + " project"
                    : "Design illustration"}
                &nbsp; {index + 1} / {list.length}
              </span>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={dismiss}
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
              {current.description}{" "}
              {"status" in current && (
                <Link
                  href={"/projects/" + current.id}
                  onClick={() => dialog.current?.close()}
                >
                  View details ↗
                </Link>
              )}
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

function ProjectStrip({
  list,
  onOpen,
}: {
  list: GalleryItem[];
  onOpen: (index: number, button: HTMLButtonElement) => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [limits, setLimits] = useState({ start: true, end: false });
  useLayoutEffect(() => {
    const el = rail.current!;
    function update() {
      const start = el.scrollLeft < 2,
        end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setLimits((old) =>
        old.start === start && old.end === end ? old : { start, end },
      );
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update);
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  function step(delta: number) {
    const el = rail.current!;
    if (el.children.length < 2) return;
    const distance =
      el.children[1]?.getBoundingClientRect().left -
      el.children[0].getBoundingClientRect().left;
    el.scrollBy({
      left: delta * distance,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <div
      className={s.strip}
      data-project-list=""
      data-scroll-reveal=""
      role="region"
      aria-label="Project gallery"
    >
      <button
        className={s.prev}
        aria-label="Previous project"
        disabled={limits.start}
        onClick={() => step(-1)}
      >
        <LuChevronLeft />
      </button>
      <div
        ref={rail}
        className={s.rail}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const target = (e.target as HTMLElement).closest("article");
          if (!target) return;
          const sibling =
            e.key === "ArrowRight"
              ? target.nextElementSibling
              : target.previousElementSibling;
          sibling?.querySelector("button")?.focus();
        }}
      >
        {list.map((item, i) => (
          <article key={item.id} className={s.portrait}>
            <button
              className={s.enlarge}
              aria-label={"Enlarge " + item.title}
              onClick={(e) => onOpen(i, e.currentTarget)}
            >
              <span className={s.frame}>
                <Image
                  fill
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width:600px) 150vw, (max-width:960px) 80vw, 760px"
                  draggable={false}
                />
                <span>
                  <LuExpand aria-hidden="true" />
                </span>
              </span>
            </button>
            {"status" in item ? (
              <Link href={"/projects/" + item.id}>
                <strong>{item.title} ↗</strong>
              </Link>
            ) : (
              <strong>{item.title}</strong>
            )}
            <small>
              {"sample" in item && item.sample
                ? "Design study"
                : "status" in item
                  ? item.status
                  : "Illustration"}{" "}
              · {item.service.replaceAll("-", " ")}
            </small>
            {"status" in item && !item.sample && (
              <small>
                {[item.location, item.area, item.year, item.storeys]
                  .filter(Boolean)
                  .join(" · ")}
              </small>
            )}
          </article>
        ))}
      </div>
      <button
        className={s.next}
        aria-label="Next project"
        disabled={limits.end}
        onClick={() => step(1)}
      >
        <LuChevronRight />
      </button>
    </div>
  );
}
