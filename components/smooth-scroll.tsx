"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

// The page wipe in globals.css needs the scroll position of the page being left and of the new one.
const saveScroll = (name: "--vt-from" | "--vt-to") =>
  document.documentElement.style.setProperty(name, `${scrollY}px`);

export default function SmoothScroll() {
  const pathname = usePathname();

  // Runs after Next has scrolled the new page, to the top or to a #section.
  useLayoutEffect(() => saveScroll("--vt-to"), [pathname]);

  useEffect(() => {
    // Links only: during the wipe a click lands on <html>, and must not move the running wipe.
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("a")) return;
      saveScroll("--vt-from");
      // Same path, new URL (/harness#x to /harness): the effect above does not run, and the page opens at the top.
      document.documentElement.style.removeProperty("--vt-to");
    };
    addEventListener("click", onClick, true);
    return () => removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
