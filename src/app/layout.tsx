import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUXERY PERFUME | Luxury Fragrances",
  description:
    "Discover exquisite luxury fragrances crafted with the finest ingredients from around the world.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
