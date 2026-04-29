import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TEC Manager – Distributor Portal",
  description: "Distributor inventory, orders, and dispatch management portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
