"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown, MoreVertical, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { smoothScrollToId, smoothScrollToY } from "@/lib/smoothScroll";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/index.html";

  function handleBrandClick(e: MouseEvent<HTMLAnchorElement>) {
    if (!isHome) return;
    e.preventDefault();
    setMobileOpen(false);
    window.requestAnimationFrame(() => {
      smoothScrollToY(0);
      window.history.replaceState(null, "", "/");
    });
  }

  function handleSectionClick(
    e: MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) {
    setMobileOpen(false);
    if (!isHome) return;

    const targetId = hash.replace(/^#/, "");
    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    window.requestAnimationFrame(() => {
      smoothScrollToId(targetId);
      window.history.replaceState(null, "", hash);
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#FAFAFA]/90 backdrop-blur-md print:hidden">
      <nav
        aria-label="Navigasi utama"
        className="flex h-14 w-full items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        {isHome ? (
          <a
            href="#top"
            onClick={handleBrandClick}
            className="font-mono text-sm font-medium tracking-tight text-zinc-950 transition-colors hover:text-zinc-600"
          >
            {profile.handle}
          </a>
        ) : (
          <Link
            href="/"
            className="font-mono text-sm font-medium tracking-tight text-zinc-950 transition-colors hover:text-zinc-600"
          >
            {profile.handle}
          </Link>
        )}

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((item) => (
              <li key={item.href}>
                {isHome ? (
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionClick(e, item.href)}
                    className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={`/${item.href}`}
                    className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <a
            href={profile.cvUrl}
            download={profile.cvFileName}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:shadow-sm"
          >
            <FileDown className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            <span>CV / Resume</span>
          </a>
        </div>

        {/* Mobile navigation controls */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <MoreVertical className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-zinc-200/80 bg-[#FAFAFA] px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                {isHome ? (
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionClick(e, item.href)}
                    className="block rounded-md px-2 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={`/${item.href}`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-md px-2 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-2 border-t border-zinc-200/70 pt-2">
            <a
              href={profile.cvUrl}
              download={profile.cvFileName}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              <FileDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>Unduh CV / Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
