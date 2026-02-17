import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter for a clean, modern look which fits the dashboard style
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Neubrain | Cognitive Safety System",
  description: "Advanced cognitive monitoring and engagement platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
