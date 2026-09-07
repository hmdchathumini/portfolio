"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/Container";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/content/site";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Bar */}
      <div className="sticky top-0 z-50 border-b border-black/10 bg-zinc-50/90 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
        <Container>
          <div className="flex h-14 items-center justify-between gap-2">

            {/* Brand — truncate if very narrow */}
            <a
              href="#top"
              onClick={() => setOpen(false)}
              className="min-w-0 truncate text-sm font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              {site.name}
            </a>

            {/* Desktop nav — hidden on mobile */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-0.5 rounded-full border border-black/10 bg-white/70 p-1 text-sm shadow-sm shadow-black/5 backdrop-blur-sm md:flex dark:border-white/10 dark:bg-zinc-900/60"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-zinc-600 transition-all duration-150 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-50"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Right controls — theme toggle + hamburger */}
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />

              {/* Hamburger — mobile only */}
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {open ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Backdrop — tap to close */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}

      {/* Mobile menu — slides down from navbar */}
      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`fixed inset-x-0 top-14 z-50 border-b border-black/10 bg-zinc-50/98 backdrop-blur-md transition-all duration-200 ease-out md:hidden dark:border-white/10 dark:bg-zinc-950/98 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <Container>
          <ul className="py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center rounded-xl px-3 py-3.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 active:bg-zinc-200 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-zinc-50 dark:active:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </>
  );
}
