import type { ReactElement } from "react";

interface MdxRendererProps {
  content: ReactElement;
}

export function MdxRenderer({ content }: MdxRendererProps) {
  return <div className="prose-custom">{content}</div>;
}
