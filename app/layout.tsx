import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { EmergencyProvider } from "@/lib/emergency-context";
import TopNavHeader from "@/components/TopNavHeader";

export const metadata: Metadata = {
  title: "JEEVAN | Every Second Saves a Life",
  description: "Emergency Response & Medical Dispatch Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <EmergencyProvider>
          <TopNavHeader />
          <main className="flex-1 flex flex-col">{children}</main>
        </EmergencyProvider>
      </body>
    </html>
  );
}
