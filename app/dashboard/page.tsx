"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-[calc(100vh-45px)] bg-surface text-on-surface p-4 sm:p-6 font-sans">
      <div className="max-w-4xl mx-auto w-full space-y-6">
        {/* Profile Banner */}
        <div className="bg-white rounded-2xl border border-outline-variant p-6 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-primary-container text-white flex items-center justify-center font-extrabold text-2xl shadow-lg">
              RK
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-on-surface">Rajesh Kumar</h1>
              <p className="text-xs text-on-surface-variant font-medium">Citizen ID: JEEVAN-IND-88291 • Male, 54y</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full text-xs font-bold">
                  Blood Group: O+ Positive
                </span>
                <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-bold">
                  Organ Donor Registered
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/emergency"
            className="bg-primary-container hover:bg-primary text-white font-extrabold px-5 py-3 rounded-xl shadow-md text-xs flex items-center gap-2 transition-all"
          >
            <span className="material-symbols-outlined text-base">sos</span>
            <span>LAUNCH EMERGENCY DISPATCH</span>
          </Link>
        </div>

        {/* Medical History & Emergency Contacts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 font-bold text-sm text-primary-container">
              <span className="material-symbols-outlined">medical_information</span>
              <span>Chronic Medical Conditions & Allergies</span>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 bg-surface-container rounded-lg border border-outline-variant font-semibold">
                Hypertension (Stage 1)
              </span>
              <span className="px-3 py-1 bg-red-50 text-red-700 rounded-lg border border-red-200 font-semibold">
                Penicillin Allergy (Severe)
              </span>
              <span className="px-3 py-1 bg-surface-container rounded-lg border border-outline-variant font-semibold">
                Coronary Stent (2023)
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 font-bold text-sm text-secondary">
              <span className="material-symbols-outlined">contact_phone</span>
              <span>Emergency Contacts</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2.5 bg-surface rounded-xl border border-outline-variant/60">
                <div>
                  <div className="font-bold">Priya Kumar (Wife)</div>
                  <div className="text-[11px] text-on-surface-variant">+91 98765 12345</div>
                </div>
                <a href="tel:911" className="text-primary-container font-bold text-xs underline">
                  Call Primary
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Past Emergency Dispatch Logs */}
        <div className="bg-white rounded-2xl border border-outline-variant p-6 shadow-sm">
          <h2 className="font-extrabold text-base text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container">history</span>
            Past JEEVAN Emergency Dispatch Logs
          </h2>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl border border-outline-variant bg-surface flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-bold text-on-surface text-sm">Cardiac Emergency Dispatch</div>
                <div className="text-on-surface-variant">Assigned Unit: ALS Unit #04 • Apollo ER</div>
                <div className="text-[10px] text-on-surface-variant mt-1">Date: 12 Aug 2026, 19:15 IST</div>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold uppercase text-[10px]">
                Completed (8m 42s)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
