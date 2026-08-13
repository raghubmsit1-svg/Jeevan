"use client";

import { useState } from "react";
import Link from "next/link";

export default function DriverPage() {
  const [tripStatus, setTripStatus] = useState<"pending" | "accepted" | "on_scene" | "in_transit" | "completed">("pending");
  const [patientVitals, setPatientVitals] = useState({
    hr: 124,
    bp: "145/90",
    spo2: 94,
    temp: "98.6°F",
  });

  return (
    <div className="min-h-[calc(100vh-45px)] bg-slate-900 text-white flex flex-col justify-between">
      {/* Top Driver Bar */}
      <div className="bg-[#1A237E] p-4 flex items-center justify-between border-b border-white/10 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">
            <span className="material-symbols-outlined">ambulance</span>
          </div>
          <div>
            <h1 className="font-extrabold text-base flex items-center gap-2">
              Driver Tablet | ALS Unit #04
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-ping"></span>
            </h1>
            <p className="text-xs text-white/70">Driver: Ramesh Kumar (Paramedic Team A)</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="bg-green-500/20 text-green-400 border border-green-500/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            STATUS: {tripStatus.toUpperCase().replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto w-full p-4 flex-1 flex flex-col gap-4 justify-between">
        {/* Navigation Map Mockup */}
        <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-950">
          <div className="absolute inset-0 opacity-60 bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center">
            {/* Route path */}
            <svg className="absolute inset-0 w-full h-full">
              <path
                d="M 120 80 Q 300 240 600 160"
                fill="none"
                stroke="#d32f2f"
                strokeWidth="6"
                strokeDasharray="10 6"
                className="animate-pulse"
              />
            </svg>

            {/* Ambulance Vehicle Icon */}
            <div className="absolute left-[20%] top-[25%] flex flex-col items-center">
              <div className="px-2.5 py-1 bg-[#1A237E] text-white text-[11px] font-bold rounded shadow-lg mb-1 flex items-center gap-1 border border-white/20">
                <span className="material-symbols-outlined text-xs text-red-400">navigation</span> Turn Right in 200m
              </div>
              <div className="w-10 h-10 rounded-full bg-[#1A237E] text-white flex items-center justify-center border-2 border-white shadow-2xl animate-pulse">
                <span className="material-symbols-outlined text-lg">ambulance</span>
              </div>
            </div>

            {/* Incident Target */}
            <div className="absolute right-[25%] bottom-[30%] flex flex-col items-center">
              <div className="px-2.5 py-1 bg-red-600 text-white text-[11px] font-extrabold rounded shadow-lg mb-1">
                PATIENT LOCATION (2.4 km)
              </div>
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center animate-bounce shadow-xl">
                <span className="material-symbols-outlined text-sm">person_pin</span>
              </div>
            </div>
          </div>

          {/* Top Banner overlay */}
          <div className="absolute top-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-red-500 text-xl">turn_right</span>
              <div>
                <div className="text-xs text-slate-400 font-bold uppercase">Next Direction</div>
                <div className="text-sm font-extrabold text-white">Turn right onto Ring Road (NH-44)</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl font-extrabold text-red-400">4 MIN</div>
              <div className="text-[10px] text-slate-400">2.4 KM</div>
            </div>
          </div>
        </div>

        {/* Patient & Incident Info Card */}
        {tripStatus !== "completed" ? (
          <div className="bg-slate-800/90 rounded-2xl border border-white/10 p-5 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <span className="bg-red-500/20 text-red-400 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  PRIORITY 1: RED ALERT
                </span>
                <h2 className="text-xl font-extrabold text-white mt-1">Cardiac Emergency (Heart Attack)</h2>
                <p className="text-xs text-slate-300">Pickup: NH-44, Sec 29, New Delhi • Destination: Apollo Hospitals ER</p>
              </div>

              <div className="flex items-center gap-3 bg-slate-900/80 px-4 py-2 rounded-xl border border-white/10">
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Vitals HR</div>
                  <div className="text-sm font-mono-data font-bold text-red-400">{patientVitals.hr} BPM</div>
                </div>
                <div className="h-6 w-px bg-white/10"></div>
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">SpO2</div>
                  <div className="text-sm font-mono-data font-bold text-cyan-400">{patientVitals.spo2}%</div>
                </div>
              </div>
            </div>

            {/* Action Workflow Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {tripStatus === "pending" && (
                <button
                  onClick={() => setTripStatus("accepted")}
                  className="sm:col-span-3 bg-red-600 hover:bg-red-700 text-white font-extrabold py-4 rounded-xl shadow-lg transition-all text-lg flex items-center justify-center gap-2 border border-red-400/30"
                >
                  <span className="material-symbols-outlined text-2xl">check_circle</span>
                  <span>ACCEPT DISPATCH DISPATCH REQUEST</span>
                </button>
              )}

              {tripStatus === "accepted" && (
                <>
                  <button
                    onClick={() => setTripStatus("on_scene")}
                    className="sm:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined">location_on</span>
                    <span>MARK ARRIVED ON SCENE</span>
                  </button>
                  <a
                    href="tel:911"
                    className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <span className="material-symbols-outlined text-sm">call</span>
                    <span>CALL DISPATCHER</span>
                  </a>
                </>
              )}

              {tripStatus === "on_scene" && (
                <button
                  onClick={() => setTripStatus("in_transit")}
                  className="sm:col-span-3 bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all text-base flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">airline_seat_flat</span>
                  <span>PATIENT LOADED → DEPART FOR APOLLO ER</span>
                </button>
              )}

              {tripStatus === "in_transit" && (
                <button
                  onClick={() => setTripStatus("completed")}
                  className="sm:col-span-3 bg-green-600 hover:bg-green-700 text-white font-extrabold py-4 rounded-xl shadow-lg transition-all text-base flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">local_hospital</span>
                  <span>ARRIVED AT HOSPITAL → COMPLETE ER HANDOFF</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* TRIP COMPLETED SUMMARY CARD */
          <div className="bg-slate-800/90 rounded-2xl border border-green-500/40 p-6 shadow-2xl text-center space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 border-2 border-green-500 flex items-center justify-center mx-auto mb-2">
              <span className="material-symbols-outlined text-3xl">task_alt</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">Emergency Trip Completed</h2>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Patient safely transferred to Apollo Hospitals Trauma Bay 2. Medical logs and vitals telemetry saved to Central Command database.
            </p>

            <div className="p-4 bg-slate-900/80 rounded-xl border border-white/10 text-left text-xs max-w-md mx-auto space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Total Duration:</span>
                <span className="font-bold text-white">8 minutes 42 seconds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Destination:</span>
                <span className="font-bold text-white">Apollo ER Trauma Bay 2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Handoff Physician:</span>
                <span className="font-bold text-white">Dr. K. Sharma (ER Duty Lead)</span>
              </div>
            </div>

            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => setTripStatus("pending")}
                className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Reset Driver Tablet
              </button>
              <Link
                href="/dispatcher"
                className="px-6 py-2.5 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1"
              >
                View Command Center <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
