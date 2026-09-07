import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export function Education() {
  const { education, extracurricular } = site;

  return (
    <section id="education" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Education"
          subtitle="Academic background and related activities."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Degree card */}
          <div className="relative rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900">
            {/* Left accent border */}
            <div className="absolute inset-y-0 left-0 w-1 rounded-l-2xl bg-gradient-to-b from-indigo-500 to-fuchsia-500" />
            <div className="pl-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                Undergraduate
              </span>
              <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {education.institution}
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {education.degree}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                {education.period}
              </p>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  Relevant Coursework
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Relevant coursework">
                  {education.coursework.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-black/10 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Extracurricular card */}
          <div className="relative rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900">
            <div className="absolute inset-y-0 left-0 w-1 rounded-l-2xl bg-gradient-to-b from-emerald-500 to-sky-500" />
            <div className="pl-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                Extracurricular
              </span>
              <ul className="mt-4 space-y-5">
                {extracurricular.map((item) => (
                  <li key={item.role}>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {item.role}
                    </p>
                    <p className="mt-1 break-words text-sm text-zinc-600 dark:text-zinc-400">
                      {item.organization}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
