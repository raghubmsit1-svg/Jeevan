"use client";

import Link from "next/link";
import { useEmergency } from "@/lib/emergency-context";

export default function HospitalEmergencyHubPage() {
  const { emergencyCase, toggleHospitalCheckitem } = useEmergency();

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-50 text-slate-900 flex flex-col font-sans p-4 sm:p-6">
      <div className="max-w-6xl mx-auto w-full space-y-6">
        {/* Hospital Portal Header Banner */}
        <div className="bg-teal-900 text-white p-5 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center font-extrabold text-2xl shadow">
              <span className="material-symbols-outlined">local_hospital</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
                {emergencyCase.targetHospital}
                <span className="bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">
                  CRITICAL PRE-ALERT
                </span>
              </h1>
              <p className="text-xs text-teal-100">JEEVAN Hospital Emergency Operations • ER Duty Lead: Dr. K. Sharma</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              href="/dispatcher"
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">dashboard</span> Command Center
            </Link>
            <Link
              href="/driver"
              className="bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1 shadow"
            >
              <span className="material-symbols-outlined text-sm">ambulance</span> Driver View
            </Link>
          </div>
        </div>

        {/* Top 4 Operational Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-1">Incoming Patients</span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono">3</span>
            <span className="text-[10px] text-red-600 font-bold block mt-0.5">1 Critical Red (EMG-2048)</span>
          </div>

          <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-1">ER Capacity</span>
            <span className="text-2xl font-extrabold text-amber-600 font-mono">82%</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">18 / 22 Beds Occupied</span>
          </div>

          <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-1">Trauma Bays</span>
            <span className="text-2xl font-extrabold text-teal-700 font-mono">4 Avail / 1 Res</span>
            <span className="text-[10px] text-teal-700 font-bold block mt-0.5">Bay {emergencyCase.traumaBay} Reserved</span>
          </div>

          <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <span className="text-slate-500 font-bold uppercase text-[10px] block mb-1">Critical Alerts</span>
            <span className="text-2xl font-extrabold text-red-600 font-mono">2</span>
            <span className="text-[10px] text-red-600 font-bold block mt-0.5">STEMI Cardiac Protocol</span>
          </div>
        </div>

        {/* HOSPITAL PRE-ALERT Card */}
        <div className="bg-white rounded-xl border-2 border-red-500 p-6 shadow-md relative overflow-hidden space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                <span>HOSPITAL PRE-ALERT • CASE {emergencyCase.caseId}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Patient: Critical ({emergencyCase.patientInfo})
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Condition: <strong className="text-red-600">Possible cardiac emergency (Acute STEMI)</strong> • Ambulance: <strong className="text-slate-900">{emergencyCase.assignedUnit}</strong>
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-center min-w-[140px]">
              <span className="text-[10px] text-red-700 font-extrabold uppercase tracking-wider block">ETA</span>
              <span className="text-3xl font-extrabold text-red-600 font-mono my-0.5 block">{emergencyCase.eta}</span>
              <span className="text-[10px] font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded border border-teal-200 inline-block">
                Trauma Bay: {emergencyCase.traumaBay} RESERVED
              </span>
            </div>
          </div>

          {/* Status Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-center font-bold">
            <div className="bg-teal-50 border border-teal-200 p-3 rounded-lg text-teal-900">
              <span className="text-[10px] text-teal-700 uppercase block font-extrabold">Trauma Bay</span>
              <span>{emergencyCase.traumaBay} — RESERVED</span>
            </div>
            <div className="bg-red-50 border border-red-200 p-3 rounded-lg text-red-900">
              <span className="text-[10px] text-red-700 uppercase block font-extrabold">Cardiac Team</span>
              <span>ALERTED & STANDBY</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-emerald-900">
              <span className="text-[10px] text-emerald-700 uppercase block font-extrabold">ER Status</span>
              <span>READY FOR HANDOFF</span>
            </div>
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg text-blue-900">
              <span className="text-[10px] text-blue-700 uppercase block font-extrabold">Transport Unit</span>
              <span>{emergencyCase.assignedUnit} ({emergencyCase.driverName})</span>
            </div>
          </div>

          {/* Pre-Arrival Operational Timeline */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
              Pre-Arrival Workflow Protocol Timeline
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs font-bold text-center">
              <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-emerald-800">
                ✓ Hospital notified
              </div>
              <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-emerald-800">
                ✓ ER alerted
              </div>
              <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-emerald-800">
                ✓ Trauma bay reserved
              </div>
              <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-emerald-800">
                ✓ Medical team alerted
              </div>
              <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-lg text-blue-800 animate-pulse">
                → Awaiting patient
              </div>
            </div>
          </div>

          {/* Pre-Arrival Preparation Checklist */}
          <div className="pt-2">
            <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">
              Pre-Arrival Trauma Readiness Checklist
            </h3>

            <div className="space-y-2">
              {emergencyCase.hospitalChecklist.map((item) => (
                <label
                  key={item.id}
                  onClick={() => toggleHospitalCheckitem(item.id)}
                  className={`flex items-center space-x-3 p-3 rounded-lg border text-xs cursor-pointer transition-all ${item.checked
                      ? "bg-emerald-50 border-emerald-200 text-emerald-950 font-medium"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => { }}
                    className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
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
