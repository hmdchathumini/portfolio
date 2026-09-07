import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/content/site";

export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden py-16 sm:py-24 md:py-32">
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      {/* Primary glow — centred, sized to not exceed viewport */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/25 via-fuchsia-500/20 to-sky-500/25 blur-3xl sm:h-[440px] sm:w-[440px] md:h-[520px] md:w-[520px]"
      />
      {/* Secondary glow — anchored to right edge, clipped by overflow-hidden */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-bl from-fuchsia-500/15 to-indigo-500/10 blur-3xl sm:h-64 sm:w-64"
      />

      <Container>
        <div className="relative max-w-3xl">
          {/* Role label — allow wrapping on narrow screens */}
          <p className="text-xs font-medium leading-snug tracking-wide text-indigo-600 sm:text-sm dark:text-indigo-400">
            {site.role}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-zinc-50">
            {site.name}
          </h1>

          <p className="mt-4 text-base leading-7 text-zinc-600 sm:mt-5 sm:max-w-xl sm:text-lg sm:leading-8 dark:text-zinc-300">
            {site.headline}
          </p>

          {/* Quick stat pills — wrap naturally */}
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              University of Moratuwa
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
              Full-Stack Developer
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {site.location}
            </span>
          </div>

          {/* Buttons — side by side on mobile, keep natural width */}
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact Me
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
