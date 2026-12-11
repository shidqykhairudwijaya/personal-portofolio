import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24"
    >
      <div className="mb-8">
        <h2
          id="skills-heading"
          className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-[1.75rem]"
        >
          Keahlian Teknis &amp; Perangkat
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
          Perangkat operasional, sistem infrastruktur, dan bahasa pemrograman
          yang digunakan dalam analisis serta pengelolaan keamanan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.domain}
            className="rounded-xl border border-zinc-200/90 bg-white p-6 transition-all duration-150 hover:border-zinc-300 hover:shadow-sm"
          >
            <h3 className="text-sm font-semibold text-zinc-950">
              {group.domain}
            </h3>

            <ul className="mt-4 space-y-2.5 border-t border-zinc-100 pt-4">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
