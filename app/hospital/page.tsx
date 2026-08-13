"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function HospitalPage() {
  const [vitals, setVitals] = useState({
    hr: 124,
    bp: "145/90",
    spo2: 94,
    temp: "98.6°F",
  });

  const [checklist, setChecklist] = useState([
    { id: 1, label: "Cardiac Cath Lab pre-warmed & standby", checked: true },
    { id: 2, label: "On-Duty Interventional Cardiologist (Dr. Sharma) alerted", checked: true },
    { id: 3, label: "Trauma Bay 2 reserved & prepped with ventilator", checked: true },
    { id: 4, label: "Blood Bank O Positive crossmatch ready", checked: false },
    { id: 5, label: "ECG Telemetry waveform verified by ER Physician", checked: true },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVitals((prev) => ({
        ...prev,
        hr: 120 + Math.floor(Math.random() * 8) - 4,
        spo2: Math.min(99, Math.max(92, prev.spo2 + (Math.random() > 0.5 ? 1 : -1))),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleCheck = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  return (
    <div className="min-h-[calc(100vh-45px)] bg-surface text-on-surface flex flex-col justify-between p-4 sm:p-6 font-sans">
      <div className="max-w-6xl mx-auto w-full space-y-6">
        {/* Hospital Header Banner */}
        <div className="bg-[#005F7B] text-white p-5 rounded-2xl shadow-lg flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center font-extrabold text-2xl shadow">
              <span className="material-symbols-outlined">local_hospital</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
                Apollo Hospitals | Emergency Department
                <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">
                  CRITICAL INCOMING
                </span>
              </h1>
              <p className="text-xs text-white/80">JEEVAN AI Hospital Hub • ER Duty Lead: Dr. K. Sharma</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              href="/dispatcher"
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">dashboard</span> Dispatcher Grid
            </Link>
            <Link
              href="/emergency"
              className="bg-primary-container hover:bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors flex items-center gap-1 shadow"
            >
              <span className="material-symbols-outlined text-sm">sos</span> Citizen View
            </Link>
          </div>
        </div>

        {/* Live Incoming Patient Stream Card */}
        <div className="bg-white rounded-2xl border-2 border-primary-container/40 p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 animate-pulse"></div>

          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span> INCOMING ALS AMBULANCE
              </div>
              <h2 className="text-2xl font-extrabold text-on-surface">Patient: Male, 54 Years (Acute STEMI Cardiac)</h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Transport: ALS Ambulance Unit #04 • Driver: Ramesh Kumar • Pickup: NH-44, Sec 29
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-center min-w-[140px]">
              <div className="text-[10px] text-red-600 font-extrabold uppercase tracking-wider">Estimated Arrival</div>
              <div className="text-3xl font-extrabold text-red-600 my-0.5">4 MIN</div>
              <div className="text-[10px] font-bold text-red-500">Trauma Bay 2 Allocated</div>
            </div>
          </div>

          {/* Real-time Telemetry Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-900 text-white p-5 rounded-xl mb-6 shadow-inner">
            <div className="border-r border-slate-700 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Heart Rate</span>
              <span className="text-2xl sm:text-3xl font-mono-data font-extrabold text-red-400 flex items-center gap-1">
                {vitals.hr} <span className="text-xs text-slate-400">BPM</span>
              </span>
            </div>

            <div className="border-r border-slate-700 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Blood Pressure</span>
              <span className="text-2xl sm:text-3xl font-mono-data font-extrabold text-blue-400">{vitals.bp}</span>
            </div>

            <div className="border-r border-slate-700 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Oxygen SpO2</span>
              <span className="text-2xl sm:text-3xl font-mono-data font-extrabold text-cyan-400">{vitals.spo2}%</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Body Temp</span>
              <span className="text-2xl sm:text-3xl font-mono-data font-extrabold text-amber-400">{vitals.temp}</span>
            </div>
          </div>

          {/* ECG Waveform Animation Mockup */}
          <div className="bg-black p-3 rounded-xl border border-slate-800 flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2 text-xs text-green-400 font-mono-data font-bold">
              <span className="material-symbols-outlined text-base animate-pulse">monitoring</span>
              <span>LIVE LEAD II ECG TELEMETRY: ST-ELEVATION DETECTED</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono-data">STREAMING 100Hz</span>
          </div>

          {/* Trauma Bay Allocation Grid */}
          <div className="mb-6">
            <h3 className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider mb-3">
              Emergency Trauma Bay Occupancy Grid
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl border border-outline-variant bg-surface-container text-xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>Trauma Bay 1</span>
                  <span className="text-red-600">OCCUPIED</span>
                </div>
                <p className="text-[11px] text-on-surface-variant">Patient: Trauma MVA</p>
              </div>

              <div className="p-3.5 rounded-xl border-2 border-primary-container bg-primary-container/10 text-xs shadow-md">
                <div className="flex justify-between font-extrabold text-primary-container mb-1">
                  <span>Trauma Bay 2</span>
                  <span className="animate-pulse">RESERVED</span>
                </div>
                <p className="text-[11px] font-bold text-on-surface">Incoming Cardiac (ALS #04)</p>
              </div>

              <div className="p-3.5 rounded-xl border border-green-300 bg-green-50 text-xs">
                <div className="flex justify-between font-bold text-green-700 mb-1">
                  <span>Trauma Bay 3</span>
                  <span>READY</span>
                </div>
                <p className="text-[11px] text-green-600">Cleaned & Sterilized</p>
              </div>

              <div className="p-3.5 rounded-xl border border-green-300 bg-green-50 text-xs">
                <div className="flex justify-between font-bold text-green-700 mb-1">
                  <span>Trauma Bay 4</span>
                  <span>READY</span>
                </div>
                <p className="text-[11px] text-green-600">Cleaned & Sterilized</p>
              </div>
            </div>
          </div>

          {/* Pre-Arrival Preparation Checklist */}
          <div>
            <h3 className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider mb-3">
              Pre-Arrival Trauma Team Readiness Checklist
            </h3>

            <div className="space-y-2">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`flex items-center space-x-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                    item.checked
                      ? "bg-green-50 border-green-200 text-green-900 font-medium"
                      : "bg-surface border-outline-variant text-on-surface-variant"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => {}}
                    className="w-4 h-4 text-green-600 rounded border-outline-variant focus:ring-green-500"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
