import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Projects"
          subtitle="Academic and personal projects I've worked on."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.projects.map((p) => (
            <ProjectCard
              key={p.title}
              title={p.title}
              subtitle={p.subtitle}
              description={p.description}
              techStack={p.techStack}
              githubUrl={p.githubUrl}
              featured={p.featured}
              type={"type" in p ? p.type : undefined}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
