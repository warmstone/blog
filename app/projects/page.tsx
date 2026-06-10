import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content";
import Link from "next/link";
import { TagPill } from "@/components/ui/TagPill";

export const metadata: Metadata = {
  title: "Projects",
  description: "Open source projects and experiments",
};

const statusLabel: Record<string, string> = {
  active: "active",
  archived: "archived",
  experimental: "experimental",
};

const statusColor: Record<string, string> = {
  active: "text-accent-success",
  archived: "text-text-muted",
  experimental: "text-accent-warning",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-[28px] font-bold leading-tight text-text-primary">
        Projects
      </h1>
      <p className="mt-2 text-text-muted">{projects.length} projects</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="rounded-xl border border-white/[0.06] bg-bg-surface p-5 transition-[background-color,box-shadow] duration-150 hover:bg-bg-elevated hover:shadow-[0_12px_36px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-start justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-accent-link hover:no-underline"
                >
                  {project.title}
                </Link>
              </h2>
              <span
                className={`font-mono text-xs ${statusColor[project.status]}`}
              >
                {statusLabel[project.status]}
              </span>
            </div>

            <p className="mt-2 text-sm text-text-muted">
              {project.description}
            </p>

            {project.stack.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-accent-success">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <TagPill key={tag} tag={tag} />
              ))}
            </div>

            <div className="mt-4 flex gap-4 text-xs font-medium">
              {project.links.github && (
                <a
                  href={project.links.github}
                  className="text-accent-link underline-offset-3 hover:text-text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                >
                  → GitHub
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  className="text-accent-link underline-offset-3 hover:text-text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                >
                  → Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
