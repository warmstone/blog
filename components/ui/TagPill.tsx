import Link from "next/link";
import { tagToSlug } from "@/lib/tags";

type ColorVariant = "blue" | "green" | "orange" | "purple";

const colorMap: Record<ColorVariant, string> = {
  blue: "text-accent-link border-accent-link/30 hover:bg-accent-link/10",
  green:
    "text-accent-success border-accent-success/30 hover:bg-accent-success/10",
  orange:
    "text-accent-warning border-accent-warning/30 hover:bg-accent-warning/10",
  purple:
    "text-accent-special border-accent-special/30 hover:bg-accent-special/10",
};

const variantOrder: ColorVariant[] = ["blue", "green", "orange", "purple"];

function variantForTag(tag: string): ColorVariant {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  }
  return variantOrder[Math.abs(hash) % variantOrder.length];
}

interface TagPillProps {
  tag: string;
  count?: number;
  active?: boolean;
}

export function TagPill({ tag, count, active }: TagPillProps) {
  const variant = variantForTag(tag);
  const color = colorMap[variant];

  return (
    <Link
      href={`/tags/${tagToSlug(tag)}`}
      className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-xs transition-colors hover:no-underline ${
        active
          ? "bg-accent-link/20 text-accent-link border-accent-link"
          : color
      }`}
    >
      {tag}
      {count !== undefined && (
        <span className="ml-1 text-text-subtle">({count})</span>
      )}
    </Link>
  );
}
