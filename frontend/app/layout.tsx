import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lexiwise | Legal Document Assistant",
  description: "Analyze legal documents and ask grounded questions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
