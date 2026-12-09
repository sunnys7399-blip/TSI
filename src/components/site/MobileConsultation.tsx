import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { studioWhatsApp } from "@/lib/enquiry";

export function MobileConsultation() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const contact = document
        .querySelector('[aria-label="Project enquiry"]')
        ?.getBoundingClientRect();
      setVisible(
        window.scrollY > 420 &&
          !document.getElementById("mobile-navigation") &&
          !(contact && contact.top < window.innerHeight && contact.bottom > 0),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new MutationObserver(update);
    observer.observe(document.querySelector("header") ?? document.body, {
      childList: true,
      subtree: true,
    });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [pathname]);
  if (!visible || pathname === "/contact" || pathname === "/guide") return null;
  return (
    <aside
      aria-label="Consultation actions"
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden border-t border-line bg-background/95 backdrop-blur-md px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] flex gap-2"
    >
      <Button asChild variant="copper" className="flex-1 h-11 text-xs">
        <Link to="/contact">
          Discuss Your Project <ArrowUpRight />
        </Link>
      </Button>
      <Button asChild variant="architectural" className="h-11 text-xs">
        <a href={studioWhatsApp} target="_blank" rel="noopener noreferrer">
          <MessageCircle /> WhatsApp Us
        </a>
      </Button>
    </aside>
  );
}
