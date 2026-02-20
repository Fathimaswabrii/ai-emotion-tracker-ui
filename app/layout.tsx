import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumid - AI Emotional Support",
  description: "An AI pet that understands your emotions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
