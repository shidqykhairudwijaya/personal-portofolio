import { SmoothScrollAnchor } from "@/components/SmoothScrollAnchor";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8 print:hidden">
      <div className="flex w-full flex-col items-center gap-3 px-5 text-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="hidden sm:block" aria-hidden="true" />
        <p className="font-mono text-xs text-zinc-500">
          &copy; {profile.copyrightYear} {profile.name} &bull;{" "}
          {profile.location}
        </p>
        <SmoothScrollAnchor
          href="#top"
          className="font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 sm:justify-self-end"
        >
          Back to top &uarr;
        </SmoothScrollAnchor>
      </div>
    </footer>
  );
}
