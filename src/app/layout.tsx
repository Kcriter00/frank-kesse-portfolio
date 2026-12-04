import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Frank Kesse Ampadu | Software Developer",
    template: "%s | Frank Kesse Ampadu"
  },
  description:
    "The portfolio of Frank Kesse Ampadu — software developer building practical digital products and thoughtful web experiences.",
  applicationName: "Frank Kesse Ampadu Portfolio",
  keywords: [
    "Frank Kesse Ampadu",
    "Software Developer",
    "Web Developer",
    "Ghana",
    "Next.js",
    "TypeScript",
    "Java",
    "Flutter"
  ],
  openGraph: {
    title: "Frank Kesse Ampadu | Software Developer",
    description: "Building practical digital products through thoughtful engineering.",
    type: "website",
    locale: "en_GH"
  },
  twitter: {
    card: "summary",
    title: "Frank Kesse Ampadu | Software Developer",
    description: "Building practical digital products through thoughtful engineering."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#090b0a",
  colorScheme: "dark"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}