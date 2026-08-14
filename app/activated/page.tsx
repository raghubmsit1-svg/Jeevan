"use client";

import { useRouter } from "next/navigation";
import { useEmergency } from "@/lib/emergency-context";

export default function EmergencyActivatedPage() {
  const router = useRouter();
  const { emergencyCase } = useEmergency();

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-50 text-slate-900 flex flex-col justify-between p-4 sm:p-6 font-sans">
      <div className="max-w-3xl mx-auto w-full my-auto space-y-6">
        {/* Header & Priority Badge */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-center space-y-3 relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner border border-emerald-200">
            <span className="material-symbols-outlined text-3xl">check_circle</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span>CRITICAL PRIORITY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Emergency Response Activated
          </h1>

          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Advanced Life Support Unit dispatched. Live telemetry streaming to receiving ER trauma team.
          </p>
        </div>

        {/* Dispatch Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
            <span className="text-[11px] font-extrabold uppercase text-slate-500 block mb-1">Ambulance</span>
            <span className="text-xl font-extrabold text-slate-900 font-mono">{emergencyCase.assignedUnit}</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">{emergencyCase.vehicleType}</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
            <span className="text-[11px] font-extrabold uppercase text-slate-500 block mb-1">ETA</span>
            <span className="text-xl font-extrabold text-red-600 font-mono">{emergencyCase.eta}</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">{emergencyCase.distance} away</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
            <span className="text-[11px] font-extrabold uppercase text-slate-500 block mb-1">Hospital</span>
            <span className="text-sm font-extrabold text-slate-900 block leading-tight">{emergencyCase.targetHospital}</span>
            <span className="text-[10px] text-teal-700 font-bold block mt-0.5">Trauma Bay {emergencyCase.traumaBay}</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
            <span className="text-[11px] font-extrabold uppercase text-slate-500 block mb-1">Location</span>
            <span className="text-sm font-extrabold text-emerald-700 block">Detected</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Sector 29, GPS</span>
          </div>
        </div>

        {/* 5-Step Operational Response Timeline */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <h2 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
            Live Dispatch Protocol Status
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex items-center space-x-3 text-emerald-700 font-bold">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs">✓</div>
              <span>Emergency received</span>
            </div>

            <div className="flex items-center space-x-3 text-emerald-700 font-bold">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs">✓</div>
              <span>Triage completed ({emergencyCase.priority} Level 1)</span>
            </div>

            <div className="flex items-center space-x-3 text-emerald-700 font-bold">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs">✓</div>
              <span>ALS ambulance assigned ({emergencyCase.assignedUnit})</span>
            </div>

            <div className="flex items-center space-x-3 text-emerald-700 font-bold">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs">✓</div>
              <span>Driver notified ({emergencyCase.driverName})</span>
            </div>

            <div className="flex items-center space-x-3 text-blue-700 font-bold animate-pulse">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs">→</div>
              <span>Hospital preparing ({emergencyCase.targetHospital} - {emergencyCase.traumaBay})</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => router.push("/tracking")}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-extrabold text-base py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-red-500/30"
          >
            <span className="material-symbols-outlined text-xl">near_me</span>
            <span>TRACK AMBULANCE</span>
          </button>

          <a
            href="tel:911"
            className="flex-1 bg-white hover:bg-slate-100 text-slate-800 font-bold text-base py-4 rounded-xl border border-slate-300 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-xl text-slate-600">call</span>
            <span>CONTACT RESPONSE CENTER</span>
          </a>
        </div>
      </div>
    </div>
  );
}
