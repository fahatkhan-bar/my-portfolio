import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "Fahat Bar Khan | AI/ML Engineer & Backend Developer",
  description:
    "Portfolio of Fahat Bar Khan, an AI/ML Engineer & Backend Developer building scalable APIs, intelligent systems, and automation.",
  metadataBase: new URL("https://fahat.bar"),
  openGraph: {
    title: "Fahat Bar Khan | AI/ML Engineer & Backend Developer",
    description:
      "AI and backend engineer crafting scalable APIs, ML systems, and automation for modern businesses.",
    url: "https://fahat.bar",
    type: "website",
    siteName: "Fahat Bar Khan Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Fahat Bar Khan Portfolio OG Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fahat Bar Khan | AI/ML Engineer & Backend Developer",
    description:
      "AI/ML Engineer & Backend Developer building intelligent systems and automation.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${plex.variable} bg-black text-white antialiased selection:bg-[#6a4fff]/40`}
      >
        {children}
      </body>
    </html>
  );
}
