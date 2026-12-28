"use client";

import { useEffect } from "react";

export function ResetInitialScroll() {
  useEffect(() => {
    if (window.location.hash) return;

    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const reset = () => {
      if (!window.location.hash) window.scrollTo(0, 0);
    };

    reset();
    window.addEventListener("load", reset);
    window.addEventListener("pageshow", reset);

    return () => {
      window.removeEventListener("load", reset);
      window.removeEventListener("pageshow", reset);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return null;
}
