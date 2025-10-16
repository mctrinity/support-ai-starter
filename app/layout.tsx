import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI-Powered Customer Service Platform",
  description: "Automating customer support using OpenAI and Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
  <body className="antialiased bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 text-gray-900 flex flex-col min-h-screen">
        <Header />
  <main className="flex-1 flex flex-col items-center justify-center w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
