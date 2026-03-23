import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swear Globe",
  description: "A chaotic multilingual insult machine built for quick Vercel deployment."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
