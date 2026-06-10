import Link from "next/link";

const navItems = [
  { href: "/", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/tags", label: "Tags" },
  { href: "/about", label: "About" },
  { href: "/search", label: "Search" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-bg-muted">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-mono text-sm font-bold text-accent-link hover:no-underline"
        >
          ~ $ whoami<span className="ml-1 text-accent-success">█</span>
        </Link>
        <ul className="flex gap-6 font-mono text-sm text-text-muted">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="transition-colors hover:text-text-primary hover:no-underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
