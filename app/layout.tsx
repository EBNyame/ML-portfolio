import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Exodus Blessed Nyame | Geospatial AI Engineer",
  description: "Portfolio of Exodus Blessed Nyame, an aspiring Geospatial Machine Learning & AI Engineer.",
};

import { Navbar } from "@/components/ui/Navbar";

import { Background3D } from "@/components/3d/Background3D";
import { TerminalBot } from "@/components/ui/TerminalBot";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          outfit.variable,
          "antialiased font-sans bg-slate-950 text-slate-100 relative"
        )}
      >
        <Background3D />
        <Navbar />
        <TerminalBot />
        {children}
      </body>
    </html>
  );
}
