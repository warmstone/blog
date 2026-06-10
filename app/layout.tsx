import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "~/blog",
    template: "%s | ~/blog",
  },
  description: "技术文章、踩坑日记、项目展示。",
  openGraph: {
    siteName: "~/blog",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary",
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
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
