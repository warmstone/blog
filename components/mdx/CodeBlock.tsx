"use client";

import { useState, useCallback } from "react";

interface CodeBlockProps {
  filename?: string;
  children?: React.ReactNode;
  "data-language"?: string;
  "data-line-numbers"?: string;
  raw?: string;
}

export function CodeBlock({
  filename,
  children,
  "data-language": lang,
  raw,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const text = raw ?? extractText(children);
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [raw, children]);

  return (
    <figure className="group relative my-6 overflow-hidden rounded-md border border-white/[0.06] bg-bg-surface">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-bg-elevated/60 px-4 py-2 font-mono text-xs text-text-muted">
        <span>
          {lang && <span className="text-accent-link">{lang}</span>}
          {filename && (
            <span className="text-text-muted"> {filename}</span>
          )}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-text-muted transition-colors duration-150 hover:text-text-body focus-visible:outline-2 focus-visible:outline-accent-link"
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      {/* Code content */}
      <div className="overflow-x-auto">
        <pre className="p-4 text-sm leading-relaxed">{children}</pre>
      </div>
    </figure>
  );
}

/** Extract text from React children tree (for copy fallback) */
function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return extractText((node as any).props.children);
  }
  return "";
}
