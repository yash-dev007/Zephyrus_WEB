"use client";

import { useEffect, useRef } from "react";
import { inView } from "motion";

export function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.IntersectionObserver || node.dataset.revealed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stop = inView(
      node,
      () => {
        node.dataset.revealed = "true";
      },
      { amount: 0.1 },
    );
    // Only hide content once its observer has been installed.
    node.dataset.revealed = "pending";
    return () => {
      stop();
      delete node.dataset.revealed;
    };
  }, []);
  return ref;
}
