import type { Metadata } from "next";
import { siteContent } from "./content";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: `${siteContent.name} — ${siteContent.role}`,
  description: siteContent.description,
  alternates: {
    canonical: `${basePath}/`,
  },
  openGraph: {
    title: `${siteContent.name} — ${siteContent.role}`,
    description: siteContent.description,
    url: `${basePath}/`,
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary",
    title: `${siteContent.name} — ${siteContent.role}`,
    description: siteContent.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
