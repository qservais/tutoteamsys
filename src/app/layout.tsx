import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { AppShell } from "@/components/layout/app-shell";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tutoteamsys — Bibliothèque de savoir SEA",
    template: "%s · Tutoteamsys",
  },
  description:
    "Bibliothèque opérationnelle de procédures SEA, analytics, consentement et tracking : savoir quoi faire, dans quel ordre, pourquoi, et comment le vérifier.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${manrope.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="bg-canvas text-text flex min-h-full flex-col antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
