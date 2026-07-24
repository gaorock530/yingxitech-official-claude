import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "影袭网络 | Yingxi Tech — AI Agent驱动的企业智能化",
  description:
    "影袭网络技术有限公司，以AI Agent技术为核心，为企业提供从Agent基础设施到行业应用的全栈解决方案。",
  keywords: ["AI Agent", "智能体", "企业AI", "影袭网络", "Yingxi Tech"],
  openGraph: {
    title: "影袭网络 | Yingxi Tech",
    description: "AI Agent驱动的企业智能化",
    siteName: "影袭网络",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh" className="dark" data-scroll-behavior="smooth">
      <body className="bg-surface-darkest text-text-primary antialiased">{children}</body>
    </html>
  );
}
