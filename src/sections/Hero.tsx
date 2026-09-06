import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/content/site";

export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden py-24 sm:py-32">
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      {/* Purple glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/25 via-fuchsia-500/20 to-sky-500/25 blur-3xl"
      />
      {/* Secondary glow bottom-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 right-0 h-[300px] w-[300px] rounded-full bg-gradient-to-bl from-fuchsia-500/15 to-indigo-500/10 blur-3xl"
      />

      <Container>
        <div className="relative max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-indigo-600 dark:text-indigo-400">
            {site.role}
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50">
            {site.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            {site.headline}
          </p>

          {/* Quick stat pills */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              University of Moratuwa
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              Full-Stack Developer
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {site.location}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
