"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEmergency } from "@/lib/emergency-context";

const emergencyOptions = [
  {
    id: "chest_pain",
    title: "Chest Pain",
    desc: "Severe chest pressure, arm numbness, sweating, cardiac distress",
    icon: "favorite",
    priority: "CRITICAL",
    badgeColor: "bg-red-100 text-red-700 border-red-200",
  },
  {
    id: "road_accident",
    title: "Road Accident",
    desc: "Vehicle collision, severe trauma, heavy bleeding, injury",
    icon: "car_crash",
    priority: "CRITICAL",
    badgeColor: "bg-red-100 text-red-700 border-red-200",
  },
  {
    id: "breathing_difficulty",
    title: "Breathing Difficulty",
    desc: "Choking, severe shortness of breath, asthma attack",
    icon: "air",
    priority: "HIGH",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    id: "unconscious_person",
    title: "Unconscious Person",
    desc: "Unresponsive individual, fainting, severe head injury",
    icon: "person_off",
    priority: "CRITICAL",
    badgeColor: "bg-red-100 text-red-700 border-red-200",
  },
  {
    id: "severe_bleeding",
    title: "Severe Bleeding",
    desc: "Deep wound, arterial bleed, trauma injury requiring tourniquet",
    icon: "bloodtype",
    priority: "HIGH",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    id: "other_emergency",
    title: "Other Emergency",
    desc: "Allergic shock, burn injury, acute medical complication",
    icon: "medical_services",
    priority: "MODERATE",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
  },
];

export default function ReportEmergencyPage() {
  const router = useRouter();
  const { emergencyCase, reportEmergency } = useEmergency();
  const [selectedOption, setSelectedOption] = useState<string>("Chest Pain");

  const handleSelectOption = (title: string) => {
    setSelectedOption(title);
    reportEmergency(title);
  };

  const handleContinue = () => {
    reportEmergency(selectedOption);
    router.push("/triage");
  };

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-50 text-slate-900 flex flex-col justify-between p-4 sm:p-6 font-sans">
      <div className="max-w-3xl mx-auto w-full my-auto space-y-6">
        {/* Step Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
            STEP 1 OF 4: REPORT EMERGENCY
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Report an Emergency</h1>
          <p className="text-sm text-slate-600">Select the emergency type to initiate immediate assessment & ALS dispatch.</p>
        </div>

        {/* Location Detection Box */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <span>Location detected</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <p className="text-xs text-slate-600">{emergencyCase.location}</p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 hidden sm:inline-block">
            GPS High Precision
          </span>
        </div>

        {/* Emergency Type Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {emergencyOptions.map((opt) => {
            const isSelected = selectedOption === opt.title;
            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.title)}
                className={`p-5 rounded-xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "bg-white border-2 border-red-600 shadow-md ring-2 ring-red-100"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                        isSelected ? "bg-red-600 text-white" : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${opt.badgeColor}`}>
                      {opt.priority}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base text-slate-900 mb-1">{opt.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 font-medium">Selected for Case EMG-2048</span>
                  <span className={`font-bold ${isSelected ? "text-red-600" : "text-slate-400"}`}>
                    {isSelected ? "✓ Selected" : "Tap to select"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        <div className="pt-2">
          <button
            onClick={handleContinue}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-lg py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-red-500/30"
          >
            <span>Continue to Triage</span>
            <span className="material-symbols-outlined text-2xl">arrow_forward</span>
          </button>
          <p className="text-center text-xs text-slate-500 mt-2">
            Average reporting time: 4 seconds. Connects directly to Central Operations.
          </p>
        </div>
      </div>
    </div>
  );
}
