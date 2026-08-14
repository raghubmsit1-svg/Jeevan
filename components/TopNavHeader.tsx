"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEmergency } from "@/lib/emergency-context";

export default function TopNavHeader() {
  const pathname = usePathname();
  const { emergencyCase } = useEmergency();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between text-xs shadow-md">
      {/* Brand & Active Case Badge */}
      <div className="flex items-center space-x-3">
        <Link href="/" className="flex items-center space-x-2 group">
          <span className="material-symbols-outlined text-red-500 text-xl group-hover:scale-110 transition-transform">
            emergency
          </span>
          <span className="font-extrabold text-sm tracking-wider text-white">JEEVAN</span>
        </Link>
        <span className="hidden sm:inline-block text-[11px] text-slate-400 border-l border-slate-700 pl-3">
          "Every Second Saves a Life"
        </span>

        {/* Live Active Emergency Case Badge */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-950/80 border border-red-800/60 text-red-300 font-medium">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
          <span className="font-bold font-mono text-[11px]">CASE {emergencyCase.caseId}</span>
          <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-extrabold uppercase">
            {emergencyCase.priority}
          </span>
        </div>
      </div>

      {/* Navigation across 8 Screens & Portals */}
      <nav className="flex items-center space-x-1 overflow-x-auto py-1 sm:py-0">
        <Link
          href="/"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/")
              ? "bg-slate-800 text-white font-bold"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">home</span>
          <span className="hidden md:inline">Home</span>
        </Link>

        {/* Citizen Emergency Workflow Links */}
        <Link
          href="/report"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/report") || isActive("/emergency")
              ? "bg-red-600 text-white font-bold shadow-sm"
              : "text-red-300 hover:bg-red-900/40 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">sos</span>
          <span>1. Report</span>
        </Link>

        <Link
          href="/triage"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/triage")
              ? "bg-red-600 text-white font-bold shadow-sm"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">psychology</span>
          <span className="hidden sm:inline">2. Triage</span>
        </Link>

        <Link
          href="/activated"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/activated")
              ? "bg-red-600 text-white font-bold shadow-sm"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span className="hidden sm:inline">3. Activated</span>
        </Link>

        <Link
          href="/tracking"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/tracking")
              ? "bg-red-600 text-white font-bold shadow-sm"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">near_me</span>
          <span className="hidden sm:inline">4. Tracking</span>
        </Link>

        <div className="h-4 w-px bg-slate-700 mx-1 hidden sm:block"></div>

        {/* Enterprise Operations Portals */}
        <Link
          href="/dispatcher"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/dispatcher")
              ? "bg-indigo-600 text-white font-bold shadow-sm"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">dashboard</span>
          <span className="hidden lg:inline">Command Center</span>
          <span className="lg:hidden">Command</span>
        </Link>

        <Link
          href="/hospital"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/hospital")
              ? "bg-teal-600 text-white font-bold shadow-sm"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">local_hospital</span>
          <span className="hidden lg:inline">Hospital ER</span>
          <span className="lg:hidden">Hospital</span>
        </Link>

        <Link
          href="/driver"
          className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            isActive("/driver")
              ? "bg-blue-600 text-white font-bold shadow-sm"
              : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-base">ambulance</span>
          <span className="hidden lg:inline">Driver Tablet</span>
          <span className="lg:hidden">Driver</span>
        </Link>
      </nav>
    </header>
  );
}
