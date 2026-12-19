"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LuX } from "react-icons/lu";
import Arrow from "@/components/ui/Arrow";

export const VR_COMING_SOON_EVENT = "nm:open-vr-coming-soon";

export function openVRComingSoon() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(VR_COMING_SOON_EVENT));
  }
}

export default function VRComingSoonModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  const showModal = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) return;
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialog.showModal();
    setOpen(true);
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    setOpen(false);
  };

  useEffect(() => {
    const onCustomEvent = () => showModal();

    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>(
        'a[href="/vr-experience"], [data-vr-coming-soon]',
      );
      if (!anchor) return;

      e.preventDefault();
      e.stopPropagation();

      // Close mobile nav dialog immediately if this link was inside it
      const parentDialog = anchor.closest("dialog");
      if (parentDialog && parentDialog !== dialogRef.current && parentDialog.open) {
        parentDialog.close();
      }

      showModal();
    };

    window.addEventListener(VR_COMING_SOON_EVENT, onCustomEvent);
    document.addEventListener("click", onDocumentClick, true);
    return () => {
      window.removeEventListener(VR_COMING_SOON_EVENT, onCustomEvent);
      document.removeEventListener("click", onDocumentClick, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="vr-modal"
      aria-labelledby="vr-modal-title"
      aria-describedby="vr-modal-desc"
      onCancel={(e) => {
        e.preventDefault();
        closeModal();
      }}
      onClose={() => {
        setOpen(false);
        document.body.style.overflow = "";
        lastFocusedRef.current?.focus();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          closeModal();
        }
      }}
    >
      <div className="vr-modal-card">
        <div className="vr-modal-media">
          <Image
            src="/Image/VR-Ecperience/vr-teaser.webp"
            alt="Preview of N&M Engineering's upcoming VR Experience"
            fill
            sizes="(max-width: 640px) 92vw, 480px"
            className="object-cover"
          />
          <div className="vr-modal-media-overlay" />
          <div className="vr-modal-pill">
            <span className="red-dot" aria-hidden="true" />
            <span>Coming Soon</span>
          </div>
          <button
            type="button"
            className="vr-modal-close"
            onClick={closeModal}
            aria-label="Close Coming Soon dialog"
          >
            <LuX size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="vr-modal-body">
          <p className="eyebrow mb-2">VR Experience</p>
          <h2 id="vr-modal-title">
            Step inside your future home.
          </h2>
          <p id="vr-modal-desc" className="vr-modal-desc">
            Our immersive virtual reality home-planning experience is currently
            in development. Soon you’ll be able to walk through your spaces,
            compare finishes and feel every proportion before construction
            begins.
          </p>

          <div className="vr-modal-chips">
            <span>True-to-Scale Walkthroughs</span>
            <span>Materials &amp; Light</span>
            <span>Guided Sessions</span>
          </div>

          <div className="vr-modal-actions">
            <Link
              href="/book-consultation?service=3D%20Visualization"
              className="button primary"
              onClick={closeModal}
            >
              Book a 3D consultation <Arrow size={14} />
            </Link>
            <button
              type="button"
              className="button outline"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
