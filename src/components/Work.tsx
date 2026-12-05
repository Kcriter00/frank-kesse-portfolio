import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeading label="02 / Selected work" title="Projects built around real-world problems." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects.map(p => <ProjectCard key={p.name} project={p} />)}</div>
      </div>
    </section>
  );
}
