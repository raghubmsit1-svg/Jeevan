"use client";

import { useState } from "react";
import Link from "next/link";
import { useEmergency } from "@/lib/emergency-context";

interface Incident {
  id: string;
  type: string;
  location: string;
  severity: "CRITICAL" | "HIGH" | "MODERATE";
  eta: string;
  unitAssigned: string;
  hospital: string;
  status: string;
}

export default function CommandCenterPage() {
  const { emergencyCase, dispatchAmbulance } = useEmergency();
  const [activeFilter, setActiveFilter] = useState<"ALL" | "CRITICAL" | "HIGH" | "MODERATE">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const incidents: Incident[] = [
    {
      id: emergencyCase.caseId, // EMG-2048
      type: emergencyCase.emergencyType,
      location: emergencyCase.location,
      severity: emergencyCase.priority,
      eta: emergencyCase.eta,
      unitAssigned: emergencyCase.assignedUnit,
      hospital: emergencyCase.targetHospital,
      status: emergencyCase.status.toUpperCase().replace("_", " "),
    },
    {
      id: "EMG-2049",
      type: "Severe Vehicle Collision",
      location: "Outer Ring Rd, Flyover Pier 14",
      severity: "CRITICAL",
      eta: "8 min",
      unitAssigned: "ALS-208",
      hospital: "CityCare Emergency Centre",
      status: "DISPATCHED",
    },
    {
      id: "EMG-2050",
      type: "Acute Asthma Respiratory Distress",
      location: "Vasant Kunj, Block C",
      severity: "HIGH",
      eta: "11 min",
      unitAssigned: "BLS-102",
      hospital: "Max Healthcare ER",
      status: "EN ROUTE",
    },
    {
      id: "EMG-2051",
      type: "Fainting & Head Contusion",
      location: "Connaught Place, Radial 3",
      severity: "MODERATE",
      eta: "5 min",
      unitAssigned: "BLS-109",
      hospital: "Fortis ER",
      status: "PATIENT ONBOARD",
    },
  ];

  const filteredIncidents = incidents.filter((inc) => {
    const matchesFilter = activeFilter === "ALL" || inc.severity === activeFilter;
    const matchesSearch =
      inc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-100 text-slate-900 flex flex-col font-sans">
      {/* Top 4 Operational Metrics Bar */}
      <div className="bg-slate-900 text-white p-4 border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Active Emergencies</span>
              <span className="text-2xl font-extrabold text-white font-mono">12</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">person_alert</span>
            </div>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Available Ambulances</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">27</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">ambulance</span>
            </div>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Critical Cases</span>
              <span className="text-2xl font-extrabold text-red-500 font-mono">4</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-red-600/20 text-red-500 border border-red-500/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">warning</span>
            </div>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Hospitals Ready</span>
              <span className="text-2xl font-extrabold text-teal-400 font-mono">8</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-teal-600/20 text-teal-400 border border-teal-500/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">local_hospital</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Command Center Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Side: Emergency Incidents List & Filters (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-700 text-xl">list_alt</span>
                Active Incident Queue
              </h2>
              <span className="text-xs font-mono font-bold text-slate-500">{filteredIncidents.length} Calls</span>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-1.5 pt-3 pb-2 overflow-x-auto text-xs">
              {(["ALL", "CRITICAL", "HIGH", "MODERATE"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg font-extrabold text-[11px] transition-all ${
                    activeFilter === filter
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Incidents Cards List */}
            <div className="space-y-3 mt-2 max-h-[460px] overflow-y-auto pr-1">
              {filteredIncidents.map((inc) => {
                const isCase2048 = inc.id === emergencyCase.caseId;
                return (
                  <div
                    key={inc.id}
                    className={`p-4 rounded-xl border transition-all ${
                      isCase2048
                        ? "bg-red-50/70 border-2 border-red-500 shadow-md"
                        : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-extrabold text-slate-900">{inc.id}</span>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                            inc.severity === "CRITICAL"
                              ? "bg-red-600 text-white"
                              : inc.severity === "HIGH"
                              ? "bg-amber-500 text-white"
                              : "bg-blue-600 text-white"
                          }`}
                        >
                          {inc.severity}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-extrabold text-red-600">ETA: {inc.eta}</span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-sm mb-1">{inc.type}</h3>
                    <p className="text-xs text-slate-600 mb-2 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                      {inc.location}
                    </p>

                    <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-100 font-semibold text-slate-700">
                      <span className="flex items-center gap-1 text-slate-900">
                        <span className="material-symbols-outlined text-xs text-blue-600">ambulance</span>
                        {inc.unitAssigned}
                      </span>
                      <span className="text-teal-700 font-bold">{inc.hospital}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Large Tactical Dispatch Map + Dispatch Recommendation (7 cols) */}
        <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
          {/* Main Area: Large Live Tactical Map */}
          <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-slate-800 shadow-md bg-slate-950">
            <div className="absolute inset-0 opacity-70 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] bg-slate-950 flex items-center justify-center">
              {/* Tactical Pins */}
              {/* EMG-2048 Pin */}
              <div className="absolute left-[30%] top-[40%] flex flex-col items-center animate-pulse">
                <div className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-extrabold rounded shadow mb-1">
                  EMG-2048 (CRITICAL)
                </div>
                <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg border-2 border-white">
                  <span className="material-symbols-outlined text-sm">emergency</span>
                </div>
              </div>

              {/* ALS-204 Unit Pin */}
              <div className="absolute left-[50%] top-[55%] flex flex-col items-center">
                <div className="px-2 py-0.5 bg-blue-700 text-white text-[10px] font-bold rounded shadow mb-1">
                  ALS-204 (En Route 6m)
                </div>
                <div className="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center shadow border-2 border-white">
                  <span className="material-symbols-outlined text-xs">ambulance</span>
                </div>
              </div>

              {/* CityCare ER Pin */}
              <div className="absolute right-[25%] top-[25%] flex flex-col items-center">
                <div className="px-2 py-0.5 bg-teal-700 text-white text-[10px] font-bold rounded shadow mb-1">
                  CityCare ER (TB-03)
                </div>
                <div className="w-7 h-7 rounded-full bg-teal-700 text-white flex items-center justify-center shadow border-2 border-white">
                  <span className="material-symbols-outlined text-xs">local_hospital</span>
                </div>
              </div>
            </div>

            <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Central Tactical Dispatch Stream • Live Grid</span>
            </div>
          </div>

          {/* DISPATCH RECOMMENDATION Card */}
          <div className="bg-white border-2 border-indigo-600 rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-indigo-600 text-2xl">smart_toy</span>
                <h3 className="font-extrabold text-slate-900 text-base">DISPATCH RECOMMENDATION</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-indigo-200 uppercase">
                OPERATOR DECISION SUPPORT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 font-bold uppercase text-[10px] block mb-1">Recommended Ambulance</span>
                <div className="text-lg font-extrabold text-indigo-950 font-mono flex items-center gap-2">
                  <span>{emergencyCase.assignedUnit}</span>
                  <span className="text-xs font-normal text-slate-600">({emergencyCase.vehicleType})</span>
                </div>
                <p className="text-slate-700 font-semibold mt-1">
                  Reason: <span className="text-indigo-900 font-bold">"Closest suitable available ALS unit"</span>
                </p>
              </div>

              <div>
                <span className="text-slate-500 font-bold uppercase text-[10px] block mb-1">Supporting Factors</span>
                <ul className="space-y-1 text-slate-800 font-semibold">
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <span>✓</span> Distance ({emergencyCase.distance})
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <span>✓</span> ALS capability (Cardiac Telemetry Ready)
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <span>✓</span> Availability (Ready & Stationed)
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <span>✓</span> Estimated arrival time ({emergencyCase.eta})
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-100">
              <button
                onClick={() => dispatchAmbulance()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-4 py-2 rounded-lg text-xs transition-colors flex items-center gap-1 shadow-sm"
              >
                <span className="material-symbols-outlined text-base">check_circle</span>
                <span>Confirm & Authorize Dispatch</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
