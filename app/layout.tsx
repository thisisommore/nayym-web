import type { Metadata } from "next";
import "./globals.css";
import { ThemeInit } from "./components/ThemeInit";

export const metadata: Metadata = {
  title: "Nayym - ENS Skill Store",
  description:
    "Browse, publish, and install skills on ENS domains. The decentralized store for AI skills, files, and content.",
  keywords: ["ENS", "skills", "decentralized", "IPFS", "Ethereum", "nayym", "AI skills"],
  authors: [{ name: "Nayym" }],
  creator: "Nayym",
  publisher: "Nayym",
  robots: "index, follow",
  metadataBase: new URL("https://nayym.xyz"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nayym.xyz",
    siteName: "Nayym",
    title: "Nayym - ENS Skill Store",
    description:
      "Browse, publish, and install skills on ENS domains. The decentralized store for AI skills, files, and content.",
    images: [
      {
        url: "/nayym-og.png",
        width: 1200,
        height: 630,
        alt: "Nayym - ENS Skill Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nayym - ENS Skill Store",
    description:
      "Browse, publish, and install skills on ENS domains. The decentralized store for AI skills, files, and content.",
    images: ["/nayym-og.png"],
    creator: "@nayym",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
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
