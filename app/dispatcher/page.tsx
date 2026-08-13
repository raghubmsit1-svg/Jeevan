"use client";

import { useState } from "react";
import Link from "next/link";

interface Incident {
  id: string;
  type: string;
  location: string;
  severity: "critical" | "high" | "moderate";
  eta: string;
  unitAssigned: string;
  status: string;
}

export default function DispatcherPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "critical" | "high">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: "INC-9012",
      type: "Cardiac / Heart Attack",
      location: "NH-44, Sec 29, Delhi",
      severity: "critical",
      eta: "4m",
      unitAssigned: "ALS Unit #04",
      status: "En Route",
    },
    {
      id: "INC-9013",
      type: "Vehicle Collision",
      location: "Outer Ring Rd, Pitampura",
      severity: "critical",
      eta: "7m",
      unitAssigned: "ALS Unit #12",
      status: "Dispatched",
    },
    {
      id: "INC-9014",
      type: "Severe Respiratory Distress",
      location: "Vasant Kunj, Block C",
      severity: "high",
      eta: "9m",
      unitAssigned: "BLS Unit #08",
      status: "Triage AI Active",
    },
    {
      id: "INC-9015",
      type: "Stroke Emergency",
      location: "Connaught Place, Radial 3",
      severity: "high",
      eta: "5m",
      unitAssigned: "ALS Unit #02",
      status: "En Route",
    },
  ]);

  const filteredIncidents = incidents.filter((inc) => {
    const matchesFilter = activeFilter === "all" || inc.severity === activeFilter;
    const matchesSearch =
      inc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-[calc(100vh-45px)] bg-[#F5F5F5] text-on-surface flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Sidebar Drawer */}
      <aside className="w-full md:w-64 bg-white border-r border-outline-variant p-4 flex flex-col justify-between shrink-0 shadow-sm">
        <div>
          {/* Dispatcher Header */}
          <div className="flex items-center space-x-3 pb-4 mb-4 border-b border-outline-variant">
            <div className="w-10 h-10 rounded-full bg-[#1A237E] text-white flex items-center justify-center font-bold text-sm shadow">
              D44
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-[#1A237E]">Central Command</h2>
              <p className="text-[11px] text-on-surface-variant">Dispatcher ID: 4492</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <a
              href="#"
              className="flex items-center space-x-3 px-3 py-2 bg-primary-container/10 text-primary-container rounded-xl font-bold text-xs"
            >
              <span className="material-symbols-outlined text-base">dashboard</span>
              <span>Live Command Dashboard</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container rounded-xl text-xs font-medium transition-colors"
            >
              <span className="material-symbols-outlined text-base">map</span>
              <span>City Fleet Map</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container rounded-xl text-xs font-medium transition-colors"
            >
              <span className="material-symbols-outlined text-base">ambulance</span>
              <span>Fleet Allocation</span>
            </a>
            <Link
              href="/hospital"
              className="flex items-center space-x-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container rounded-xl text-xs font-medium transition-colors"
            >
              <span className="material-symbols-outlined text-base">local_hospital</span>
              <span>Hospital ER Capacity</span>
            </Link>
          </nav>
        </div>

        {/* Quick Fleet Counter Box */}
        <div className="p-3 bg-surface-container rounded-xl border border-outline-variant text-xs space-y-2 mt-4">
          <div className="flex justify-between font-bold">
            <span className="text-on-surface-variant">Active Ambulances</span>
            <span className="text-primary-container font-mono-data">14 / 18</span>
          </div>
          <div className="w-full bg-outline-variant/40 rounded-full h-1.5 overflow-hidden">
            <div className="bg-primary-container h-full w-[78%]"></div>
          </div>
          <div className="flex justify-between text-[10px] text-on-surface-variant">
            <span>Avg Response: 6m 24s</span>
            <span className="text-green-600 font-bold">99.4% SLA</span>
          </div>
        </div>
      </aside>

      {/* Main Command Dashboard */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Command Bar */}
        <header className="bg-white border-b border-outline-variant p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <span className="material-symbols-outlined text-[#1A237E] text-2xl font-bold">emergency</span>
            <h1 className="font-extrabold text-lg text-[#1A237E]">JEEVAN Central Dispatcher Grid</h1>
          </div>

          <div className="flex-1 max-w-md w-full">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">
                search
              </span>
              <input
                type="text"
                placeholder="Search incidents, vehicles, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-outline-variant text-xs focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="font-bold text-on-surface-variant">
              Active Calls: <strong className="text-primary-container text-sm">14</strong>
            </span>
            <button className="p-2 rounded-xl bg-surface border border-outline-variant hover:bg-surface-container transition-colors relative">
              <span className="material-symbols-outlined text-base">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            </button>
          </div>
        </header>

        {/* Content Layout */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
          {/* Left Incident List Panel */}
          <div className="w-full lg:w-96 bg-white border-r border-outline-variant flex flex-col overflow-hidden shrink-0">
            {/* Filter Tabs */}
            <div className="p-3 border-b border-outline-variant flex items-center gap-2 bg-surface">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFilter === "all"
                    ? "bg-[#1A237E] text-white shadow-sm"
                    : "bg-white text-on-surface-variant border border-outline-variant hover:bg-surface-container"
                }`}
              >
                All Incidents ({incidents.length})
              </button>
              <button
                onClick={() => setActiveFilter("critical")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFilter === "critical"
                    ? "bg-primary-container text-white shadow-sm"
                    : "bg-white text-on-surface-variant border border-outline-variant hover:bg-surface-container"
                }`}
              >
                Critical Red
              </button>
            </div>

            {/* Incidents List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {filteredIncidents.map((inc) => (
                <div
                  key={inc.id}
                  className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md relative overflow-hidden ${
                    inc.severity === "critical"
                      ? "border-primary-container/40 bg-red-50/50 hover:bg-red-50"
                      : "border-outline-variant/60 bg-white hover:bg-surface-container-low"
                  }`}
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-container"></div>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-primary-container text-white uppercase tracking-wider">
                      {inc.id} • {inc.severity}
                    </span>
                    <span className="font-mono-data text-xs font-bold text-primary-container">ETA: {inc.eta}</span>
                  </div>

                  <h3 className="font-extrabold text-sm text-on-surface mb-1">{inc.type}</h3>
                  <p className="text-xs text-on-surface-variant flex items-center gap-1 mb-2">
                    <span className="material-symbols-outlined text-sm">location_on</span> {inc.location}
                  </p>

                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-outline-variant/30">
                    <span className="font-bold text-secondary flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">ambulance</span> {inc.unitAssigned}
                    </span>
                    <span className="bg-surface-container px-2 py-0.5 rounded font-medium text-on-surface-variant">
                      {inc.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Fleet Map Grid Overlay */}
          <div className="flex-1 relative bg-slate-900 overflow-hidden flex flex-col">
            <div className="absolute inset-0 opacity-70 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] flex items-center justify-center">
              {/* Map grid graphics */}
              <div className="relative w-full h-full p-8 flex flex-col justify-between">
                {/* Active Pins Overlay */}
                <div className="absolute top-1/4 left-1/3 flex flex-col items-center animate-pulse">
                  <div className="px-2 py-1 bg-red-600 text-white text-[10px] font-extrabold rounded shadow-lg mb-1">
                    INC-9012 (NH-44)
                  </div>
                  <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl border-2 border-white">
                    <span className="material-symbols-outlined text-sm">emergency</span>
                  </div>
                </div>

                <div className="absolute bottom-1/3 right-1/4 flex flex-col items-center">
                  <div className="px-2 py-1 bg-[#1A237E] text-white text-[10px] font-bold rounded shadow-lg mb-1">
                    ALS Unit #04 (Moving)
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#1A237E] text-white flex items-center justify-center shadow-xl border-2 border-white">
                    <span className="material-symbols-outlined text-sm">ambulance</span>
                  </div>
                </div>

                <div className="absolute top-1/2 right-1/3 flex flex-col items-center">
                  <div className="px-2 py-1 bg-tertiary text-white text-[10px] font-bold rounded shadow-lg mb-1">
                    Apollo Hospitals ER (Ready)
                  </div>
                  <div className="w-8 h-8 rounded-full bg-tertiary text-white flex items-center justify-center shadow-xl border-2 border-white">
                    <span className="material-symbols-outlined text-sm">local_hospital</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Control Bar */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-2xl flex flex-wrap items-center justify-between text-white text-xs gap-3">
              <div className="flex items-center space-x-4">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Selected Incident</span>
                  <span className="font-extrabold text-sm text-red-400">INC-9012 (Cardiac)</span>
                </div>
                <div className="h-6 w-px bg-white/10"></div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">AI Recommended Route</span>
                  <span className="font-bold text-green-400">Express Corridor (Save 3.2 min)</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/driver"
                  className="px-4 py-2 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-xl transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">ambulance</span> Driver View
                </Link>
                <Link
                  href="/hospital"
                  className="px-4 py-2 bg-tertiary hover:bg-tertiary/90 text-white font-bold rounded-xl transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">local_hospital</span> Hospital ER View
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
