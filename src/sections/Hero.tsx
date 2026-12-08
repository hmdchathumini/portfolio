import Image from "next/image";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/content/site";

export function Hero() {
  return (
    <header
      id="top"
      className="relative overflow-hidden py-10 sm:py-14 md:py-16"
    >
      {/* ── Background layers ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />

      {/* Primary glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/30 via-fuchsia-500/25 to-sky-500/30 blur-3xl sm:h-[480px] sm:w-[480px]"
      />

      {/* Secondary accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-bl from-fuchsia-500/20 to-indigo-500/15 blur-3xl sm:h-72 sm:w-72"
      />

      {/* Tertiary glow — left edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-16 h-40 w-40 rounded-full bg-gradient-to-r from-sky-400/20 to-indigo-400/10 blur-2xl"
      />

      <Container>
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:gap-14">
          {/* ── Left: text content ── */}
          <div className="max-w-2xl flex-1">
            {/* Available badge */}
            <div className="animate-fade-up animate-delay-100 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to opportunities
            </div>

            {/* Role label */}
            <p className="animate-fade-up animate-delay-200 mt-4 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              {site.role}
            </p>

            {/* Name — gradient + stagger */}
            <h1 className="animate-fade-up animate-delay-300 mt-2 text-4xl font-extrabold leading-tight tracking-tight whitespace-nowrap sm:text-5xl md:text-5xl">
              <span className="text-gradient uppercase">{site.name}</span>
            </h1>

            {/* Headline */}
            <p className="animate-fade-up animate-delay-400 mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-300">
              {site.headline}
            </p>

            {/* Stat pills */}
            <div className="animate-fade-up animate-delay-500 mt-6 flex flex-wrap gap-2">
              <StatPill icon={<GraduationIcon />}>University of Moratuwa</StatPill>
              <StatPill icon={<CodeIcon />}>Full-Stack Developer</StatPill>
              <StatPill icon={<PinIcon />}>{site.location}</StatPill>
            </div>

            {/* CTA buttons */}
            <div className="animate-fade-up animate-delay-600 mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#projects">View Projects</ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Contact Me
              </ButtonLink>
            </div>
          </div>

          {/* ── Right: avatar badge ── */}
          <div className="animate-fade-up animate-delay-300 flex shrink-0 justify-center md:justify-end">
            <div className="avatar-float relative">
              {/* Outer ring */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-500/40 via-fuchsia-500/30 to-sky-500/40 blur-xl" />
              {/* Border ring */}
              <div className="relative rounded-full p-[3px] bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-sky-400">
                <div className="relative h-48 w-48 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900 sm:h-56 sm:w-56">
                  <Image
                    src="/avatar.jpg"
                    alt="Dinithi Chathumini"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
              {/* Floating tech badge */}
              <div className="absolute -bottom-3 -right-3 rounded-full border border-black/10 bg-white/90 px-2.5 py-1 text-xs font-semibold text-zinc-700 shadow-lg backdrop-blur-sm dark:border-white/10 dark:bg-zinc-800/90 dark:text-zinc-200">
                IT Undergraduate
              </div>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}

/* ── Small helpers ── */

function StatPill({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
      {icon}
      {children}
    </span>
  );
}

function GraduationIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
