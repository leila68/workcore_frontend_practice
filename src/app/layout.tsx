import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Frontend Practice",
  description: "React and TypeScript practice environment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ backgroundColor: "#f9fafb" }} className={cn("font-sans", geist.variable)}>
      <body
        className="min-h-screen bg-gray-50"
        style={{ backgroundColor: "#f9fafb", color: "#111827" }}
      >
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar />

          <main className="min-w-0 flex-1 bg-gray-50 p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
