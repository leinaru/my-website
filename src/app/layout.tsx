import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "作品集 | 创意开发者",
  description: "展示我的项目作品、设计作品和技能 - 一个创意个性的作品集网站",
  keywords: ["作品集", "开发者", "设计师", "React", "Next.js", "UI/UX"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
