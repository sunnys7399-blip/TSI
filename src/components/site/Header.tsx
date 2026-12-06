import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./Wordmark";
import { navItems } from "@/content/site";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === "/";
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  const darkText = !home || scrolled || open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${darkText ? "bg-background/95 text-charcoal border-b border-line backdrop-blur-md" : "bg-transparent text-ivory"}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-ivory text-charcoal px-4 py-2"
      >
        Skip to content
      </a>
      <div className="container-site flex h-22 lg:h-26 items-center justify-between gap-6">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="text-xs uppercase tracking-[0.13em] relative py-2 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-copper after:transition-all hover:after:w-full"
              activeProps={{ className: "after:w-full" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            asChild
            variant={darkText ? "architectural" : "hero"}
            size="lg"
            className="hidden sm:inline-flex text-xs"
          >
            <Link to="/contact">
              Let's Talk <ArrowUpRight />
            </Link>
          </Button>
          <Button
            variant="nav"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
            className="xl:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="xl:hidden container-site py-6 border-t border-line bg-background max-h-[calc(100dvh-88px)] overflow-auto"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex justify-between items-center py-3 font-display text-3xl border-b border-line"
            >
              {item.label}
              <ArrowUpRight className="size-4 text-copper-deep" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
