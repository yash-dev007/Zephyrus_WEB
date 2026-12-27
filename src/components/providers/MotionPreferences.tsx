"use client";

import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Keeps the `reduce` class in sync if the user changes their OS-level motion
 * preference while the page is open. The pre-paint script handles first load.
 */
export function MotionPreferences() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle("reduce", reduced);
    if (reduced) return;

    const site = document.querySelector<HTMLElement>(".site");
    const track = site?.querySelector(".workflow-track");
    if (!site || !track) return;

    let remainder = 0;
    function paceWheel(event: WheelEvent) {
      if (
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)
      )
        return;

      // The pinned workspace already sets its own pace through its track height.
      const bounds = track?.getBoundingClientRect();
      if (bounds && bounds.top <= 0 && bounds.bottom >= window.innerHeight) return;

      event.preventDefault();
      const distance = event.deltaY * 0.8 + remainder;
      const pixels = Math.trunc(distance);
      remainder = distance - pixels;
      window.scrollBy({ top: pixels, behavior: "instant" });
    }

    site.addEventListener("wheel", paceWheel, { passive: false });
    return () => site.removeEventListener("wheel", paceWheel);
  }, [reduced]);

  // Cancel the pre-paint boot timeout in layout.tsx once React has hydrated.
  useEffect(() => {
    window.__zephyrusBooted = true;
  }, []);

  return null;
}
