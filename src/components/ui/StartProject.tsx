"use client";
import Link from "next/link";
import Arrow from "./Arrow";

export default function StartProject({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      prefetch={false}
      href="/book-consultation"
      className={"button primary " + className}
      aria-haspopup="dialog"
      onNavigate={(event) => {
        const picker = document.querySelector<HTMLDialogElement>(
          "#consultation-picker",
        );
        if (picker?.showModal) {
          event.preventDefault();
          picker.showModal();
        }
      }}
    >
      {className === "nav-cta" && (
        <span className="booking-dot" aria-hidden="true" />
      )}
      Book consultation <Arrow diagonal />
    </Link>
  );
}
