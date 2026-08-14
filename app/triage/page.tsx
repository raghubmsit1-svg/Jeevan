"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEmergency } from "@/lib/emergency-context";

export default function AiTriagePage() {
  const router = useRouter();
  const { emergencyCase, completeTriage, dispatchAmbulance } = useEmergency();

  const [answers, setAnswers] = useState({
    whatHappened: emergencyCase.triageAnswers.whatHappened || "Chest pain + difficulty breathing",
    isConscious: "Yes, conscious but in distress",
    isBreathing: "No, rapid heavy breathing",
    peopleCount: "1 person",
  });

  const [showAssessment, setShowAssessment] = useState(true);

  const handleDispatch = () => {
    completeTriage(answers);
    dispatchAmbulance();
    router.push("/activated");
  };

  return (
    <div className="min-h-[calc(100vh-48px)] bg-slate-50 text-slate-900 flex flex-col justify-between p-4 sm:p-6 font-sans">
      <div className="max-w-3xl mx-auto w-full my-auto space-y-6">
        {/* Step Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
            STEP 2 OF 4: TRIAGE
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Clinical Triage</h1>
          <p className="text-sm text-slate-600">Answer 4 quick questions to confirm clinical priority and dispatch criteria.</p>
        </div>

        {/* 4 Interactive Triage Questions Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
          {/* Q1 */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider">
              1. What happened?
            </label>
            <input
              type="text"
              value={answers.whatHappened}
              onChange={(e) => setAnswers({ ...answers, whatHappened: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          {/* Q2 */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider">
              2. Is the person conscious?
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {["Yes, conscious but in distress", "Unconscious", "Fainting / Intermittent"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers({ ...answers, isConscious: opt })}
                  className={`p-2.5 rounded-lg border text-center font-semibold transition-all ${
                    answers.isConscious === opt
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider">
              3. Is the person breathing normally?
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {["Normal Breathing", "No, rapid heavy breathing", "Not Breathing / Gasping"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers({ ...answers, isBreathing: opt })}
                  className={`p-2.5 rounded-lg border text-center font-semibold transition-all ${
                    answers.isBreathing === opt
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Q4 */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider">
              4. How many people need help?
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {["1 person", "2-3 people", "4+ people"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers({ ...answers, peopleCount: opt })}
                  className={`p-2.5 rounded-lg border text-center font-semibold transition-all ${
                    answers.peopleCount === opt
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* EMERGENCY ASSESSMENT Card */}
        {showAssessment && (
          <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-red-200 pb-3">
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-red-600 text-2xl animate-pulse">
                  clinical_notes
                </span>
                <h2 className="font-extrabold text-slate-900 text-lg">EMERGENCY ASSESSMENT</h2>
              </div>
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
                PRIORITY: {emergencyCase.priority}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-slate-700 block mb-1.5 uppercase text-[11px]">
                  Symptoms Detected:
                </span>
                <ul className="space-y-1 text-slate-800 font-semibold">
                  <li className="flex items-center gap-1.5">
                    <span className="text-red-600">•</span> Chest pain
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-red-600">•</span> Difficulty breathing
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-red-600">•</span> Dizziness
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <div>
                  <span className="font-bold text-slate-700 block text-[11px] uppercase">Reason:</span>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    "Symptoms indicate a potentially life-threatening emergency."
                  </p>
                </div>
                <div>
                  <span className="font-bold text-slate-700 block text-[11px] uppercase">Recommendation:</span>
                  <p className="text-red-700 font-extrabold">
                    "Dispatch ALS ambulance immediately."
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-[11px] text-slate-500 italic pt-2 border-t border-red-200">
              Clinical assessment supports emergency dispatch decisions and does not replace medical diagnosis.
            </p>
          </div>
        )}

        {/* Dispatch CTA */}
        <div className="pt-2">
          <button
            onClick={handleDispatch}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-lg py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-red-500/30"
          >
            <span className="material-symbols-outlined text-2xl animate-bounce">ambulance</span>
            <span>DISPATCH AMBULANCE</span>
          </button>
        </div>
      </div>
    </div>
  );
}
