import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "~/blog — 技术文章、踩坑日记、项目展示";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1a1a1a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#e8d5b7",
            letterSpacing: "-0.02em",
          }}
        >
          ~/blog
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#a09080",
            marginTop: 20,
          }}
        >
          技术文章 · 踩坑日记 · 项目展示
        </div>
      </div>
    ),
  );
}
