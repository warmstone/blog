import type { ReactNode } from "react";

type CalloutType = "note" | "tip" | "warning" | "danger";

interface CalloutProps {
  type?: CalloutType;
  children: ReactNode;
}

const styles: Record<CalloutType, { border: string; bg: string; icon: string }> = {
  note: {
    border: "border-accent-link",
    bg: "bg-accent-link/[0.03]",
    icon: "ℹ",
  },
  tip: {
    border: "border-accent-success",
    bg: "bg-accent-success/[0.03]",
    icon: "✓",
  },
  warning: {
    border: "border-accent-warning",
    bg: "bg-accent-warning/[0.03]",
    icon: "⚠",
  },
  danger: {
    border: "border-accent-danger",
    bg: "bg-accent-danger/[0.03]",
    icon: "✕",
  },
};

export function Callout({ type = "note", children }: CalloutProps) {
  const s = styles[type];

  return (
    <aside
      className={`my-6 rounded-md border-l-2 ${s.border} ${s.bg} p-4`}
      role={type === "danger" || type === "warning" ? "alert" : "note"}
    >
      <div className="flex gap-3">
        <span className="font-mono text-xs" aria-hidden="true">
          {s.icon}
        </span>
        <div className="min-w-0 text-sm">{children}</div>
      </div>
    </aside>
  );
}
