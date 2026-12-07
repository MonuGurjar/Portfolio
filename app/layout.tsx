import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.voidcore.me"),
  title: "UNKNOWN KERNEL | SOFTWARE ENGINEER & SYSTEMS ARCHITECT",
  description: "Software Engineer specializing in Autonomous AI, Cross-Platform Ecosystems, Linux Systems (sysfs, V4L2, EC), and Native Systems in Rust & Kotlin.",
  keywords: ["Monu Gurjar", "Unknown Kernel", "Software Engineer", "Autonomous AI", "Linux", "Rust", "Kotlin", "Next.js", "sysfs", "V4L2"],
  authors: [{ name: "Monu Gurjar (Unknown Kernel)", url: "https://github.com/MonuGurjar" }],
  openGraph: {
    title: "UNKNOWN KERNEL | SOFTWARE ENGINEER & SYSTEMS ARCHITECT",
    description: "Building complete products, platforms and developer tools. Systems, not just apps.",
    url: "https://portfolio.voidcore.me",
    siteName: "Unknown Kernel Portfolio",
    images: [
      {
        url: "/screen.png",
        width: 1200,
        height: 630,
        alt: "Unknown Kernel Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,600&family=JetBrains+Mono:wght@400;500;600;700&family=Geist:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-[#00ff41] selection:text-[#003907] min-h-screen flex flex-col relative terminal-scroll">
        <div className="scanlines"></div>
        {children}
      </body>
    </html>
  );
}
