import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "JEEVAN AI | Every Second Saves a Life",
  description: "AI-Powered Emergency Medical Dispatch, Triage, and Hospital Telemetry Platform",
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
      <body className="min-h-full flex flex-col bg-background text-on-surface">
        {/* Top Role Switcher Header for seamless testing */}
        <header className="sticky top-0 z-50 bg-[#1A237E] text-white border-b border-white/10 px-4 py-2 flex flex-wrap items-center justify-between text-xs sm:text-sm shadow-md">
          <div className="flex items-center space-x-2">
            <span className="material-symbols-outlined text-primary-container text-xl animate-pulse">
              emergency
            </span>
            <span className="font-extrabold tracking-wider text-white">JEEVAN AI</span>
            <span className="bg-primary-container text-white px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-widest hidden sm:inline-block">
              EMERGENCY SYSTEM
            </span>
          </div>

          <nav className="flex items-center space-x-1 sm:space-x-2">
            <Link
              href="/"
              className="px-2.5 py-1 rounded-md hover:bg-white/10 transition-colors font-medium flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">home</span>
              <span className="hidden md:inline">Citizen Splash</span>
            </Link>
            <Link
              href="/emergency"
              className="px-2.5 py-1 rounded-md bg-primary-container text-white hover:bg-primary transition-colors font-bold flex items-center gap-1 shadow-sm"
            >
              <span className="material-symbols-outlined text-base">sos</span>
              <span>Emergency Dispatch</span>
            </Link>
            <Link
              href="/driver"
              className="px-2.5 py-1 rounded-md hover:bg-white/10 transition-colors font-medium flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">ambulance</span>
              <span className="hidden sm:inline">Driver</span>
            </Link>
            <Link
              href="/dispatcher"
              className="px-2.5 py-1 rounded-md hover:bg-white/10 transition-colors font-medium flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">dashboard</span>
              <span className="hidden sm:inline">Dispatcher</span>
            </Link>
            <Link
              href="/hospital"
              className="px-2.5 py-1 rounded-md hover:bg-white/10 transition-colors font-medium flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">local_hospital</span>
              <span className="hidden sm:inline">Hospital ER</span>
            </Link>
            <Link
              href="/dashboard"
              className="px-2.5 py-1 rounded-md hover:bg-white/10 transition-colors font-medium flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">person</span>
              <span className="hidden lg:inline">Profile</span>
            </Link>
          </nav>
        </header>

        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}


