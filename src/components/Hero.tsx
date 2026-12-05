import { Download } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="home" className="grid-bg flex min-h-[75vh] items-center">
      <div className="wrap py-20">
        <p className="eyebrow">Software developer · Ghana</p>
        <h1 className="my-6 max-w-4xl text-5xl font-bold leading-tight tracking-tighter md:text-7xl">
          I build web and mobile products <span className="text-accent">for everyday problems in Ghana.</span>
        </h1>
        <p className="max-w-xl text-lg leading-8 text-muted">I’m {profile.name}, an IT student and developer turning real-world problems into useful digital products.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href="#work">Explore my work</a>
          <a className="btn-secondary" href="#contact">Let’s connect</a>
          {profile.cvUrl && <a className="btn-secondary" href={profile.cvUrl} download><Download size={16} /> Download CV</a>}
        </div>
      </div>
    </section>
  );
}
