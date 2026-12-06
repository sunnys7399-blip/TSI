import { processStages } from "@/content/process";
import { ConceptImage, SectionHeading, TextLink } from "./Elements";

export function ProcessTimeline() {
  return (
    <section className="relative bg-charcoal-deep text-ivory overflow-hidden">
      <ConceptImage image="hospitality" caption={false} className="absolute inset-0 opacity-35" />
      <div className="absolute inset-0 bg-(image:--gradient-veil)" />
      <div className="container-site relative section-y">
        <SectionHeading
          eyebrow="HOW WE WORK"
          dark
          description="A successful space emerges from a clear understanding of requirements, thoughtful decisions and careful coordination."
        >
          A Seamless Journey
          <br />
          from Vision to Reality.
        </SectionHeading>
        <div className="grid md:grid-cols-5 gap-8 md:gap-5 mt-16 border-t border-line-dark pt-8">
          {processStages.map((s) => (
            <div key={s.number} className="reveal">
              <p className="font-display text-5xl text-copper-soft">{s.number}</p>
              <h3 className="text-2xl mt-6">{s.title}</h3>
              <p className="text-xs text-ivory/70 mt-4 leading-relaxed">{s.summary}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-between items-center gap-6">
          <TextLink to="/process" dark>
            Discover Our Process
          </TextLink>
          <span className="text-[9px] uppercase text-ivory/40 tracking-[0.1em]">
            Conceptual Design Study
          </span>
        </div>
      </div>
    </section>
  );
}
