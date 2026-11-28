import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Branded shield favicon as an inline SVG data URL — no asset file needed.
 * Matches the ShieldCheck icon + blue→indigo gradient used in the header.
 */
const FAVICON_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#3b82f6"/>
          <stop offset="1" stop-color="#4f46e5"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#g)"/>
      <path d="M16 6l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V9l8-3z"
            fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
      <path d="M12.5 16.2l2.6 2.6 4.9-5"
            fill="none" stroke="#fff" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  );

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "AuditorAI | Website Audit Platform",
    template: "%s | AuditorAI",
  },
  description:
    "AuditorAI helps developers identify website issues, analyze SEO, check accessibility, and improve website quality.",
  applicationName: "AuditorAI",
  keywords: [
    "Website Audit",
    "SEO Audit",
    "Accessibility Testing",
    "Performance Testing",
    "Playwright",
    "AuditorAI",
  ],
  authors: [{ name: "AuditorAI" }],
  creator: "AuditorAI",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [{ url: FAVICON_SVG, type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    siteName: "AuditorAI",
    title: "AuditorAI | Website Audit Platform",
    description:
      "Scan local websites for SEO, accessibility, performance, responsive and crawling issues.",
  },
  twitter: {
    card: "summary",
    title: "AuditorAI | Website Audit Platform",
    description:
      "Scan local websites for SEO, accessibility, performance, responsive and crawling issues.",
  },
  formatDetection: {
    // Prevents Safari/iOS from auto-linking port numbers like :3000
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d19",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[#080d19] text-slate-100 selection:bg-blue-500/30">
        {children}
      </body>
    </html>
  );
}