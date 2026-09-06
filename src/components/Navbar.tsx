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
  return (
    <div className="sticky top-0 z-50 border-b border-black/10 bg-zinc-50/90 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
      <Container>
        <div className="flex h-14 items-center justify-between gap-3">
          {/* Brand */}
          <a
            href="#top"
            className="shrink-0 text-sm font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
          >
            {site.name}
          </a>

          {/* Desktop nav */}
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

          {/* Right side: theme toggle + mobile nav */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            {/* Mobile nav: horizontally scrollable pill strip */}
            <nav
              aria-label="Mobile navigation"
              className="flex items-center gap-0.5 overflow-x-auto rounded-full border border-black/10 bg-white/70 p-1 text-sm shadow-sm backdrop-blur-sm [-ms-overflow-style:none] [scrollbar-width:none] md:hidden dark:border-white/10 dark:bg-zinc-900/60 [&::-webkit-scrollbar]:hidden"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="shrink-0 rounded-full px-2.5 py-1.5 text-xs text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-50"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </Container>
    </div>
  );
}
