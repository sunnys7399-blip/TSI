import { useState, useRef, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  LoaderCircle,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { ConceptImage } from "./Elements";
import {
  guideInputSchema,
  guideEventSchema,
  guideWhatsAppUrl,
  type GuideResult,
  type GuideInput,
} from "@/lib/service-guide";

export function ServiceGuide() {
  const [space, setSpace] = useState<GuideInput["space"]>("Home");
  const [need, setNeed] = useState<GuideInput["need"]>("Not sure");
  const [result, setResult] = useState<GuideResult | null>(null);
  const [submitted, setSubmitted] = useState<GuideInput | null>(null);
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [handoff, setHandoff] = useState("");
  const field =
    "w-full border-b border-input bg-transparent py-3 text-foreground placeholder:text-muted-foreground rounded-none focus:outline-none focus:border-copper";
  async function suggest(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (running.current) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = guideInputSchema.safeParse({
      space,
      need,
      location: raw["location"],
      area: raw["area"],
      brief: raw["brief"],
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your project details.");
      return;
    }
    if (raw["aiConsent"] !== "on") {
      setError("Please agree to share your project details with the AI guide.");
      return;
    }
    running.current = true;
    setBusy(true);
    setError("");
    setResult(null);
    setSubmitted(parsed.data);
    setHandoff("");
    setStatus("Considering your project…");
    try {
      const response = await fetch("/api/service-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok || !response.body)
        throw new Error("The guide is unavailable. Please try again or call the studio.");
      const reader = response.body.getReader(),
        decoder = new TextDecoder();
      let buffer = "",
        completed = false;
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = guideEventSchema.parse(JSON.parse(line));
        if (event.type === "progress") setStatus(event.message);
        if (event.type === "error") throw new Error(event.message);
        if (event.type === "result") {
          completed = true;
          setResult(event.result);
        }
      };
      while (true) {
        const chunk = await reader.read();
        buffer += decoder.decode(chunk.value, { stream: !chunk.done });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) consume(line);
        if (chunk.done) break;
      }
      consume(buffer);
      if (!completed)
        throw new Error(
          "The suggestion was interrupted. Your details are still here; try again or call the studio.",
        );
    } catch (err) {
      setError(err instanceof Error ? err.message : "The guide is unavailable right now.");
    } finally {
      running.current = false;
      setBusy(false);
      setStatus("");
    }
  }
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!submitted || !result) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const name = String(raw["name"] ?? "").trim(),
      contact = String(raw["contact"] ?? "").trim();
    if (name.length < 2 || raw["consent"] !== "on") {
      setHandoff("Please enter your name and agree to share the enquiry with the studio.");
      return;
    }
    const url = guideWhatsAppUrl(submitted, result, name, contact);
    window.open(url, "_blank", "noopener,noreferrer");
    setHandoff(url);
  }
  return (
    <>
      <section className="container-site pt-36 lg:pt-44 pb-12">
        <p className="eyebrow text-copper-deep mb-5 flex items-center gap-2">
          <Sparkles className="size-4" /> THE STUDIO SERVICE GUIDE
        </p>
        <h1 className="text-5xl lg:text-7xl max-w-4xl">Find your starting point.</h1>
        <p className="mt-6 text-muted-foreground max-w-xl">
          Tell us about your space and what you have in mind.
        </p>
      </section>
      <section className="container-site pb-24 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-start">
        <div>
          <form onSubmit={suggest} className="space-y-8" aria-label="Service guide project brief">
            <fieldset disabled={busy} className="space-y-8 disabled:opacity-65">
              <div>
                <legend className="text-sm font-medium mb-3">What kind of space?</legend>
                <div className="flex flex-wrap gap-2">
                  {guideInputSchema.shape.space.options.map((v) => (
                    <Button
                      key={v}
                      variant="tab"
                      type="button"
                      aria-pressed={space === v}
                      onClick={() => setSpace(v)}
                    >
                      {v}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-3">What would you like help with?</p>
                <div className="flex flex-wrap gap-2">
                  {guideInputSchema.shape.need.options.map((v) => (
                    <Button
                      key={v}
                      variant="tab"
                      type="button"
                      aria-pressed={need === v}
                      onClick={() => setNeed(v)}
                    >
                      {v}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="guide-location" className="text-xs text-muted-foreground">
                    Project location
                  </label>
                  <input
                    id="guide-location"
                    name="location"
                    maxLength={120}
                    className={field}
                    placeholder="City or neighbourhood"
                  />
                </div>
                <div>
                  <label htmlFor="guide-area" className="text-xs text-muted-foreground">
                    Approximate area
                  </label>
                  <input
                    id="guide-area"
                    name="area"
                    maxLength={60}
                    className={field}
                    placeholder="e.g. 1,200 sq ft"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="guide-brief" className="text-sm font-medium">
                  Your project brief
                </label>
                <textarea
                  id="guide-brief"
                  name="brief"
                  className={field}
                  rows={4}
                  minLength={10}
                  maxLength={1800}
                  required
                  placeholder="What needs to change? Tell us about your priorities, your space and any plans you already have."
                />
              </div>
              <label className="flex items-start gap-3 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  name="aiConsent"
                  className="mt-1 size-4 accent-copper shrink-0"
                />
                <span>
                  I agree to share this project brief with the AI service guide. Please leave out
                  sensitive or personal details.{" "}
                  <Link to="/privacy" className="underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </fieldset>
            <Button type="submit" variant="copper" size="lg" disabled={busy}>
              {busy ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
              {busy ? "Considering Your Space" : result ? "Refresh Suggestions" : "Find My Service"}
              <ArrowRight />
            </Button>
            {busy && (
              <p role="status" className="text-sm text-muted-foreground">
                {status}
              </p>
            )}
            {error && (
              <p role="alert" className="text-sm text-copper-deep">
                {error}
              </p>
            )}
          </form>
          {result && (
            <section
              aria-label="Your service suggestions"
              className="border-t border-line mt-12 pt-9"
            >
              <p className="eyebrow text-copper-deep mb-4">A CONSIDERED START</p>
              <h2 className="text-4xl">Your suggested services</h2>
              <p className="text-muted-foreground mt-5">{result.summary}</p>
              <div className="mt-6 space-y-5">
                {result.recommendations.map((r) => {
                  const service = services.find((s) => s.slug === r.slug);
                  if (!service) return null;
                  return (
                    <div key={r.slug} className="border-b border-line pb-5">
                      <Link
                        to="/services/$slug"
                        params={{ slug: r.slug }}
                        className="flex gap-3 items-center font-display text-3xl hover:text-copper-deep"
                      >
                        {service.title}
                        <ArrowUpRight className="size-5 shrink-0" />
                      </Link>
                      <p className="mt-3 text-sm text-muted-foreground">{r.reason}</p>
                    </div>
                  );
                })}
              </div>
              {result.questions.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-2xl mb-3">Worth discussing with the studio</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {result.questions.map((q) => (
                      <li key={q} className="flex gap-3">
                        <span className="text-copper-deep">—</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="mt-6 text-xs text-muted-foreground">
                AI-generated guidance based on the studio’s service information. Scope, feasibility,
                fees and timing need confirmation with the studio.
              </p>
              <form onSubmit={send} className="mt-10 space-y-5" aria-label="Send guide enquiry">
                <h3 className="text-3xl">Take the conversation further.</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="guide-name" className="text-xs text-muted-foreground">
                      Your name *
                    </label>
                    <input
                      id="guide-name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="guide-contact" className="text-xs text-muted-foreground">
                      Contact number or email
                    </label>
                    <input id="guide-contact" name="contact" maxLength={255} className={field} />
                  </div>
                </div>
                <label className="flex gap-3 text-xs text-muted-foreground">
                  <input
                    name="consent"
                    type="checkbox"
                    className="size-4 mt-1 accent-copper shrink-0"
                  />
                  <span>
                    I agree to share my brief, contact details and suggested services with The
                    Studio Infinito via WhatsApp.
                  </span>
                </label>
                <Button variant="architectural" size="lg" type="submit">
                  <MessageCircle /> Continue in WhatsApp <ArrowUpRight />
                </Button>
                {handoff && (
                  <p role="status" className="text-sm text-muted-foreground">
                    {handoff.startsWith("https:") ? (
                      <>
                        <a
                          href={handoff}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-copper-deep"
                        >
                          Open your enquiry in WhatsApp
                        </a>
                        . Press send there to deliver it; nothing has been sent automatically.
                      </>
                    ) : (
                      handoff
                    )}
                  </p>
                )}
              </form>
            </section>
          )}
        </div>
        <aside className="lg:sticky lg:top-32">
          <ConceptImage image="planning" className="aspect-[4/3] rounded-lg" />
          <div className="mt-7">
            <p className="eyebrow text-copper-deep mb-4">DESIGN · PLANNING · EXECUTION</p>
            <h2 className="text-3xl">A clearer first conversation.</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              From a single layout to a complete interior, the right scope begins with understanding
              your space.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">Prefer to talk directly?</p>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-3 text-sm text-copper-deep mt-2"
            >
              <Phone className="size-4" />
              {site.phoneDisplay}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
