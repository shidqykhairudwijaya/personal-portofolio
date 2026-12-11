import { FileText, FolderGit2, ArrowUpRight } from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/data/portfolio";

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "border-emerald-200/80 bg-emerald-50 text-emerald-700",
  "In Progress": "border-amber-200/80 bg-amber-50 text-amber-700",
};

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 transition-all duration-150 hover:border-zinc-300 hover:shadow-sm sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-zinc-500">
            {project.category}
          </span>

          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusStyles[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
          {project.summary}
        </p>

        <ul className="mt-5 space-y-2.5 border-l-2 border-zinc-200 pl-4">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="text-sm leading-relaxed text-zinc-700"
            >
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-zinc-100 pt-4">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600"
          >
            <FolderGit2 className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            <span>Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
          </a>

          {project.reportUrl && (
            <a
              href={project.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600"
            >
              <FileText className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>Incident Report</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
