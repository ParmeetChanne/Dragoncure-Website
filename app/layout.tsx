import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DragonCure | Targeting the Root of Cancer Relapse",
  description:
    "A dragon fruit–derived nutraceutical designed to complement chemotherapy by targeting cancer stem cells—the hidden drivers of relapse.",
  openGraph: {
    title: "DragonCure | Targeting the Root of Cancer Relapse",
    description:
      "Plant-based therapeutic support for chemotherapy. Research and development stage—not a substitute for standard care.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DragonCure | Targeting the Root of Cancer Relapse",
    description:
      "Complementing chemotherapy by targeting cancer stem cells. Research stage; not intended to diagnose, treat, cure, or prevent disease.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        <WaitlistProvider>{children}</WaitlistProvider>
      </body>
    </html>
  );
}
