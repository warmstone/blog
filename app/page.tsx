import { getAllPosts, getFeaturedProjects, getAllTags } from "@/lib/content";
import { PostCard } from "@/components/post/PostCard";
import { TagPill } from "@/components/ui/TagPill";
import Link from "next/link";

export default function HomePage() {
  const posts = getAllPosts();
  const featuredProjects = getFeaturedProjects();
  const tags = getAllTags();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="flex flex-col gap-12 lg:flex-row">
        {/* Main content */}
        <div className="flex-1">
          {/* Personal intro */}
          <section className="mb-12">
            <h1 className="text-[28px] font-bold leading-tight text-text-primary">
              Full-Stack 开发者，专注于 Web 性能和系统编程。
            </h1>
            <p className="mt-4 max-w-2xl text-text-body">
              偶尔写点 Golang 和 Rust。这里记录技术思考、踩坑经历和项目实践。
            </p>
            <div className="mt-5 flex gap-4 text-sm font-medium text-text-muted">
              <Link
                href="/about"
                className="text-accent-link underline-offset-3 hover:text-text-primary"
              >
                → About
              </Link>
              <Link
                href="/projects"
                className="text-accent-link underline-offset-3 hover:text-text-primary"
              >
                → Projects
              </Link>
            </div>
          </section>

          {/* Post list */}
          <section>
            <div className="mb-4 font-mono text-[13px] text-text-subtle">
              $ ls -lt ./posts/ | head -{posts.length}
            </div>
            {posts.length === 0 ? (
                <p className="text-sm text-text-muted">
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
            <h2 className="text-[13px] font-medium text-text-muted">标签</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {tags.slice(0, 15).map(({ tag, count }) => (
                <TagPill key={tag} tag={tag} count={count} />
              ))}
            </div>
            {tags.length > 15 && (
              <Link
                href="/tags"
                className="mt-3 inline-block text-xs font-medium text-accent-link underline-offset-3 hover:text-text-primary"
              >
                View all tags →
              </Link>
            )}
          </section>

          {/* Featured projects */}
          {featuredProjects.length > 0 && (
            <section className="mt-8">
              <h2 className="text-[13px] font-medium text-text-muted">
                精选项目
              </h2>
              <ul className="mt-3 space-y-2">
                {featuredProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-medium text-text-primary underline-offset-3 hover:text-accent-link"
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
