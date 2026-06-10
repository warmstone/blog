import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About me — skills, experience, and contact",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-[32px] font-bold leading-tight text-text-primary">
        About
      </h1>

      <div className="mt-10 space-y-9">
        {/* Intro */}
        <section>
          <h2 className="text-sm font-medium text-text-muted">Name</h2>
          <p className="mt-2 text-lg font-semibold text-text-primary">
            Your Name
          </p>
          <p className="mt-1 text-text-body">Full-Stack Developer</p>
        </section>

        {/* Description */}
        <section>
          <h2 className="text-sm font-medium text-text-muted">Description</h2>
          <p className="mt-2 text-text-body leading-relaxed">
            专注于 Web 性能优化和系统编程。相信好的工程师不仅要能写代码，更要能清楚地解释技术决策背后的权衡。
            这个博客是我思考、实验和复盘的空间。
          </p>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-sm font-medium text-text-muted">Skills</h2>
          <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
            {["TypeScript", "React", "Next.js", "Rust", "Go", "Python"].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/5 bg-bg-muted px-2.5 py-0.5 text-text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-sm font-medium text-text-muted">Experience</h2>
          <div className="mt-2 space-y-3">
            <div>
              <p className="text-sm font-semibold text-text-primary">
                Sr. Frontend Engineer @ SomeCompany
              </p>
              <p className="text-xs text-text-muted">2024 — Present</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-text-primary">
                Full-Stack Developer @ AnotherCompany
              </p>
              <p className="text-xs text-text-muted">2021 — 2024</p>
            </div>
          </div>
        </section>

        {/* Links */}
        <section>
          <h2 className="text-sm font-medium text-text-muted">Links</h2>
          <div className="mt-2 space-y-1 text-sm">
            <p>
              GitHub:{" "}
              <a
                href="https://github.com"
                className="text-accent-link underline-offset-3 hover:text-text-primary"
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
                className="text-accent-link underline-offset-3 hover:text-text-primary"
              >
                hi@example.com
              </a>
            </p>
          </div>
        </section>

        {/* Selected posts */}
        <section>
          <h2 className="text-sm font-medium text-text-muted">
            Selected posts
          </h2>
          <div className="mt-2 space-y-1">
            <Link
              href="/posts/hello-world"
              className="block text-sm font-medium text-accent-link underline-offset-3 hover:text-text-primary"
            >
              → 博客上线：从零搭建程序员个人站点
            </Link>
            <Link
              href="/posts/docker-m1-crash"
              className="block text-sm font-medium text-accent-link underline-offset-3 hover:text-text-primary"
            >
              → Docker Desktop 在 M1 Mac 上的诡异崩溃
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
