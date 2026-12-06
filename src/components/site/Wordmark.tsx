import { Link } from "@tanstack/react-router";
import { site } from "@/content/site";

export function Wordmark({ large = false }: { large?: boolean }) {
  return (
    <Link to="/" aria-label="The Studio Infinito home" className="inline-block leading-none">
      <span
        className={`block font-display font-medium ${large ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"}`}
      >
        {site.wordmark}
      </span>
      <span
        className={`mt-2 block font-sans uppercase ${large ? "text-xs" : "text-[9px]"} tracking-[0.28em] opacity-75`}
      >
        {site.attribution}
      </span>
    </Link>
  );
}
