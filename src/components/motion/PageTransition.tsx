"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition() {
  const path = usePathname();
  const previousPath = useRef(path);
  const curtain = useRef<HTMLDivElement>(null);

  // Start on navigation intent without delaying routing or intercepting links.
  useLayoutEffect(() => {
    const layer = curtain.current!;
    let cover: Animation | undefined;
    function depart(event: MouseEvent) {
      if (
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        !(event.target instanceof Element) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (
        !link ||
        link.target ||
        link.hasAttribute("download") ||
        link.hasAttribute("aria-haspopup") ||
        link.origin !== location.origin ||
        link.pathname === location.pathname
      )
        return;
      cover?.cancel();
      // Recover automatically if the destination is slow or navigation is cancelled.
      cover = layer.animate(
        [
          { transform: "translateX(-101%)", opacity: 1 },
          { transform: "translateX(0)", opacity: 1, offset: 0.33 },
          { transform: "translateX(0)", opacity: 1, offset: 0.68 },
          { transform: "translateX(101%)", opacity: 0 },
        ],
        { duration: 1050, easing: "linear" },
      );
    }
    document.addEventListener("click", depart, true);
    return () => {
      document.removeEventListener("click", depart, true);
      cover?.cancel();
    };
  }, [path]);

  useLayoutEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reveal = curtain.current!.animate(
      [
        { transform: "translate3d(0,0,0)", opacity: 0.94 },
        { transform: "translate3d(101%,0,0)", opacity: 0.55 },
      ],
      { duration: 480, easing: "cubic-bezier(.65,0,.2,1)" },
    );
    return () => reveal.cancel();
  }, [path]);

  return <div ref={curtain} className="page-curtain" aria-hidden="true" />;
}
