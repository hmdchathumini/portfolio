import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

const contacts = [
  {
    label: "Email",
    value: site.links.email,
    href: `mailto:${site.links.email}`,
    display: site.links.email,
    external: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    color: "from-fuchsia-500/20 to-indigo-500/20",
    iconColor: "text-fuchsia-500 dark:text-fuchsia-400",
  },
  {
    label: "LinkedIn",
    value: site.links.linkedin,
    href: site.links.linkedin,
    display: "Dinithi Chathumini",
    external: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: "from-sky-500/20 to-blue-500/20",
    iconColor: "text-sky-500 dark:text-sky-400",
  },
  {
    label: "GitHub",
    value: site.links.github,
    href: site.links.github,
    display: "hmdchathumini",
    external: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
    color: "from-zinc-500/15 to-zinc-400/10",
    iconColor: "text-zinc-500 dark:text-zinc-400",
  },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Contact"
          subtitle="Open to Software Engineering internship opportunities. Feel free to reach out."
        />

        {/* CTA banner */}
        <div className="mb-8 rounded-2xl border border-indigo-200/50 bg-gradient-to-r from-indigo-500/8 via-fuchsia-500/6 to-sky-500/8 px-6 py-5 dark:border-indigo-500/20">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            👋 I&apos;m actively looking for Software Engineering internship opportunities. Whether you have a role, a project, or just want to connect — I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {contacts.map((c) => (
            <div
              key={c.label}
              className="group rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
            >
              {/* Icon */}
              <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} ${c.iconColor}`}>
                {c.icon}
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {c.label}
              </p>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-1.5 inline-flex items-center gap-1 break-all text-sm font-medium text-zinc-900 transition-colors hover:text-indigo-600 dark:text-zinc-50 dark:hover:text-indigo-400"
              >
                {c.display}
                {c.external && <span aria-hidden className="text-xs">↗</span>}
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
