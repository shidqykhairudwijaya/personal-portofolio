import { profile } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-zinc-200/80 pt-16 lg:pt-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="lg:col-span-7 xl:col-span-8">
          <h2
            id="about-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-[1.75rem]"
          >
            Tentang Saya
          </h2>

          <div className="mt-4 max-w-3xl space-y-4 text-sm leading-7 text-zinc-700 sm:text-[15px]">
            {profile.aboutDetails.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/90 bg-white p-6 lg:col-span-5 xl:col-span-4">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              Latar Belakang Akademik
            </p>
            <p className="mt-1.5 text-sm font-semibold text-zinc-950">
              {profile.education.degree}
            </p>
            <p className="text-sm text-zinc-700">
              {profile.education.institution}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Fokus: {profile.education.focus}
            </p>
          </div>

          <div className="mt-5 border-t border-zinc-100 pt-5">
            <p className="text-xs font-medium text-zinc-500">
              Fokus Eksplorasi Teknis
            </p>
            <ul className="mt-3 space-y-2.5">
              {profile.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-zinc-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

