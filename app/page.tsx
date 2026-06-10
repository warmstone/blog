import { getAllPosts, getFeaturedProjects, getAllTags } from "@/lib/content";
import { PostCard } from "@/components/post/PostCard";
import { TagPill } from "@/components/ui/TagPill";
import Link from "next/link";

export default function HomePage() {
  const posts = getAllPosts();
  const featuredProjects = getFeaturedProjects();
  const tags = getAllTags();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Main content */}
        <div className="flex-1">
          {/* Personal intro */}
          <section className="mb-10">
            <h1 className="font-mono text-2xl font-bold text-text-primary">
              $ whoami
            </h1>
            <p className="mt-3 max-w-lg text-text-body">
              Full-Stack 开发者，专注于 Web 性能和系统编程。这里记录技术思考、踩坑经历和项目实践。
            </p>
            <div className="mt-4 flex gap-4 font-mono text-sm text-text-muted">
              <Link
                href="/about"
                className="text-accent-link hover:underline"
              >
                → About
              </Link>
              <Link
                href="/projects"
                className="text-accent-link hover:underline"
              >
                → Projects
              </Link>
            </div>
          </section>

          {/* Post list */}
          <section>
            <div className="mb-6 font-mono text-xs text-text-subtle">
              $ ls -lt ./posts/ | head -{posts.length}
            </div>
            {posts.length === 0 ? (
              <p className="font-mono text-sm text-text-muted">
                No posts yet.
              </p>
            ) : (
              posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          {/* Tags */}
          <section>
            <h2 className="font-mono text-xs text-text-subtle">$ ls tags/</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {tags.slice(0, 15).map(({ tag, count }) => (
                <TagPill key={tag} tag={tag} count={count} />
              ))}
            </div>
            {tags.length > 15 && (
              <Link
                href="/tags"
                className="mt-2 inline-block font-mono text-xs text-accent-link hover:underline"
              >
                View all tags →
              </Link>
            )}
          </section>

          {/* Featured projects */}
          {featuredProjects.length > 0 && (
            <section className="mt-8">
              <h2 className="font-mono text-xs text-text-subtle">
                $ cat featured-projects
              </h2>
              <ul className="mt-3 space-y-2">
                {featuredProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-mono text-sm text-accent-link hover:underline"
                    >
                      ▸ {project.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {project.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}
