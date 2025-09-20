import type { Metadata } from "next";
import "./globals.css";         // ✅ ab error nahi aayega
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Intazar Khan Portfolio",
  description: "Next.js 15 professional website with Tailwind CSS and TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-gray-900 text-white text-center py-6 mt-10">
          © {new Date().getFullYear()} Intazar Khan | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
