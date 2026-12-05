import { skills } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading label="03 / Toolkit" title="Tools I use to bring ideas to life." />
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map(group => (
            <div key={group.title} className="card p-6">
              <h3 className="mb-4 font-bold">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">{group.items.map(item => <li key={item} className="pill">{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
