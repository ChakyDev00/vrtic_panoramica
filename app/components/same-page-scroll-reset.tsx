"use client";

import { useEffect } from "react";

/** Re-selecting the current page or section restores its intended scroll position. */
export function SamePageScrollReset() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

      const destination = new URL(link.href);
      if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname || destination.search !== window.location.search) return;

      if (destination.hash && destination.hash !== "#top") {
        // The router skips an unchanged URL; repeated section links should still scroll.
        if (destination.href === window.location.href) {
          const section = document.getElementById(decodeURIComponent(destination.hash.slice(1)));
          if (section) {
            event.preventDefault();
            section.scrollIntoView({ block: "start" });
          }
        }
        return;
      }

      // The page is already rendered; avoid a router transition restoring its scroll.
      event.preventDefault();
      if (destination.href !== window.location.href) window.history.pushState(null, "", destination.href);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
