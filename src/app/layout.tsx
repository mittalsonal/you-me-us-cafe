import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "you + me = us | Cozy Cafe",
  description:
    "A colorful, cozy cafe for warm coffee, sweet conversations, and tiny celebrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
