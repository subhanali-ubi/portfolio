import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { PortfolioPage } from "@/components/PortfolioPage";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Subhan Ali | Senior Software Engineer & Cloud Architect",
  description:
    "Portfolio of Subhan Ali — Senior Software Engineer, Full Stack Engineer, and AWS Certified Solutions Architect specializing in MERN stack, cloud architecture, and scalable SaaS systems.",
  keywords: [
    "Subhan Ali",
    "Software Engineer",
    "Cloud Architect",
    "Full Stack Developer",
    "MERN Stack",
    "AWS",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Subhan Ali" }],
  icons: {
    icon: [
      { url: "/assets/images/subhanali.png", type: "image/png" },
    ],
    apple: "/assets/images/subhanali.png",
    shortcut: "/assets/images/subhanali.png",
  },
  openGraph: {
    title: "Subhan Ali | Senior Software Engineer & Cloud Architect",
    description:
      "Building scalable cloud-native systems, AI-powered platforms, and production-grade digital experiences.",
    type: "website",
    images: [{ url: "/assets/images/subhanali.png", alt: "Subhan Ali" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
