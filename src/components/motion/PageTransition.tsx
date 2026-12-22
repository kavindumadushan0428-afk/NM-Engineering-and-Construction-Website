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
    let cover: Animation[] = [];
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
      cover.forEach((animation) => animation.cancel());
      // Recover automatically if the destination is slow or navigation is cancelled.
      cover = Array.from(layer.children, (panel, i) =>
        panel.animate(
          [
            { transform: "translateY(101%)" },
            { transform: "translateY(0)", offset: 0.35 },
            { transform: "translateY(0)", offset: 0.69 },
            { transform: "translateY(-101%)" },
          ],
          { duration: 1000, delay: i * 32, easing: "cubic-bezier(.45,0,.4,1)" },
        ),
      );
    }
    document.addEventListener("click", depart, true);
    return () => {
      document.removeEventListener("click", depart, true);
      cover.forEach((animation) => animation.cancel());
    };
  }, [path]);

  useLayoutEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panels = Array.from(curtain.current!.children);
    const reveal = panels.map((panel, i) =>
      panel.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-101%)" }],
        {
          duration: 510,
          delay: i * 36,
          fill: "backwards",
          easing: "cubic-bezier(.76,0,.2,1)",
        },
      ),
    );
    return () => reveal.forEach((animation) => animation.cancel());
  }, [path]);

  return (
    <div ref={curtain} className="page-curtain" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ backgroundPositionX: -20 * i + "vw" }} />
      ))}
    </div>
  );
}
