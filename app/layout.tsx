import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naym - ENS Skill Store",
  description: "Browse and publish skills on ENS domains",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
