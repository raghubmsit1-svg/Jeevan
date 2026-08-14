"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEmergency } from "@/lib/emergency-context";

export default function HomePage() {
  const router = useRouter();
  const { emergencyCase } = useEmergency();

  return (
    <div className="min-h-[calc(100vh-48px)] flex flex-col justify-between bg-slate-50 text-slate-900 font-sans">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 max-w-5xl mx-auto text-center">
        {/* System Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200/80 border border-slate-300 text-slate-800 mb-6 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          <span>JEEVAN Emergency Response Platform</span>
        </div>

        {/* Hero Title & Subtitle */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
          Every Second Saves a Life
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Rapid emergency response that connects the right ambulance, the right route, and the right hospital — in seconds.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-12">
          <button
            onClick={() => router.push("/report")}
            className="w-full sm:w-auto flex-1 bg-red-600 hover:bg-red-700 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.99] flex items-center justify-center gap-2 border border-red-500/30"
          >
            <span className="material-symbols-outlined text-2xl">sos</span>
            <span>REPORT EMERGENCY</span>
          </button>

          <button
            onClick={() => router.push("/tracking")}
            className="w-full sm:w-auto flex-1 bg-white hover:bg-slate-100 text-slate-900 font-bold text-base px-6 py-4 rounded-xl border border-slate-300 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-xl text-slate-700">near_me</span>
            <span>VIEW LIVE RESPONSE</span>
          </button>
        </div>

        {/* 4 Core Capability Cards */}
        <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {/* Card 1 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-2xl">psychology</span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base mb-1">Emergency Triage</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Instant clinical symptom evaluation and priority severity calculation in seconds.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-2xl">ambulance</span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base mb-1">Smart Ambulance Allocation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automated selection of nearest ALS unit based on equipment capability and ETA.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-2xl">pin_drop</span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base mb-1">Live GPS & ETA</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Real-time turn-by-turn tracking with traffic-optimized emergency routing.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-2xl">local_hospital</span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base mb-1">Hospital Pre-Alert</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pre-allocation of trauma bays and live vital telemetry stream to receiving ER physicians.
            </p>
          </div>
        </div>
      </section>

      {/* Role Operations Banner Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-6 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center space-x-2 text-slate-600">
            <span className="material-symbols-outlined text-slate-500 text-base">domain</span>
            <span className="font-semibold text-slate-800">JEEVAN Operations Network:</span>
            <span>Active Case <strong className="text-red-600 font-mono font-bold">EMG-2048</strong> ({emergencyCase.emergencyType})</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dispatcher"
              className="text-slate-700 hover:text-slate-900 font-semibold px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors"
            >
              Central Command
            </Link>
            <Link
              href="/hospital"
              className="text-slate-700 hover:text-slate-900 font-semibold px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors"
            >
              Hospital ER Hub
            </Link>
            <Link
              href="/driver"
              className="text-slate-700 hover:text-slate-900 font-semibold px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors"
            >
              Driver Tablet
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
