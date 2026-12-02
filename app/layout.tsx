import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { SITE } from "@/lib/projects";
import { AssetProvider, AssetSwapper } from "@/components/assets/Assets";

// Inter with the optical-size axis renders as "Inter Display" at large sizes.
const display = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--ff-display", display: "swap" });
const serif = Lora({ subsets: ["latin"], variable: "--ff-serif", display: "swap" });

export const metadata: Metadata = {
  title: `${SITE.name}: Companion, SentrivaX, Safe Virtual Shoreline`,
  description: SITE.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <AssetProvider>
          {children}
          <AssetSwapper />
        </AssetProvider>
      </body>
    </html>
  );
}
