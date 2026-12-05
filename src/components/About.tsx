import Image from "next/image";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-10 md:grid-cols-2">
        <div>
          <SectionHeading label="01 / About" title="Curious by nature. Builder by choice." />
          {profile.photoUrl && <Image src={profile.photoUrl} alt={profile.name} width={240} height={240} className="rounded-2xl object-cover" />}
        </div>
        <div className="space-y-5 leading-8 text-muted">
          <p className="text-lg text-white">I’m an IT student in Ghana with hands-on experience in Flutter, React Native, Java and web development.</p>
          <p>I run DataCon Ghana, a mobile data reselling business, and build its web platform. I enjoy working from the problem through to the experience and the technology behind it.</p>
          <p>During my industrial attachment at the Network Operations Center of the Judicial Service of Ghana, I gained entry-level networking experience.</p>
          <p>I’m open to collaborations and opportunities to build useful software.</p>
        </div>
      </div>
    </section>
  );
}
