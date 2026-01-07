import type { Metadata } from "next";
// import { Inter } from "next/font/google"; // If I want to use standard font
import "./globals.css";

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Macro View | Reality Through Assets",
  description: "A minimalist macro asset dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased bg-[#f4f7fe] text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
