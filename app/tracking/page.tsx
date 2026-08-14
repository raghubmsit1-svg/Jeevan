"use client";

import Link from "next/link";
import { useEmergency } from "@/lib/emergency-context";

export default function LiveTrackingPage() {
  const { emergencyCase } = useEmergency();

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-50 text-slate-900 flex flex-col justify-between p-4 sm:p-6 font-sans">
      <div className="max-w-5xl mx-auto w-full my-auto space-y-4">
        {/* Status Header Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md font-mono">
              {emergencyCase.eta}
            </div>
            <div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Estimated Arrival (ETA)</div>
              <div className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                Unit {emergencyCase.assignedUnit} En Route
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={`tel:${emergencyCase.driverPhone}`}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-lg text-xs flex items-center gap-1.5 shadow"
            >
              <span className="material-symbols-outlined text-base">call</span>
              <span>Call Driver ({emergencyCase.driverName})</span>
            </a>

            <Link
              href="/hospital"
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2.5 rounded-lg text-xs border border-slate-300 flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base text-teal-700">local_hospital</span>
              <span>Hospital ER Hub</span>
            </Link>
          </div>
        </div>

        {/* Large Map-Focused Tracking Interface */}
        <div className="relative w-full h-[400px] sm:h-[480px] rounded-xl overflow-hidden border border-slate-800 shadow-xl bg-slate-950">
          {/* Simulated Tactical Map Canvas */}
          <div className="absolute inset-0 opacity-75 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] bg-slate-950 flex items-center justify-center">
            {/* SVG Emergency Route Path */}
            <svg className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
              </defs>
              <path
                d="M 120 340 Q 300 180 500 240 T 780 120"
                fill="none"
                stroke="url(#routeGradient)"
                strokeWidth="5"
                strokeDasharray="8 6"
                className="animate-pulse"
              />
            </svg>

            {/* Patient Location Marker */}
            <div className="absolute left-[12%] bottom-[20%] flex flex-col items-center">
              <div className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-extrabold rounded shadow-md mb-1 border border-white/20">
                PATIENT LOCATION (Sector 29)
              </div>
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center animate-bounce shadow-xl">
                <span className="material-symbols-outlined text-sm">person_pin</span>
              </div>
            </div>

            {/* Ambulance Unit ALS-204 Moving Marker */}
            <div className="absolute left-[45%] top-[45%] flex flex-col items-center animate-pulse">
              <div className="px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded shadow-lg mb-1 border border-slate-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>{emergencyCase.assignedUnit} (En Route)</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center shadow-2xl border-2 border-white">
                <span className="material-symbols-outlined text-lg">ambulance</span>
              </div>
            </div>

            {/* Hospital Destination Marker */}
            <div className="absolute right-[15%] top-[18%] flex flex-col items-center">
              <div className="px-2.5 py-1 bg-teal-700 text-white text-[10px] font-extrabold rounded shadow-md mb-1 border border-white/20">
                {emergencyCase.targetHospital} ({emergencyCase.traumaBay})
              </div>
              <div className="w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-xl border-2 border-white">
                <span className="material-symbols-outlined text-sm">local_hospital</span>
              </div>
            </div>
          </div>

          {/* Map Top Status Tag */}
          <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>GPS status: Updated 12 sec ago</span>
          </div>

          {/* Map Bottom Vitals & Telemetry Overlay Bar */}
          <div className="absolute bottom-3 left-3 right-3 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-lg border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-3 text-white text-xs">
            <div className="flex items-center space-x-4 font-mono font-bold">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-red-500 text-base animate-pulse">favorite</span>
                <span className="text-red-400">{emergencyCase.vitals.hr} BPM</span>
              </div>
              <div className="h-4 w-px bg-slate-800"></div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-blue-400 text-base">speed</span>
                <span className="text-blue-300">BP: {emergencyCase.vitals.bp}</span>
              </div>
              <div className="h-4 w-px bg-slate-800"></div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-cyan-400 text-base">air</span>
                <span className="text-cyan-300">SpO2: {emergencyCase.vitals.spo2}%</span>
              </div>
            </div>

            <span className="text-[10px] font-extrabold uppercase text-emerald-400 tracking-wider">
              Live Vital Telemetry Stream Active
            </span>
          </div>
        </div>

        {/* Information Panel Grid */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
          <div>
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">Ambulance Unit</span>
            <span className="font-extrabold text-slate-900 text-sm font-mono">{emergencyCase.assignedUnit}</span>
            <span className="text-emerald-700 font-bold block text-[10px]">En route</span>
          </div>

          <div>
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">Estimated Arrival</span>
            <span className="font-extrabold text-red-600 text-sm font-mono">{emergencyCase.eta}</span>
            <span className="text-slate-500 block text-[10px]">Traffic Optimized</span>
          </div>

          <div>
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">Distance</span>
            <span className="font-extrabold text-slate-900 text-sm font-mono">{emergencyCase.distance}</span>
            <span className="text-slate-500 block text-[10px]">Arterial Route</span>
          </div>

          <div>
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">Vehicle Spec</span>
            <span className="font-extrabold text-slate-900 block leading-tight">{emergencyCase.vehicleType}</span>
          </div>

          <div>
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">Driver & Team</span>
            <span className="font-extrabold text-slate-900 block">{emergencyCase.driverName}</span>
            <span className="text-slate-500 block text-[10px]">Paramedic Team A</span>
          </div>

          <div>
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">GPS Signal</span>
            <span className="font-extrabold text-emerald-700 block">Active Lock</span>
            <span className="text-slate-500 block text-[10px]">Updated 12 sec ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
