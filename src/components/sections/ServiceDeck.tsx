"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { LuArrowUpRight, LuPlus } from "react-icons/lu";
import { services } from "@/lib/data";
import ServiceIcon from "../ui/ServiceIcon";
import s from "./deck.module.css";

export default function ServiceDeck() {
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const [collapsed, collapse] = useState(false);
  useEffect(() => {
    const desktop = matchMedia("(min-width:961px)");
    const restore = () => {
      if (desktop.matches) collapse(false);
    };
    desktop.addEventListener("change", restore);
    return () => desktop.removeEventListener("change", restore);
  }, []);
  const [active, setActive] = useState(0);
  return (
    <div className={s.deck} data-scroll-reveal="">
      {services.map((service, index) => {
        const open = active === index && !collapsed;
        return (
          <article
            key={service.slug}
            data-open={open}
            onPointerLeave={() => window.clearTimeout(timer.current)}
            onPointerEnter={(event) => {
              if (
                event.pointerType === "mouse" &&
                matchMedia("(min-width: 961px) and (hover:hover)").matches &&
                !event.currentTarget.parentElement?.querySelector(
                  ":focus-visible",
                )
              )
                timer.current = window.setTimeout(() => setActive(index), 180);
            }}
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={service.slug}
                onClick={(event) => {
                  window.clearTimeout(timer.current);
                  if (open) {
                    if (matchMedia("(max-width:960px)").matches) collapse(true);
                    else
                      event.currentTarget
                        .closest("article")
                        ?.querySelector("a")
                        ?.focus();
                    return;
                  }
                  collapse(false);
                  const card = event.currentTarget.closest("article");
                  setActive(index);
                  if (matchMedia("(max-width:960px)").matches) {
                    requestAnimationFrame(() => {
                      if (
                        card &&
                        (card.getBoundingClientRect().top < 86 ||
                          card.getBoundingClientRect().bottom > innerHeight)
                      ) {
                        card.scrollIntoView({
                          block: "start",
                          behavior: matchMedia(
                            "(prefers-reduced-motion:reduce)",
                          ).matches
                            ? "instant"
                            : "smooth",
                        });
                      }
                    });
                  }
                }}
              >
                <ServiceIcon slug={service.slug} />
                <span>{service.title}</span>
                <LuPlus aria-hidden="true" />
              </button>
            </h3>
            <div className={s.content} id={service.slug} hidden={!open}>
              <div className={s.photo}>
                <Image
                  fill
                  sizes="(max-width:960px) 90vw, 620px"
                  src={service.image}
                  alt={service.alt}
                />
              </div>
              <div className={s.copy}>
                <strong>{service.title}</strong>
                <p>{service.shortDesc}</p>
                <Link
                  aria-label={"Explore service – " + service.title}
                  href={"/services/" + service.slug}
                >
                  Explore service <LuArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
