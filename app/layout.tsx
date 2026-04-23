import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyReservations — Book hotels worldwide with cashback",
  description:
    "Book 2M+ hotels worldwide. Every booking earns cashback — posted automatically to your card after your stay. No brand bias, no hidden fees.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
