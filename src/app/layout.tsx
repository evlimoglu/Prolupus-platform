import "./globals.css";
import type { Metadata } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prolupus.com.tr";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Prolupus",
  description: "Evidence-grade communication platforms",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">{children}</body>
    </html>
  );
}
