import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const links = [
    { label: "Live site", href: project.liveUrl },
    { label: "Code", href: project.repoUrl }
  ].filter(link => link.href);

  return (
    <article className="card flex flex-col p-6">
      {project.image && <Image src={project.image} alt={`${project.name} screenshot`} width={800} height={450} className="mb-5 rounded-lg" />}
      <p className="eyebrow">{project.status}</p>
      <h3 className="mt-3 text-2xl font-bold">{project.name}</h3>
      <p className="mt-1 text-sm text-muted">{project.type}</p>
      <p className="mt-4 text-sm leading-7 text-muted">{project.description}</p>
      <details className="mt-4 text-sm leading-7">
        <summary className="cursor-pointer font-semibold text-accent">Case study</summary>
        <p className="mt-3"><strong>Problem:</strong> <span className="text-muted">{project.problem}</span></p>
        <p className="mt-2"><strong>Focus:</strong> <span className="text-muted">{project.focus}</span></p>
      </details>
      <ul className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <li key={tag} className="pill">{tag}</li>)}</ul>
      <div className="mt-auto flex gap-5 pt-6 text-sm font-semibold">
        {links.length ? links.map(link => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent">{link.label}<ArrowUpRight size={14} /></a>
        )) : <span className="text-muted">Code not public yet</span>}
      </div>
    </article>
  );
}
