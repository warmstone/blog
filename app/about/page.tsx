import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About me — skills, experience, and contact",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-mono text-2xl font-bold text-text-primary">
        $ man about
      </h1>

      <div className="mt-8 space-y-8">
        {/* Intro */}
        <section>
          <h2 className="font-mono text-sm text-text-subtle">## NAME</h2>
          <p className="mt-2 text-lg font-semibold text-text-primary">
            Your Name
          </p>
          <p className="mt-1 text-text-body">Full-Stack Developer</p>
        </section>

        {/* Description */}
        <section>
          <h2 className="font-mono text-sm text-text-subtle">## DESCRIPTION</h2>
          <p className="mt-2 text-text-body leading-relaxed">
            专注于 Web 性能优化和系统编程。相信好的工程师不仅要能写代码，更要能清楚地解释技术决策背后的权衡。
            这个博客是我思考、实验和复盘的空间。
          </p>
        </section>

        {/* Skills */}
        <section>
          <h2 className="font-mono text-sm text-text-subtle">## SKILLS</h2>
          <div className="mt-2 flex flex-wrap gap-2 font-mono text-sm">
            <span className="text-accent-link">TypeScript</span>
            <span className="text-text-muted">·</span>
            <span className="text-accent-link">React</span>
            <span className="text-text-muted">·</span>
            <span className="text-accent-link">Next.js</span>
            <span className="text-text-muted">·</span>
            <span className="text-accent-link">Rust</span>
            <span className="text-text-muted">·</span>
            <span className="text-accent-link">Go</span>
            <span className="text-text-muted">·</span>
            <span className="text-accent-link">Python</span>
          </div>
        </section>

        {/* Experience */}
        <section>
          <h2 className="font-mono text-sm text-text-subtle">## EXPERIENCE</h2>
          <div className="mt-2 space-y-3">
            <div>
              <p className="font-mono text-sm text-text-primary">
                Sr. Frontend Engineer @ SomeCompany
              </p>
              <p className="text-xs text-text-muted">2024 — Present</p>
            </div>
            <div>
              <p className="font-mono text-sm text-text-primary">
                Full-Stack Developer @ AnotherCompany
              </p>
              <p className="text-xs text-text-muted">2021 — 2024</p>
            </div>
          </div>
        </section>

        {/* Links */}
        <section>
          <h2 className="font-mono text-sm text-text-subtle">## LINKS</h2>
          <div className="mt-2 space-y-1 font-mono text-sm">
            <p>
              GitHub:{" "}
              <a
                href="https://github.com"
                className="text-accent-link hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/yourname
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:hi@example.com"
                className="text-accent-link hover:underline"
              >
                hi@example.com
              </a>
            </p>
          </div>
        </section>

        {/* Selected posts */}
        <section>
          <h2 className="font-mono text-sm text-text-subtle">
            ## SELECTED POSTS
          </h2>
          <div className="mt-2 space-y-1">
            <Link
              href="/posts/hello-world"
              className="block font-mono text-sm text-accent-link hover:underline"
            >
              → 博客上线：从零搭建程序员个人站点
            </Link>
            <Link
              href="/posts/docker-m1-crash"
              className="block font-mono text-sm text-accent-link hover:underline"
            >
              → Docker Desktop 在 M1 Mac 上的诡异崩溃
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
