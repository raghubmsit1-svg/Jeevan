"use client";

import { useState } from "react";
import Link from "next/link";
import { useEmergency } from "@/lib/emergency-context";
import ReportEmergencyPage from "../report/page";
import AiTriagePage from "../triage/page";
import EmergencyActivatedPage from "../activated/page";
import LiveTrackingPage from "../tracking/page";

export default function EmergencyWorkflowContainer() {
  const { emergencyCase } = useEmergency();
  const [currentStep, setCurrentStep] = useState<"report" | "triage" | "activated" | "tracking">("report");

  return (
    <div className="flex-1 flex flex-col">
      {/* Step Navigation Pill Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 text-xs flex justify-center items-center gap-2">
        <button
          onClick={() => setCurrentStep("report")}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            currentStep === "report" ? "bg-red-600 text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          1. Report
        </button>
        <span className="text-slate-700">→</span>
        <button
          onClick={() => setCurrentStep("triage")}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            currentStep === "triage" ? "bg-red-600 text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          2. Triage
        </button>
        <span className="text-slate-700">→</span>
        <button
          onClick={() => setCurrentStep("activated")}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            currentStep === "activated" ? "bg-red-600 text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          3. Response Activated
        </button>
        <span className="text-slate-700">→</span>
        <button
          onClick={() => setCurrentStep("tracking")}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            currentStep === "tracking" ? "bg-red-600 text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          4. Live Tracking
        </button>
      </div>

      {/* Render selected step */}
      <div className="flex-1">
        {currentStep === "report" && <ReportEmergencyPage />}
        {currentStep === "triage" && <AiTriagePage />}
        {currentStep === "activated" && <EmergencyActivatedPage />}
        {currentStep === "tracking" && <LiveTrackingPage />}
      </div>
    </div>
  );
}
