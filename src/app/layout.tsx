import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "自然异闻录 — 跨学科生命安全教育平台",
  description: "沉浸式生命安全与健康教育互动平台，通过五大自然灾害场景学习正确的决策与价值观。融合AI助教、视频资源和三维地球视图。",
  keywords: ["生命教育", "安全教育", "跨学科教学", "互动学习", "AI助教", "自然灾害"],
  authors: [{ name: "自然异闻录团队" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
  openGraph: {
    title: "自然异闻录 — 跨学科生命安全教育平台",
    description: "沉浸式生命安全与健康教育互动平台",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "自然异闻录",
    description: "沉浸式生命安全与健康教育互动平台",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;700;900&family=Noto+Sans+SC:wght@300;400;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
