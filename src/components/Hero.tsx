import { ArrowDown, ArrowUpRight, FileDown } from "lucide-react";
import { SmoothScrollAnchor } from "@/components/SmoothScrollAnchor";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="max-w-4xl pt-2 sm:pt-4">
      <p className="text-sm font-medium text-zinc-500 sm:text-[15px]">
        {profile.role}
      </p>

      <h1
        id="hero-title"
        className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
      >
        {profile.name}
      </h1>

      <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-zinc-800 sm:text-2xl sm:leading-relaxed">
        &ldquo;{profile.headline}&rdquo;
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <SmoothScrollAnchor
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <span>Lihat Lab &amp; Proyek</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </SmoothScrollAnchor>

        <a
          href={profile.cvUrl}
          download={profile.cvFileName}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <FileDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
          <span>Unduh CV</span>
        </a>

        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
        </a>

        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
