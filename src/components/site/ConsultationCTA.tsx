import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConceptImage } from "./Elements";

export function ConsultationCTA() {
  return (
    <section className="relative overflow-hidden text-ivory">
      <ConceptImage image="hospitality" caption={false} className="absolute inset-0" />
      <div className="absolute inset-0 bg-(image:--gradient-veil)" />
      <div className="container-site relative section-y text-center flex flex-col items-center">
        <p className="eyebrow text-copper-soft mb-6">YOUR NEXT CHAPTER</p>
        <h2 className="text-4xl sm:text-6xl lg:text-7xl max-w-4xl">
          Let's Create Something
          <br className="hidden sm:block" /> Extraordinary Together.
        </h2>
        <p className="mt-6 text-ivory/75 max-w-xl">
          Whether you're planning a new home, rethinking a workplace or developing a space for your
          business, we'd love to understand your vision.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button asChild variant="copper" size="lg">
            <Link to="/contact">
              Discuss Your Project <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="hero" size="lg">
            <Link to="/services">
              Explore Our Services <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <p className="text-[10px] text-ivory/50 mt-8 uppercase tracking-[0.1em]">
          Conceptual Design Study
        </p>
      </div>
    </section>
  );
}
