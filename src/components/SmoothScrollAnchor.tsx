"use client";

import type { MouseEvent, ReactNode } from "react";
import { smoothScrollToId, smoothScrollToY } from "@/lib/smoothScroll";

interface SmoothScrollAnchorProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function SmoothScrollAnchor({
  href,
  className,
  children,
}: SmoothScrollAnchorProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (!href.startsWith("#")) return;

    const targetId = href.slice(1);
    if (targetId === "top") {
      e.preventDefault();
      smoothScrollToY(0);
      window.history.replaceState(null, "", window.location.pathname);
      return;
    }

    if (smoothScrollToId(targetId)) {
      e.preventDefault();
      window.history.replaceState(null, "", href);
    }
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

