import { Container } from "@/components/Container";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-black/10 py-10 dark:border-white/10">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {site.name}
            </p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-500">
              IT Undergraduate · University of Moratuwa
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex gap-5 text-sm">
            <a
              className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-50"
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-50"
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-50"
              href={`mailto:${site.links.email}`}
            >
              Email
            </a>
          </nav>
        </div>
        <p className="mt-6 text-xs text-zinc-400 dark:text-zinc-600">
          © {new Date().getFullYear()} {site.name}. Built with Next.js & Tailwind CSS.
        </p>
      </Container>
    </footer>
  );
}
