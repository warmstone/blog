import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, getAllProjects } from "@/lib/content";
import { getCanonicalUrl } from "@/lib/seo";
import { renderMdx } from "@/lib/mdx";
import { MdxRenderer } from "@/components/mdx/MdxRenderer";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "website",
      url: `/projects/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
    },
  };
}

function ProjectJsonLd({
  project,
  url,
}: {
  project: {
    title: string;
    description: string;
    date: string;
    stack: string[];
    links: { github?: string; demo?: string };
  };
  url: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    dateCreated: project.date,
    programmingLanguage: project.stack,
    codeRepository: project.links.github,
    url,
    sameAs: project.links.demo,
    author: { "@type": "Person", name: "warmstone" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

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

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const content = await renderMdx("projects", slug);

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/projects"
        className="text-sm font-medium text-accent-link underline-offset-3 hover:text-text-primary"
      >
        ← cd ../projects
      </Link>

      <article className="mt-8 max-w-[720px]">
        <header className="mb-8">
          <h1 className="text-[32px] font-bold leading-tight text-text-primary">
            {project.title}
          </h1>
          <p className="mt-2 text-text-muted">{project.description}</p>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className={statusColor[project.status]}>
              {statusLabel[project.status]}
            </span>
            {project.stack.length > 0 && (
              <span className="text-accent-success">
                {project.stack.join(" · ")}
              </span>
            )}
          </div>

          <div className="mt-4 flex gap-4 text-sm font-medium">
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
            {project.links.article && (
              <a
                href={project.links.article}
                className="text-accent-link underline-offset-3 hover:text-text-primary"
                aria-label={`Article about ${project.title}`}
              >
                → Article
              </a>
            )}
          </div>
        </header>

        <ProjectJsonLd
          project={project}
          url={getCanonicalUrl(`/projects/${slug}`)}
        />

        <MdxRenderer content={content} />
      </article>
    </main>
  );
}
