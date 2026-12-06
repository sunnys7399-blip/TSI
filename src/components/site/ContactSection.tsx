import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function ContactSection({ page = false }: { page?: boolean }) {
  return (
    <section className={`bg-charcoal text-ivory ${page ? "pt-38 lg:pt-48" : "section-y"}`}>
      <div
        className={`container-site grid gap-14 lg:gap-20 lg:grid-cols-[0.85fr_1.15fr] ${page ? "pb-24" : ""}`}
      >
        <div>
          <p className="eyebrow text-copper-soft mb-5">START A CONVERSATION</p>
          {page ? (
            <h1 className="text-6xl lg:text-8xl">Get In Touch</h1>
          ) : (
            <h2 className="text-5xl lg:text-7xl">Get In Touch</h2>
          )}
          <p className="mt-6 text-xl font-display">Great spaces begin with a conversation.</p>
          <p className="mt-3 text-sm text-ivory/70 max-w-sm">
            Share your requirements and we'll help you explore the next step.
          </p>
          <div className="mt-10 space-y-7 text-sm">
            <div className="flex gap-4">
              <MapPin className="size-5 text-copper-soft shrink-0 mt-1" />
              <address className="not-italic text-ivory/75">
                <p className="text-ivory mb-2">
                  The Studio Infinito
                  <br />
                  By Sunny Sobhani
                </p>
                {site.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <a href={site.phoneHref} className="flex gap-4 items-center hover:text-copper-soft">
              <Phone className="size-5 text-copper-soft" />
              <span>{site.phoneDisplay}</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <p className="mt-8 text-xs leading-relaxed text-ivory/50 max-w-sm">
            Based in Ulhasnagar. Serving Mumbai, Thane, Navi Mumbai and nearby areas, subject to
            project requirements.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
