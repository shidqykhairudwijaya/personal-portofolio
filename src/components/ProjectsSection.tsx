import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24"
    >
      <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
        <div>
          <h2
            id="projects-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-[1.75rem]"
          >
            Lab Keamanan &amp; Proyek Teknis
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
            Dokumentasi eksperimen Blue Team, automasi host monitoring,
            administrasi infrastruktur Linux, dan pengamanan arsitektur aplikasi.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
