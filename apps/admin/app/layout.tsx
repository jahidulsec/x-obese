import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import ProgressProviders from "@/providers/progress-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = localFont({
  src: "../public/fonts/SpaceGrotesk-Bold.ttf",
  weight: "700",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "X-Obese",
  description: "A fitness app",
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ProgressProviders>
          <TooltipProvider>
            {children}
            <Toaster closeButton richColors position="top-right" />
          </TooltipProvider>
        </ProgressProviders>
      </body>
    </html>
  );
}
