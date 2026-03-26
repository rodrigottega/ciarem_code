import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ciarem — Real Estate Lead Qualification",
  description: "AI-powered real estate lead qualification and management platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
