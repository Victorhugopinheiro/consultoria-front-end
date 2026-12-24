"use client";

import { type ComponentProps, type MouseEvent, useEffect, useRef } from "react";

const DURATION_MS = 900;

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress ** 3
    : 1 - (-2 * progress + 2) ** 3 / 2;
}

/** Scroll position that puts the element where a native "#id" link would. */
function getScrollTop(element: HTMLElement) {
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  const top = element.getBoundingClientRect().top + window.scrollY - margin;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(top, max));
}

/**
 * Link that glides to a section of the page, e.g. href="#contato". Any other
 * href works as a normal link.
 *
 * The scroll is animated by hand because browsers skip `scroll-behavior:
 * smooth` when the system has animations turned off, and this link has to
 * animate there too.
 */
export function SmoothScrollLink({
  href,
  ...props
}: Omit<ComponentProps<"a">, "href" | "onClick"> & { href: string }) {
  const animation = useRef<AbortController | null>(null);

  useEffect(() => () => animation.current?.abort(), []);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const opensElsewhere =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const target = href.startsWith("#")
      ? document.getElementById(href.slice(1))
      : null;
    if (opensElsewhere || !target) return;

    event.preventDefault();
    animation.current?.abort();
    const controller = new AbortController();
    const { signal } = controller;
    animation.current = controller;

    // Gives the control back as soon as the visitor scrolls or presses a key.
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(type, () => controller.abort(), {
        passive: true,
        signal,
      });
    }

    const from = window.scrollY;
    let start: number | undefined;

    function step(now: number) {
      if (signal.aborted || !target) return;
      start ??= now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      const to = getScrollTop(target);
      window.scrollTo({
        top: from + (to - from) * easeInOutCubic(progress),
        behavior: "instant",
      });

      if (progress < 1) {
        requestAnimationFrame(step);
        return;
      }
      controller.abort();
      // Already in place: this updates the URL and moves the keyboard focus
      // position to the section, as a native link does.
      window.location.hash = href;
    }

    requestAnimationFrame(step);
  }

  return <a href={href} onClick={handleClick} {...props} />;
}
