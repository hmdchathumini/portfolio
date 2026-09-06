import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeInitScript } from "@/components/ThemeInitScript";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dinithi Chathumini – IT Undergraduate & Software Engineering Intern Candidate",
  description:
    "Portfolio of Dinithi Chathumini, an Information Technology undergraduate at the University of Moratuwa. Full-stack developer working with Java, TypeScript, Next.js, Spring Boot, and IoT. Open to Software Engineering internships.",
  keywords: [
    "Dinithi Chathumini",
    "Software Engineering intern",
    "IT undergraduate",
    "University of Moratuwa",
    "full-stack developer",
    "Next.js",
    "Spring Boot",
    "TypeScript",
    "Java",
  ],
  authors: [{ name: "Dinithi Chathumini" }],
  openGraph: {
    title: "Dinithi Chathumini – IT Undergraduate & Software Engineering Intern Candidate",
    description:
      "Portfolio of Dinithi Chathumini, an Information Technology undergraduate at the University of Moratuwa specialising in full-stack web development.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Dinithi Chathumini – IT Undergraduate",
    description:
      "Full-stack developer and IT undergraduate at the University of Moratuwa. Open to Software Engineering internships.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeInitScript />
        {children}
      </body>
    </html>
  );
}
