import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "杨浩｜AI产品经理在线简历",
  description:
    "杨浩在线专业主页：6年B端产品经验，覆盖LIMS、灵活用工、用工合规与AI Agent项目，并提供产品咨询、解决方案、原型及Demo验证服务。",
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
