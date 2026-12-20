"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition() {
  const path = usePathname();
  const previousPath = useRef(path);
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reveal = curtain.current!.animate(
      [
        { transform: "translate3d(0,0,0)", opacity: 0.94 },
        { transform: "translate3d(101%,0,0)", opacity: 0.55 },
      ],
      { duration: 650, easing: "cubic-bezier(.65,0,.2,1)" },
    );
    return () => reveal.cancel();
  }, [path]);

  return <div ref={curtain} className="page-curtain" aria-hidden="true" />;
}
