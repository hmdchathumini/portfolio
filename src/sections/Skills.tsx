import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

const groups: {
  label: string;
  items: readonly string[];
  accent: string;
  tagColor: string;
}[] = [
  {
    label: "Languages",
    items: site.skills.languages,
    accent: "text-violet-600 dark:text-violet-400",
    tagColor:
      "border-violet-200/60 bg-violet-50 text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300",
  },
  {
    label: "Frameworks & Libraries",
    items: site.skills.frameworks,
    accent: "text-sky-600 dark:text-sky-400",
    tagColor:
      "border-sky-200/60 bg-sky-50 text-sky-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300",
  },
  {
    label: "Databases",
    items: site.skills.databases,
    accent: "text-emerald-600 dark:text-emerald-400",
    tagColor:
      "border-emerald-200/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300",
  },
  {
    label: "Tools & Technologies",
    items: site.skills.tools,
    accent: "text-amber-600 dark:text-amber-400",
    tagColor:
      "border-amber-200/60 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
  },
  {
    label: "IoT",
    items: site.skills.iot,
    accent: "text-orange-600 dark:text-orange-400",
    tagColor:
      "border-orange-200/60 bg-orange-50 text-orange-700 dark:border-orange-500/20 dark:bg-orange-500/10 dark:text-orange-300",
  },
  {
    label: "Concepts",
    items: site.skills.concepts,
    accent: "text-zinc-600 dark:text-zinc-400",
    tagColor:
      "border-black/10 bg-zinc-50 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300",
  },
];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
            >
              <h3 className={`mb-3 text-xs font-semibold uppercase tracking-widest ${group.accent}`}>
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${group.tagColor}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
