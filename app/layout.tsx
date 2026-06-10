import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "~/blog",
    template: "%s | ~/blog",
  },
  description: "技术文章、踩坑日记、项目展示。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="bg-bg-primary text-text-body">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
