import type { Metadata } from "next";
import "./globals.css";
import { ThemeInit } from "./components/ThemeInit";

export const metadata: Metadata = {
  title: "Nayym - ENS Skill Store",
  description: "Browse skills published on ENS domains",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeInit />
        {children}
      </body>
    </html>
  );
}
