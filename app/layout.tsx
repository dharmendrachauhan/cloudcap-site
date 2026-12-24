import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const description =
  "Free Microsoft 365 and email security tools from CloudCap Technologies: email security check, DMARC and DNS lookup, header analyzer, tenant lookup, secret sharing and admin utilities.";

export const metadata: Metadata = {
  metadataBase: new URL("https://m365pro.io"),
  title: "Free Microsoft 365 & Email Security Tools | CloudCap Technologies",
  description,
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://m365pro.io",
    siteName: "CloudCap Technologies",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "CloudCap Technologies — Microsoft 365, Azure & Cybersecurity Consulting" }],
    title: "Free Microsoft 365 & Email Security Tools | CloudCap Technologies",
    description,
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title: "Free Microsoft 365 & Email Security Tools | CloudCap Technologies",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1e19",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Saved theme, applied before paint */}
        <script src="/theme.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
