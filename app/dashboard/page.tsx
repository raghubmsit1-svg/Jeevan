"use client";

import Link from "next/link";
import { useEmergency } from "@/lib/emergency-context";

export default function DashboardPage() {
  const { emergencyCase } = useEmergency();

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-50 text-slate-900 p-4 sm:p-6 font-sans">
      <div className="max-w-4xl mx-auto w-full space-y-6">
        {/* Profile Banner */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center font-extrabold text-xl shadow">
              RK
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">{emergencyCase.patientName}</h1>
              <p className="text-xs text-slate-600 font-medium">{emergencyCase.patientInfo} • Citizen ID: JEEVAN-IND-88291</p>
              <div className="flex items-center gap-2 mt-2 text-xs">
                <span className="bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full font-bold border border-red-200">
                  Blood Group: O+ Positive
                </span>
                <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full font-bold border border-blue-200">
                  Organ Donor Registered
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/report"
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-5 py-3 rounded-xl shadow-md text-xs flex items-center gap-2 transition-all"
          >
            <span className="material-symbols-outlined text-base">sos</span>
            <span>REPORT EMERGENCY NOW</span>
          </Link>
        </div>

        {/* Medical History & Emergency Contacts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 font-bold text-sm text-red-600">
              <span className="material-symbols-outlined">medical_information</span>
              <span>Chronic Conditions & Allergies</span>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 bg-slate-100 rounded-lg border border-slate-200 font-semibold text-slate-800">
                Hypertension (Stage 1)
              </span>
              <span className="px-3 py-1 bg-red-50 text-red-700 rounded-lg border border-red-200 font-semibold">
                Penicillin Allergy (Severe)
              </span>
              <span className="px-3 py-1 bg-slate-100 rounded-lg border border-slate-200 font-semibold text-slate-800">
                Coronary Stent (2023)
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 font-bold text-sm text-slate-900">
              <span className="material-symbols-outlined">contact_phone</span>
              <span>Emergency Contacts</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div>
                  <div className="font-bold text-slate-900">Priya Kumar (Wife)</div>
                  <div className="text-[11px] text-slate-600">+91 98765 12345</div>
                </div>
                <a href="tel:911" className="text-red-600 font-bold text-xs hover:underline">
                  Call Contact
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Active & Past Emergency Logs */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-red-600">history</span>
            JEEVAN Emergency Response Logs
          </h2>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900 text-sm">Case {emergencyCase.caseId} ({emergencyCase.emergencyType})</span>
                  <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-extrabold">ACTIVE</span>
                </div>
                <div className="text-slate-600 mt-1">Assigned Unit: {emergencyCase.assignedUnit} • {emergencyCase.targetHospital}</div>
              </div>

              <Link
                href="/tracking"
                className="bg-red-600 text-white font-bold px-3.5 py-1.5 rounded-lg text-xs hover:bg-red-700 shadow-sm"
              >
                Track Live →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
