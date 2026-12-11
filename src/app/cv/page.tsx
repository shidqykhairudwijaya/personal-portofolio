import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileDown } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PrintCvButton } from "@/components/PrintCvButton";
import { profile, projects, skillGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "CV — Shidqy Khairu Dwijaya | SOC Analyst & Blue Team",
  description:
    "Curriculum Vitae Shidqy Khairu Dwijaya — Mahasiswa Informatika Universitas Singaperbangsa Karawang dengan fokus pada SOC Analyst (Tier 1), Blue Team, analisis log SIEM, dan administrasi server Linux.",
};

export default function CvPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-8 sm:py-14 print:max-w-none print:p-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Portofolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.cvUrl}
              download={profile.cvFileName}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:shadow-sm"
            >
              <FileDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>Unduh PDF</span>
            </a>
            <PrintCvButton />
          </div>
        </div>

        <article className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-10 print:rounded-none print:border-0 print:p-0">
          {/* Header */}
          <header className="border-b border-zinc-200 pb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-zinc-600 sm:text-base">
              {profile.role}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-zinc-600">
              <span>{profile.location}</span>
              <span aria-hidden="true">&bull;</span>
              <a
                href={`mailto:${profile.email}`}
                className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-950"
              >
                {profile.email}
              </a>
              <span aria-hidden="true">&bull;</span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-950"
              >
                GitHub
              </a>
              <span aria-hidden="true">&bull;</span>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-950"
              >
                LinkedIn
              </a>
            </div>
          </header>

          {/* Ringkasan */}
          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Ringkasan Profil
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
              {profile.about}
            </p>
          </section>

          {/* Pendidikan */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Pendidikan
            </h2>
            <div className="mt-2.5 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-sm font-semibold text-zinc-950">
                  {profile.education.institution}
                </h3>
                <p className="text-sm text-zinc-700">
                  {profile.education.degree} &mdash; Fokus:{" "}
                  {profile.education.focus}
                </p>
              </div>
              <span className="font-mono text-xs text-zinc-500">
                {profile.education.location}
              </span>
            </div>
          </section>

          {/* Lab & Proyek Teknis */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Lab Keamanan &amp; Proyek Teknis
            </h2>
            <div className="mt-3 space-y-5">
              {projects.map((project) => (
                <div key={project.id} className="border-l-2 border-zinc-200 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-950">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {project.category} &bull; {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {project.summary}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-zinc-700 sm:text-sm">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-zinc-500">
                    Stack: {project.tags.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Keahlian Teknis */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Keahlian Teknis &amp; Perangkat
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.domain}>
                  <h3 className="text-xs font-semibold text-zinc-950">
                    {group.domain}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                    {group.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
