import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrintForge - 3D Printing Platform",
  description: "PrintForge is a 3D printing platform that allows users to upload their 3D models, discover new models, and print them using their own 3D printers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`} >
        {children}
      </body>
    </html>
  );
}
