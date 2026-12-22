"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import StartProject from "@/components/ui/StartProject";
import ServiceIcon from "@/components/ui/ServiceIcon";
import Arrow from "@/components/ui/Arrow";
import { LuChevronDown, LuX } from "react-icons/lu";
import { services } from "@/lib/data";
import { company } from "@/lib/site";
import { FaWhatsapp } from "react-icons/fa6";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const consultation = useRef<HTMLDialogElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  useEffect(() => {
    consultation.current?.close();
    chat.current?.hidePopover?.();
  }, [pathname]);
  const nav = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("/");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [serviceMenu, setServiceMenu] = useState<"closed" | "hover" | "open">(
    "closed",
  );
  const servicesOpen = serviceMenu !== "closed";

  useEffect(() => {
    const sections =
      pathname === "/"
        ? Array.from(
            document.querySelectorAll<HTMLElement>("main > section[id]"),
          )
        : [];
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const focused = sections.find((block) => {
        const box = block.getBoundingClientRect();
        return box.top <= innerHeight * 0.35 && box.bottom > innerHeight * 0.35;
      });
      const id = focused?.id;
      setSection(
        id === "process"
          ? "/"
          : id === "inquiry" || id === "questions"
            ? "/contact"
            : id
              ? "/" + id
              : "/",
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const mq = matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (mq.matches) dialog.current?.close();
    };
    mq.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = old;
      mq.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const close = () => {
    if (!dialog.current || isClosing) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setIsClosing(true);
    document.body.style.overflow = "";

    if (prefersReducedMotion) {
      dialog.current?.close();
      setOpen(false);
      setIsClosing(false);
      return;
    }

    setTimeout(() => {
      dialog.current?.close();
      setOpen(false);
      setIsClosing(false);
    }, 240);
  };

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setServiceMenu("closed");
    const isCurrentPage = pathname === href;

    if (open) {
      close();
    }

    if (isCurrentPage && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      if (location.hash)
        history.replaceState(history.state, "", pathname + location.search);
      requestAnimationFrame(() => {
        scrollToTop();
      });
    }
  };

  useEffect(() => {
    const bar = nav.current;
    if (!bar) return;
    const align = () => {
      const item = bar.querySelector<HTMLElement>(
        ".nav-link[aria-current]",
      )?.parentElement;
      bar.style.setProperty(
        "--marker-position",
        (item?.offsetLeft ?? 0) + "px",
      );
      bar.style.setProperty("--marker-width", (item?.offsetWidth ?? 0) + "px");
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [section, pathname]);
  const active = (href: string) =>
    pathname === "/"
      ? href === section
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className={"site-header " + (scrolled ? "is-scrolled" : "")}>
        <nav className="nav-shell" aria-label="Main navigation">
          <Link
            href="/"
            className="brand"
            aria-label="N&M Engineering — home"
            onClick={(e) => handleNavClick(e, "/")}
          >
            <span className="brand-mark">
              <Image
                src="/Image/Logo/nm-logo-web.png"
                alt="N&M Engineering Services"
                width={420}
                height={269}
                className="brand-logo"
                loading="eager"
                sizes="58px"
              />
            </span>
            <span className="brand-type" aria-hidden="true">
              Engineering
              <br />
              Services
            </span>
          </Link>

          <div ref={nav} className="desktop-nav">
            {links.map((link) => (
              <div
                key={link.href}
                className="nav-item"
                onPointerEnter={(event) => {
                  if (
                    link.href === "/services" &&
                    event.pointerType === "mouse" &&
                    !servicesOpen
                  )
                    setServiceMenu("hover");
                }}
                onMouseLeave={() => setServiceMenu("closed")}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setServiceMenu("closed");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setServiceMenu("closed");
                    e.currentTarget.querySelector("button")?.focus();
                  }
                }}
              >
                <Link
                  prefetch={false}
                  href={link.href}
                  className="nav-link"
                  aria-current={
                    active(link.href)
                      ? pathname === "/" && link.href !== "/"
                        ? "location"
                        : "page"
                      : undefined
                  }
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </Link>
                {link.href === "/services" && (
                  <>
                    <button
                      type="button"
                      className="services-toggle"
                      aria-label="Service links"
                      aria-expanded={servicesOpen}
                      aria-controls="service-links"
                      onClick={() =>
                        setServiceMenu((mode) =>
                          mode === "open" ? "closed" : "open",
                        )
                      }
                    >
                      <LuChevronDown
                        size={12}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id="service-links"
                      className="service-menu"
                      data-open={servicesOpen}
                    >
                      {services.map((s) => (
                        <Link
                          href={"/services/" + s.slug}
                          key={s.slug}
                          onClick={(e) =>
                            handleNavClick(e, "/services/" + s.slug)
                          }
                        >
                          <Image
                            src={s.image}
                            alt=""
                            width={76}
                            height={58}
                            sizes="76px"
                          />
                          <span>{s.title}</span>
                          <Arrow size={15} diagonal />
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="nav-actions">
            <StartProject className="nav-cta" />
            <ChatButton docked />
            <button
              type="button"
              ref={trigger}
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => {
                dialog.current?.showModal();
                setOpen(true);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>

        <dialog
          ref={dialog}
          id="mobile-navigation"
          className="mobile-menu"
          data-closing={isClosing ? "true" : undefined}
          aria-labelledby="menu-title"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onClose={() => {
            setOpen(false);
            setIsClosing(false);
            document.body.style.overflow = "";
            trigger.current?.focus();
          }}
          onClick={(e) => {
            if (e.target === dialog.current) {
              const rect = dialog.current.getBoundingClientRect();
              const isInDialog =
                rect.top <= e.clientY &&
                e.clientY <= rect.top + rect.height &&
                rect.left <= e.clientX &&
                e.clientX <= rect.left + rect.width;
              if (!isInDialog) close();
            }
          }}
        >
          <div className="mobile-menu-top">
            <span id="menu-title" className="eyebrow">
              Explore N&M
            </span>
            <button
              type="button"
              className="close-button"
              onClick={close}
              aria-label="Close navigation menu"
            >
              <LuX size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-menu-nav" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                prefetch={false}
                href={link.href}
                className="mobile-nav-link"
                aria-current={
                  active(link.href)
                    ? pathname === "/" && link.href !== "/"
                      ? "location"
                      : "page"
                    : undefined
                }
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <span>{link.label}</span>
                {active(link.href) && (
                  <span className="mobile-active-dot" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>
          <a href={company.phoneHref} className="mobile-menu-cta">
            Call {company.phone} <Arrow diagonal size={14} />
          </a>
          <p className="mobile-menu-note">Rambukkana · Kegalle · Sri Lanka</p>
        </dialog>
      </header>
      <dialog
        id="consultation-picker"
        ref={consultation}
        className="consultation-picker"
        aria-labelledby="consult-title"
        onClick={(event) => {
          if (event.target === consultation.current)
            consultation.current.close();
        }}
      >
        <div>
          <button
            type="button"
            aria-label="Close consultation"
            onClick={() => consultation.current?.close()}
          >
            <LuX />
          </button>
          <p className="eyebrow">Request a consultation</p>
          <h2 id="consult-title" className="section-heading">
            What are you planning?
          </h2>
          {services.map((service) => (
            <Link
              key={service.slug}
              href={"/book-consultation?service=" + service.slug}
              prefetch={false}
              onNavigate={() => consultation.current?.close()}
            >
              <ServiceIcon slug={service.slug} size={20} />
              {service.title}
              <Arrow diagonal size={16} />
            </Link>
          ))}
          <Link
            href="/book-consultation?service=undecided"
            onNavigate={() => consultation.current?.close()}
          >
            Help me choose <Arrow size={16} />
          </Link>
        </div>
      </dialog>
      <ChatButton />
      <div
        id="whatsapp-panel"
        className="chat-panel"
        ref={chat}
        popover="auto"
        role="dialog"
        aria-label="WhatsApp"
      >
        <button
          type="button"
          popoverTarget="whatsapp-panel"
          popoverTargetAction="hide"
          aria-label="Close WhatsApp"
        >
          <LuX />
        </button>
        <strong>{company.name}</strong>
        <p>{company.phone}</p>
        <a
          className="button primary"
          href={company.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => chat.current?.hidePopover()}
        >
          <FaWhatsapp size={20} aria-hidden="true" /> Chat on WhatsApp
        </a>
      </div>
    </>
  );
}

function ChatButton({ docked = false }: { docked?: boolean }) {
  const style = docked ? "nav-chat" : "floating-chat";
  return (
    <>
      <button
        type="button"
        popoverTarget="whatsapp-panel"
        className={style}
        aria-label="WhatsApp contact options"
      >
        <FaWhatsapp aria-hidden="true" />
        {!docked && <span>WhatsApp</span>}
      </button>
      <a
        className={style + " chat-fallback"}
        href={company.whatsapp}
        aria-label="Message N&M on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </>
  );
}
