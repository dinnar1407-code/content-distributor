import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Distributor — 一键发布，多平台直达",
  description: "Publish Once, Reach Everywhere — 一键分发内容到 Telegram、Twitter/X、微信公众号等多个平台",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body className="antialiased">{children}</body>
    </html>
  );
}
