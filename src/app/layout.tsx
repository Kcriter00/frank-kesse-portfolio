import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frank Kesse Ampadu | Software Developer",
  description:
    "The portfolio of Frank Kesse Ampadu — software developer building practical digital products and thoughtful web experiences.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Frank Kesse Ampadu | Software Developer",
    description: "Building practical digital products through thoughtful engineering.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}