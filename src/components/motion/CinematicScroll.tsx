"use client";

import { useEffect } from "react";

/** Adds no layout nodes. Every animation belongs to this route's media context. */
export default function CinematicScroll() {
  useEffect(() => {
    let disposed = false;
    let initialized = false;
    let release: (() => void) | undefined;
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");

    async function initialize() {
      if (disposed || initialized || !preference.matches) return;
      const main = document.querySelector<HTMLElement>("main#main-content");
      if (!main || main.getBoundingClientRect().height === 0) return;
      if (
        !main.querySelector(
          "[data-scroll-reveal], [data-architecture-hero], .page-hero",
        )
      )
        return;
      initialized = true;
      observer?.disconnect();
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();

        let refreshFrame = 0;
        const refresh = () => {
          cancelAnimationFrame(refreshFrame);
          refreshFrame = requestAnimationFrame(() => {
            if (!disposed) ScrollTrigger.refresh(true);
          });
        };
        // Revert inline styles/triggers when the route or motion preference changes.
        release = () => {
          cancelAnimationFrame(refreshFrame);
          media.revert();
        };
        media.add(
          {
            desktop: "(min-width: 1024px)",
            compact: "(max-width: 1023px)",
            reduced: "(prefers-reduced-motion: reduce)",
          },
          (context) => {
            if (context.conditions?.reduced) return;
            const desktop = Boolean(context.conditions?.desktop);
            const reveals = new Map<HTMLElement, gsap.core.Tween>();
            const candidates =
              CSS.supports("animation-timeline: view()") &&
              CSS.supports("animation-range: entry 0% exit 100%")
                ? []
                : main.querySelectorAll<HTMLElement>(
                    "[data-scroll-reveal], .section-top, .scope-list > div, .values-list > div",
                  );
            candidates.forEach((element) => {
              // Animate an existing wrapper only once, never a nested copy.
              if (element.parentElement?.closest("[data-scroll-reveal]"))
                return;
              const delay = Math.min(
                Number(element.dataset.revealDelay) || 0,
                0.28,
              );
              const tween = gsap.fromTo(
                element,
                { opacity: 0, y: desktop ? 18 : 8 },
                {
                  opacity: 1,
                  y: 0,
                  duration: desktop ? 0.85 : 0.55,
                  delay,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: element,
                    start: "top bottom",
                    end: "bottom top",
                    toggleActions: "play reverse play reverse",
                  },
                },
              );
              reveals.set(element, tween);
            });
            const revealFocused = (event: FocusEvent) => {
              if (!(event.target instanceof Node)) return;
              for (const [element, tween] of reveals) {
                if (element.contains(event.target)) {
                  tween.progress(1).pause();
                  tween.scrollTrigger?.kill();
                }
              }
            };
            main.addEventListener("focusin", revealFocused);

            main
              .querySelectorAll<HTMLElement>("[data-count]")
              .forEach((node) => {
                const total = Number(node.dataset.count);
                const counter = { value: 0 };
                gsap.to(counter, {
                  value: total,
                  duration: 1.1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: node,
                    start: "top 93%",
                    once: true,
                  },
                  onUpdate() {
                    node.textContent = String(Math.round(counter.value));
                  },
                });
              });
            main
              .querySelectorAll<HTMLElement>("[data-sequence]")
              .forEach((group) => {
                const items = group.querySelectorAll(":scope > *");
                gsap.from(items, {
                  y: desktop ? 26 : 12,
                  opacity: 0,
                  duration: 0.67,
                  stagger: 0.085,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                  scrollTrigger: {
                    trigger: group,
                    start: "top 96%",
                    once: true,
                  },
                });
              });
            let resize: ResizeObserver | undefined;
            const hero = main.querySelector<HTMLElement>(
              "[data-architecture-hero]",
            );
            if (hero) {
              const panel = hero.firstElementChild;
              if (panel && desktop) {
                gsap.fromTo(
                  panel,
                  { clipPath: "inset(0% 0% 0% round 0px)" },
                  {
                    clipPath: "inset(0% 4% 3% round 28px)",
                    ease: "none",
                    scrollTrigger: {
                      trigger: hero,
                      start: "top top",
                      end: "65% top",
                      scrub: 0.45,
                    },
                  },
                );
              }
              const panorama = hero.querySelectorAll("[data-panorama]");
              const copy = hero.querySelectorAll("[data-hero-copy]");
              const heroParallax = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.6,
                },
              });
              // Moving the outer frame keeps the slide mask and slow zoom independent.
              if (panorama) {
                heroParallax.fromTo(
                  panorama,
                  { scale: 1, yPercent: 0 },
                  { scale: desktop ? 1.16 : 1.08, yPercent: desktop ? 7 : 3 },
                  0,
                );
              }
              if (copy) {
                heroParallax.fromTo(
                  copy,
                  { y: 0 },
                  { y: desktop ? -38 : -16 },
                  0,
                );
              }
              const size = new ResizeObserver(refresh);
              size.observe(main);
              resize = size;
            }
            main
              .querySelectorAll<HTMLElement>("[data-service-image]")
              .forEach((image) => {
                gsap.from(image, {
                  clipPath: "inset(0 0 20% 0)",
                  duration: 0.85,
                  ease: "power3.out",
                  clearProps: "clipPath",
                  scrollTrigger: {
                    trigger: image,
                    start: "top 96%",
                    once: true,
                  },
                });
              });
            if (desktop) {
              // Move whole frames: image size, object-fit and crop stay untouched.
              main
                .querySelectorAll<HTMLElement>(
                  ".hero-image, .page-hero-visual, .service-panorama",
                )
                .forEach((frame) => {
                  const hero = frame.matches(".hero-image, .page-hero-visual");
                  gsap.to(frame, {
                    y: hero ? -12 : -8,
                    ease: "none",
                    scrollTrigger: {
                      trigger: hero ? frame.parentElement : frame,
                      start: hero ? "top top" : "top 90%",
                      end: "bottom top",
                      scrub: 0.65,
                      invalidateOnRefresh: true,
                    },
                  });
                });
            }
            return () => {
              resize?.disconnect();
              main.removeEventListener("focusin", revealFocused);
            };
          },
          main,
        );
        void document.fonts.ready.then(() => {
          if (!disposed) refresh();
        });
      } catch {
        // A failed optional motion chunk must never hide page content.
        release?.();
      }
    }

    const start = () => {
      if (
        window.scrollY === 0 &&
        document.querySelector("[data-architecture-hero]")
      )
        return;
      void initialize();
    };
    const observer = new MutationObserver(start);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", start, { once: true, passive: true });
    preference.addEventListener("change", start);
    start();
    return () => {
      disposed = true;
      observer?.disconnect();
      window.removeEventListener("scroll", start);
      preference.removeEventListener("change", start);
      release?.();
    };
  }, []);
  return null;
}
