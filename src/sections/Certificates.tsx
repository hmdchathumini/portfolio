import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

const issuerStyles: Record<string, { badge: string; dot: string }> = {
  "IBM SkillsBuild": {
    badge: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  SoloLearn: {
    badge: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    dot: "bg-violet-500",
  },
};

const fallbackStyle = {
  badge: "bg-zinc-100 text-zinc-600 dark:bg-white/10 dark:text-zinc-400",
  dot: "bg-zinc-400",
};

export function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Certificates"
          subtitle="Courses and certifications I've completed."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.certificates.map((cert) => {
            const style = issuerStyles[cert.issuer] ?? fallbackStyle;
            return (
              <div
                key={cert.title}
                className="group flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}>
                    {cert.issuer}
                  </span>
                </div>
                <p className="text-sm font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                  {cert.title}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
