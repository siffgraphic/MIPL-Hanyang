import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MIPL — Metabolism & Integrative Physiology Laboratory",
  description:
    "A biology laboratory studying cellular stress, tissue architecture, and regenerative signals.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
