import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwasthAI — AI-Powered Personalized Preventive Health & Lifestyle Assistant",
  description:
    "Production preventive health assistant featuring deterministic BMR/TDEE calculations, dynamic adaptive closed-loop daily plan recalibration, Indian food database, Health Twin trend analytics, OCR lab report parsing, and privacy controls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
