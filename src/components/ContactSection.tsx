import { FileDown, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24"
    >
      <div className="flex flex-col gap-6 rounded-xl border border-zinc-200/90 bg-white p-6 transition-all duration-150 hover:border-zinc-300 hover:shadow-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <h2
            id="contact-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-950"
          >
            Terbuka untuk Diskusi &amp; Kesempatan Magang
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 sm:text-base">
            Saat ini saya terbuka untuk peluang magang sebagai{" "}
            <span className="font-medium text-zinc-950">
              SOC Analyst (Tier 1) / Blue Team
            </span>{" "}
            maupun kolaborasi teknis terkait pemantauan log, infrastruktur
            Linux, dan keamanan sistem.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Email</span>
            </a>

            <a
              href={profile.cvUrl}
              download={profile.cvFileName}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:shadow-sm"
            >
              <FileDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>Unduh CV</span>
            </a>
          </div>

          <span className="font-mono text-xs text-zinc-500">
            {profile.email}
          </span>
        </div>
      </div>
    </section>
  );
}
