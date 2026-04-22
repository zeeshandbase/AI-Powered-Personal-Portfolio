import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zeeshan Haider | AI Engineer & Python Developer",
  description:
    "Portfolio of Zeeshan Haider — AI Engineer specializing in Generative AI, Agentic RAG, Multi-Agent Workflows, and Python development. Currently at NAVTTC.",
  keywords: [
    "AI Engineer",
    "Python Developer",
    "Agentic RAG",
    "Multi-Agent AI",
    "MCP",
    "FastAPI",
    "Lahore",
    "NAVTTC",
  ],
  authors: [{ name: "Zeeshan Haider" }],
  openGraph: {
    title: "Zeeshan Haider | AI Engineer",
    description: "AI Engineer specializing in Generative AI & Agentic workflows",
    type: "website",
  },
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
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
