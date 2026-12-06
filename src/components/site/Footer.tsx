import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { site, navItems } from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-charcoal-deep text-ivory pt-16 pb-6">
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] pb-14">
          <div>
            <Wordmark large />
            <p className="text-sm mt-7 text-ivory/65 max-w-xs">{site.tagline}</p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 content-start gap-x-8 gap-y-3"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-ivory/75 hover:text-copper-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="text-sm text-ivory/65">
            <p className="eyebrow text-copper-soft mb-5">Visit the Studio</p>
            <address className="not-italic">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 text-ivory mt-4 hover:text-copper-soft"
            >
              {site.phoneDisplay}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
        <div className="border-t border-line-dark py-5 flex flex-col sm:flex-row gap-3 sm:justify-between text-[11px] text-ivory/50">
          <p>© 2026 The Studio Infinito. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-ivory">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
