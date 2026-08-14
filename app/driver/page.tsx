"use client";

import Link from "next/link";
import { useEmergency } from "@/lib/emergency-context";

export default function ActiveAmbulanceDriverPage() {
  const { emergencyCase, updateDriverStatus } = useEmergency();

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-950 text-white flex flex-col justify-between p-4 font-sans">
      {/* Top Driver Tablet Header Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
            <span className="material-symbols-outlined">ambulance</span>
          </div>
          <div>
            <div className="text-[10px] font-extrabold uppercase text-red-500 tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              ACTIVE EMERGENCY
            </div>
            <h1 className="text-base font-extrabold text-white">
              Driver Tablet | Unit {emergencyCase.assignedUnit}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="bg-red-950 text-red-400 border border-red-800 px-3 py-1 rounded-full text-xs font-extrabold font-mono">
            CASE: {emergencyCase.caseId}
          </span>
          <span className="bg-red-600 text-white px-2.5 py-1 rounded-full text-xs font-extrabold uppercase">
            {emergencyCase.priority}
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto w-full my-auto space-y-4">
        {/* Navigation & Tactical Route View */}
        <div className="relative w-full h-[260px] sm:h-[300px] rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
          <div className="absolute inset-0 opacity-60 bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center">
            {/* SVG Path */}
            <svg className="absolute inset-0 w-full h-full">
              <path
                d="M 100 80 Q 280 220 580 140"
                fill="none"
                stroke="#dc2626"
                strokeWidth="6"
                strokeDasharray="8 6"
                className="animate-pulse"
              />
            </svg>

            {/* Ambulance Location */}
            <div className="absolute left-[18%] top-[25%] flex flex-col items-center">
              <div className="px-2 py-0.5 bg-blue-700 text-white text-[10px] font-bold rounded shadow mb-1">
                ALS-204 (40 km/h)
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center border-2 border-white shadow-xl animate-pulse">
                <span className="material-symbols-outlined text-sm">ambulance</span>
              </div>
            </div>

            {/* Destination Target */}
            <div className="absolute right-[22%] bottom-[30%] flex flex-col items-center">
              <div className="px-2 py-0.5 bg-teal-700 text-white text-[10px] font-extrabold rounded shadow mb-1">
                {emergencyCase.targetHospital}
              </div>
              <div className="w-7 h-7 rounded-full bg-teal-700 text-white flex items-center justify-center border-2 border-white shadow-lg">
                <span className="material-symbols-outlined text-xs">local_hospital</span>
              </div>
            </div>
          </div>

          {/* Top Banner overlay */}
          <div className="absolute top-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md p-3 rounded-lg border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-red-500 text-xl">turn_right</span>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase">Next Direction</div>
                <div className="text-sm font-extrabold text-white">Turn right onto Ring Road (Arterial)</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-extrabold text-red-400 font-mono">{emergencyCase.eta}</div>
              <div className="text-[10px] text-slate-400 font-mono">{emergencyCase.distance}</div>
            </div>
          </div>
        </div>

        {/* Case Details Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs border-b border-slate-800 pb-3">
            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block mb-0.5">Case ID</span>
              <span className="font-extrabold text-white font-mono text-sm">{emergencyCase.caseId}</span>
            </div>

            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block mb-0.5">Priority</span>
              <span className="font-extrabold text-red-400 text-sm">{emergencyCase.priority}</span>
            </div>

            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block mb-0.5">Pickup Location</span>
              <span className="font-extrabold text-white block leading-tight">{emergencyCase.location}</span>
            </div>

            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block mb-0.5">Destination Hospital</span>
              <span className="font-extrabold text-teal-400 block leading-tight">{emergencyCase.targetHospital}</span>
            </div>
          </div>

          {/* Current Status Pill */}
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-400 font-semibold">Current Driver Status:</span>
            <span className="bg-blue-900/60 text-blue-300 border border-blue-700/60 px-3 py-1 rounded-full font-mono font-bold uppercase text-[11px]">
              {emergencyCase.status.toUpperCase().replace("_", " ")}
            </span>
          </div>

          {/* Large Action Buttons (High Touch Targets) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <button
              onClick={() => updateDriverStatus("en_route")}
              className={`p-4 rounded-xl font-extrabold text-sm transition-all flex flex-col items-center justify-center gap-1.5 border ${
                emergencyCase.status === "en_route" || emergencyCase.status === "dispatched"
                  ? "bg-blue-600 text-white border-blue-400 shadow-lg ring-2 ring-blue-400/30"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">navigation</span>
              <span>START NAVIGATION</span>
            </button>

            <button
              onClick={() => updateDriverStatus("on_scene")}
              className={`p-4 rounded-xl font-extrabold text-sm transition-all flex flex-col items-center justify-center gap-1.5 border ${
                emergencyCase.status === "on_scene"
                  ? "bg-amber-600 text-white border-amber-400 shadow-lg ring-2 ring-amber-400/30"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">location_on</span>
              <span>ARRIVED AT SCENE</span>
            </button>

            <button
              onClick={() => updateDriverStatus("patient_onboard")}
              className={`p-4 rounded-xl font-extrabold text-sm transition-all flex flex-col items-center justify-center gap-1.5 border ${
                emergencyCase.status === "patient_onboard"
                  ? "bg-red-600 text-white border-red-400 shadow-lg ring-2 ring-red-400/30"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">airline_seat_flat</span>
              <span>PATIENT ONBOARD</span>
            </button>

            <button
              onClick={() => updateDriverStatus("arrived_hospital")}
              className={`p-4 rounded-xl font-extrabold text-sm transition-all flex flex-col items-center justify-center gap-1.5 border ${
                emergencyCase.status === "arrived_hospital"
                  ? "bg-emerald-600 text-white border-emerald-400 shadow-lg ring-2 ring-emerald-400/30"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">local_hospital</span>
              <span>ARRIVED AT HOSPITAL</span>
            </button>
          </div>

          {/* Dispatch Center Contact Footer Button */}
          <div className="pt-2 flex justify-between items-center text-xs border-t border-slate-800">
            <span className="text-slate-400 font-medium">Driver: Arjun K. (ALS-204)</span>
            <a
              href="tel:911"
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">call</span>
              <span>Contact Dispatch Center</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
