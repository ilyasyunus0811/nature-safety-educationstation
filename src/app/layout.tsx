import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "自然异闻录",
  description: "生命安全教育平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-slate-50" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
