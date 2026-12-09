import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  enquiryWhatsAppUrl,
  projectTypes,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";

export function ContactForm() {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [url, setUrl] = useState("");
  const fieldClass =
    "w-full border-b border-line-dark bg-transparent py-3 text-ivory placeholder:text-ivory/40 focus:border-copper-soft focus:outline-none transition-colors rounded-none";
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const result = validateEnquiry({ ...raw, consent: raw["consent"] === "on" });
    if (!result.ok) {
      setErrors(result.errors);
      setPrepared(false);
      const first = Object.keys(result.errors)[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    const nextUrl = enquiryWhatsAppUrl(result.data);
    setUrl(nextUrl);
    setPrepared(true);
    window.open(nextUrl, "_blank", "noopener,noreferrer");
  }
  const error = (name: EnquiryField) =>
    errors[name] ? (
      <p id={`${name}-error`} role="alert" className="text-copper-soft text-xs mt-1">
        {errors[name]}
      </p>
    ) : null;
  const attributes = (name: EnquiryField) => ({
    "aria-invalid": Boolean(errors[name]),
    ...(errors[name] ? { "aria-describedby": `${name}-error` } : {}),
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-7" aria-label="Project enquiry">
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
        <div>
          <label htmlFor="fullName" className="text-xs text-ivory/75">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            placeholder="Your full name"
            required
            className={fieldClass}
            {...attributes("fullName")}
          />
          {error("fullName")}
        </div>
        <div>
          <label htmlFor="email" className="text-xs text-ivory/75">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className={fieldClass}
            {...attributes("email")}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor="phone" className="text-xs text-ivory/75">
            Contact Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your contact number"
            required
            className={fieldClass}
            {...attributes("phone")}
          />
          {error("phone")}
        </div>
        <div>
          <label htmlFor="projectType" className="text-xs text-ivory/75">
            Project Type *
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            defaultValue=""
            className={`${fieldClass} [&_option]:bg-charcoal [&_option]:text-ivory`}
            {...attributes("projectType")}
          >
            <option value="" disabled>
              Select project type
            </option>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {error("projectType")}
        </div>
        <div>
          <label htmlFor="location" className="text-xs text-ivory/75">
            Project Location
          </label>
          <input
            id="location"
            name="location"
            placeholder="City or neighbourhood"
            className={fieldClass}
            {...attributes("location")}
          />
          {error("location")}
        </div>
        <div>
          <label htmlFor="area" className="text-xs text-ivory/75">
            Approximate Area
          </label>
          <input
            id="area"
            name="area"
            placeholder="e.g. 1,200 sq ft"
            className={fieldClass}
            {...attributes("area")}
          />
          {error("area")}
        </div>
        <div>
          <label htmlFor="timeline" className="text-xs text-ivory/75">
            Project Timeline · optional
          </label>
          <input
            id="timeline"
            name="timeline"
            maxLength={120}
            placeholder="e.g. Start in 3 months"
            className={fieldClass}
            {...attributes("timeline")}
          />
          {error("timeline")}
        </div>
        <div>
          <label htmlFor="investment" className="text-xs text-ivory/75">
            Approximate Investment Range · optional
          </label>
          <input
            id="investment"
            name="investment"
            maxLength={120}
            placeholder="Your preferred range, if decided"
            className={fieldClass}
            {...attributes("investment")}
          />
          {error("investment")}
        </div>
      </div>
      <div>
        <label htmlFor="description" className="text-xs text-ivory/75">
          Project Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Tell us about your space and what you have in mind…"
          required
          className={fieldClass}
          {...attributes("description")}
        />
        {error("description")}
      </div>
      <div>
        <label className="flex gap-3 items-start text-xs text-ivory/65 leading-relaxed">
          <input
            name="consent"
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-copper"
            {...attributes("consent")}
          />
          <span>
            I agree to share these details with The Studio Infinito via WhatsApp to discuss my
            project, as described in the{" "}
            <Link to="/privacy" className="underline text-ivory">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {error("consent")}
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" variant="copper" size="lg">
          <MessageCircle /> Send Enquiry <ArrowUpRight />
        </Button>
        <span className="text-xs text-ivory/55">Continues in WhatsApp</span>
      </div>
      {prepared && (
        <div role="status" className="border-l-2 border-copper pl-4 text-sm text-ivory/80">
          <p>Your enquiry is ready in WhatsApp. Press send there to deliver it.</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-copper-soft underline"
          >
            Open WhatsApp again
          </a>
        </div>
      )}
    </form>
  );
}
