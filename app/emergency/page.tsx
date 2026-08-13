"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type EmergencyStep = "select_type" | "ai_triage" | "finding_unit" | "live_tracking" | "hospital_notified";

export default function EmergencyPage() {
  const [step, setStep] = useState<EmergencyStep>("select_type");
  const [selectedType, setSelectedType] = useState<string | null>(null);

  // AI Triage Chat messages
  const [triageMessages, setTriageMessages] = useState<Array<{ sender: "ai" | "user"; text: string }>>([
    {
      sender: "ai",
      text: "JEEVAN AI Emergency Triage Active. What is the patient's current condition and location?",
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [triageRiskLevel, setTriageRiskLevel] = useState<string | null>(null);

  // Vitals simulation state
  const [heartRate, setHeartRate] = useState(124);
  const [bloodPressure, setBloodPressure] = useState("145/90");
  const [spo2, setSpo2] = useState(94);

  // Simulate vitals fluctuations during live tracking
  useEffect(() => {
    if (step === "live_tracking" || step === "hospital_notified") {
      const interval = setInterval(() => {
        setHeartRate((prev) => 120 + Math.floor(Math.random() * 8) - 4);
        setSpo2((prev) => Math.min(99, Math.max(92, prev + (Math.random() > 0.5 ? 1 : -1))));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleSelectEmergencyType = (typeTitle: string) => {
    setSelectedType(typeTitle);
    setStep("ai_triage");
    setTriageRiskLevel("Calculating Triage Score...");

    setTimeout(() => {
      setTriageRiskLevel("ESI Level 1 (CRITICAL RED)");
      setTriageMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: `Selected Emergency: ${typeTitle}. I am dispatching an Advanced Life Support (ALS) Unit. Is the patient currently conscious and breathing?`,
        },
      ]);
    }, 1200);
  };

  const handleSendTriageMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const text = userInput;
    setUserInput("");
    setTriageMessages((prev) => [...prev, { sender: "user", text }]);
    setIsAiThinking(true);

    setTimeout(() => {
      setIsAiThinking(false);
      setTriageMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Understood. High priority dispatch confirmed. ALS Unit #04 with Paramedic Team is en route. Tap 'Confirm Dispatch' below to proceed to Live GPS Tracking.",
        },
      ]);
    }, 1500);
  };

  const startDispatchSearch = () => {
    setStep("finding_unit");
    setTimeout(() => {
      setStep("live_tracking");
    }, 3000);
  };

  return (
    <div className="min-h-[calc(100vh-45px)] bg-surface text-on-surface flex flex-col justify-between relative overflow-hidden">
      {/* Header Bar */}
      <div className="bg-[#AF101A] text-white p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <Link href="/" className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </Link>
          <div>
            <h1 className="font-extrabold text-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-white text-xl animate-pulse">sos</span>
              JEEVAN Emergency Portal
            </h1>
            <p className="text-xs text-white/80 font-medium">GPS Location: Active (NH-44, Sec 29, New Delhi)</p>
          </div>
        </div>

        {selectedType && (
          <span className="bg-white/20 border border-white/30 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            {selectedType}
          </span>
        )}
      </div>

      {/* STEP 1: SELECT EMERGENCY TYPE */}
      {step === "select_type" && (
        <div className="max-w-2xl mx-auto w-full p-4 sm:p-6 my-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/10 text-primary-container text-xs font-bold uppercase tracking-wider mb-2">
              Step 1 of 3: Select Severity Type
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface">What is the Medical Emergency?</h2>
            <p className="text-sm text-on-surface-variant mt-1">Tap a card for instant AI Triage and immediate ALS dispatch.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => handleSelectEmergencyType("Cardiac / Heart Attack")}
              className="p-5 rounded-2xl bg-white border-2 border-primary-container/30 hover:border-primary-container hover:bg-primary-container/5 transition-all text-left shadow-sm hover:shadow-md group relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-container text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-2xl">favorite</span>
              </div>
              <h3 className="font-extrabold text-lg text-primary-container mb-1">Cardiac / Heart Attack</h3>
              <p className="text-xs text-on-surface-variant">Severe chest pain, arm numbness, sweating, difficulty breathing.</p>
              <span className="inline-block mt-3 text-xs font-bold text-primary-container">Priority: ALS Critical Red →</span>
            </button>

            <button
              onClick={() => handleSelectEmergencyType("Trauma / Accident")}
              className="p-5 rounded-2xl bg-white border-2 border-error-container hover:border-error transition-all text-left shadow-sm hover:shadow-md group"
            >
              <div className="w-12 h-12 rounded-xl bg-error text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-2xl">car_crash</span>
              </div>
              <h3 className="font-extrabold text-lg text-error mb-1">Trauma / Severe Accident</h3>
              <p className="text-xs text-on-surface-variant">Major collision, heavy bleeding, fracture, fall from height.</p>
              <span className="inline-block mt-3 text-xs font-bold text-error">Priority: Trauma Response →</span>
            </button>

            <button
              onClick={() => handleSelectEmergencyType("Respiratory Distress")}
              className="p-5 rounded-2xl bg-white border-2 border-secondary/30 hover:border-secondary transition-all text-left shadow-sm hover:shadow-md group"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-2xl">air</span>
              </div>
              <h3 className="font-extrabold text-lg text-secondary mb-1">Respiratory Distress</h3>
              <p className="text-xs text-on-surface-variant">Choking, asthma attack, cyanosis, severe shortness of breath.</p>
              <span className="inline-block mt-3 text-xs font-bold text-secondary">Priority: High Oxygen ALS →</span>
            </button>

            <button
              onClick={() => handleSelectEmergencyType("Stroke / Paralysis")}
              className="p-5 rounded-2xl bg-white border-2 border-tertiary/30 hover:border-tertiary transition-all text-left shadow-sm hover:shadow-md group"
            >
              <div className="w-12 h-12 rounded-xl bg-tertiary text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-2xl">psychology</span>
              </div>
              <h3 className="font-extrabold text-lg text-tertiary mb-1">Stroke / Facial Droop</h3>
              <p className="text-xs text-on-surface-variant">FAST symptoms: Facial weakness, arm weakness, slurred speech.</p>
              <span className="inline-block mt-3 text-xs font-bold text-tertiary">Priority: Neuro Emergency →</span>
            </button>

            <button
              onClick={() => handleSelectEmergencyType("Pregnancy / Labor Emergency")}
              className="p-5 rounded-2xl bg-white border-2 border-outline-variant hover:border-primary-container transition-all text-left shadow-sm group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#4C56AF] text-white flex items-center justify-center mb-3 shadow-md">
                <span className="material-symbols-outlined text-2xl">child_care</span>
              </div>
              <h3 className="font-extrabold text-lg text-[#4C56AF] mb-1">Pregnancy / Labor</h3>
              <p className="text-xs text-on-surface-variant">Active labor, complication, heavy bleeding, sudden severe pain.</p>
              <span className="inline-block mt-3 text-xs font-bold text-[#4C56AF]">Priority: Maternal ALS →</span>
            </button>

            <button
              onClick={() => handleSelectEmergencyType("Other Critical Medical Emergency")}
              className="p-5 rounded-2xl bg-white border-2 border-outline-variant hover:border-primary-container transition-all text-left shadow-sm group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#005F7B] text-white flex items-center justify-center mb-3 shadow-md">
                <span className="material-symbols-outlined text-2xl">emergency</span>
              </div>
              <h3 className="font-extrabold text-lg text-[#005F7B] mb-1">Other Emergency</h3>
              <p className="text-xs text-on-surface-variant">Allergic shock (Anaphylaxis), burn injury, severe fever/seizure.</p>
              <span className="inline-block mt-3 text-xs font-bold text-[#005F7B]">Priority: General Medical →</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: AI TRIAGE ASSESSMENT CHAT */}
      {step === "ai_triage" && (
        <div className="max-w-3xl mx-auto w-full p-4 flex-1 flex flex-col justify-between">
          <div>
            {/* Risk Banner */}
            <div className="bg-primary-container text-white p-4 rounded-2xl mb-4 flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center animate-spin">
                  <span className="material-symbols-outlined text-white">autorenew</span>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-white/80">AI Triage Status</div>
                  <div className="text-lg font-extrabold">{triageRiskLevel}</div>
                </div>
              </div>
              <button
                onClick={startDispatchSearch}
                className="bg-white text-primary-container font-extrabold px-4 py-2 rounded-xl text-xs hover:bg-white/90 transition-all shadow"
              >
                SKIP TO DISPATCH →
              </button>
            </div>

            {/* Chat Box */}
            <div className="bg-white rounded-2xl border border-outline-variant/60 p-4 h-[380px] overflow-y-auto space-y-3 shadow-inner">
              {triageMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-primary-container text-white rounded-tr-none"
                        : "bg-surface-container text-on-surface rounded-tl-none border border-outline-variant/40"
                    }`}
                  >
                    {msg.sender === "ai" && (
                      <div className="flex items-center gap-1.5 font-bold text-xs text-primary-container mb-1">
                        <span className="material-symbols-outlined text-sm">smart_toy</span>
                        <span>JEEVAN Triage Bot</span>
                      </div>
                    )}
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
              {isAiThinking && (
                <div className="flex justify-start">
                  <div className="bg-surface-container text-on-surface p-3 rounded-2xl text-xs flex items-center space-x-2">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce [animation-delay:0.2s]">●</span>
                    <span className="animate-bounce [animation-delay:0.4s]">●</span>
                    <span className="ml-2 font-medium">Analyzing symptoms & locating nearest ALS ambulance...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form & Confirm Controls */}
          <div className="mt-4 space-y-3">
            <form onSubmit={handleSendTriageMessage} className="flex gap-2">
              <input
                type="text"
                placeholder="Type additional symptoms or details..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-outline-variant bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
              <button
                type="submit"
                className="bg-primary-container hover:bg-primary text-white px-5 rounded-xl font-bold flex items-center justify-center"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>

            <button
              onClick={startDispatchSearch}
              className="w-full bg-[#1A237E] hover:bg-[#1A237E]/90 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all text-base flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">ambulance</span>
              <span>CONFIRM & DISPATCH AMBULANCE NOW</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: FINDING AMBULANCE (RADAR PULSE ANIMATION) */}
      {step === "finding_unit" && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
          <div className="w-48 h-48 rounded-full border-4 border-primary-container/30 flex items-center justify-center relative mb-8 animate-pulse-sos">
            <div className="w-32 h-32 rounded-full bg-primary-container/20 flex items-center justify-center animate-ping"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-container text-6xl">ambulance</span>
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-on-surface mb-2">Locating Nearest ALS Ambulance</h2>
          <p className="text-sm text-on-surface-variant mb-4">
            AI route optimizer connecting to <strong className="text-primary">ALS Unit #04</strong> (Apollo Health Network)...
          </p>

          <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden mb-2">
            <div className="bg-primary-container h-full animate-pulse w-3/4"></div>
          </div>
          <span className="text-xs font-mono-data text-on-surface-variant font-bold">Estimated Dispatch Time: 4 SECONDS</span>
        </div>
      )}

      {/* STEP 4 & 5: LIVE TRACKING & HOSPITAL NOTIFIED */}
      {(step === "live_tracking" || step === "hospital_notified") && (
        <div className="max-w-4xl mx-auto w-full p-4 flex-1 flex flex-col gap-4">
          {/* Status Header Bar */}
          <div className="bg-white p-4 rounded-2xl border border-outline-variant shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-white flex items-center justify-center font-extrabold text-xl shadow">
                4m
              </div>
              <div>
                <div className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Estimated Arrival (ETA)</div>
                <div className="text-lg font-extrabold text-primary-container flex items-center gap-2">
                  ALS Ambulance Unit #04 En Route
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <a
                href="tel:911"
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow"
              >
                <span className="material-symbols-outlined text-sm">call</span>
                <span>Call Driver (Ramesh)</span>
              </a>
              <button
                onClick={() => setStep("hospital_notified")}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  step === "hospital_notified"
                    ? "bg-tertiary text-white border-tertiary shadow"
                    : "bg-surface text-on-surface border-outline-variant hover:bg-surface-container"
                }`}
              >
                <span className="material-symbols-outlined text-sm">local_hospital</span>
                <span>Hospital Status</span>
              </button>
            </div>
          </div>

          {/* Interactive Map Overlay View */}
          <div className="relative w-full h-[280px] sm:h-[340px] rounded-2xl overflow-hidden border border-outline-variant shadow-inner bg-slate-900">
            {/* Simulated Live Map background */}
            <div className="absolute inset-0 opacity-70 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] bg-slate-900 flex items-center justify-center">
              {/* Animated Route Line */}
              <svg className="absolute inset-0 w-full h-full">
                <path
                  d="M 60 220 Q 200 120 450 180 T 700 100"
                  fill="none"
                  stroke="#d32f2f"
                  strokeWidth="5"
                  strokeDasharray="8 8"
                  className="animate-pulse"
                />
              </svg>

              {/* Patient Pin */}
              <div className="absolute left-[15%] bottom-[20%] flex flex-col items-center">
                <div className="px-2 py-1 bg-primary-container text-white text-[10px] font-bold rounded shadow-md mb-1">
                  PATIENT (NH-44, Sec 29)
                </div>
                <div className="w-6 h-6 rounded-full bg-primary-container text-white flex items-center justify-center animate-bounce shadow-lg">
                  <span className="material-symbols-outlined text-xs">person_pin</span>
                </div>
              </div>

              {/* Ambulance Moving Pin */}
              <div className="absolute right-[25%] top-[30%] flex flex-col items-center animate-pulse">
                <div className="px-2 py-1 bg-[#1A237E] text-white text-[10px] font-bold rounded shadow-md mb-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  ALS Unit #04 (40 km/h)
                </div>
                <div className="w-8 h-8 rounded-full bg-[#1A237E] text-white flex items-center justify-center shadow-xl border-2 border-white">
                  <span className="material-symbols-outlined text-sm">ambulance</span>
                </div>
              </div>
            </div>

            {/* Live Telemetry Overlay Card */}
            <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-outline-variant shadow-lg flex flex-wrap items-center justify-between text-xs">
              <div className="flex items-center space-x-3">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-red-600 animate-pulse text-base">favorite</span>
                  <span className="font-mono-data font-bold text-on-surface">{heartRate} BPM</span>
                </div>
                <div className="h-4 w-px bg-outline-variant"></div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-blue-600 text-base">speed</span>
                  <span className="font-mono-data font-bold text-on-surface">BP: {bloodPressure}</span>
                </div>
                <div className="h-4 w-px bg-outline-variant"></div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-cyan-600 text-base">air</span>
                  <span className="font-mono-data font-bold text-on-surface">SpO2: {spo2}%</span>
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase text-primary-container tracking-wider">
                Live Vitals Stream Active
              </span>
            </div>
          </div>

          {/* Hospital Bed Notification Panel */}
          {step === "hospital_notified" && (
            <div className="bg-tertiary-container/10 border-2 border-tertiary rounded-2xl p-4 shadow-sm animate-fade-in">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-tertiary text-white flex items-center justify-center shadow">
                    <span className="material-symbols-outlined">local_hospital</span>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-tertiary text-base">Apollo Hospitals ER - Pre-Arrival Protocol Active</h3>
                    <p className="text-xs text-on-surface-variant">
                      Trauma Bay 2 pre-allocated. Cardiac emergency team alerted with patient telemetry.
                    </p>
                  </div>
                </div>
                <span className="bg-tertiary text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Bed Reserved
                </span>
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="grid grid-cols-2 gap-3 mt-2">
            <Link
              href="/driver"
              className="p-3 bg-secondary/10 border border-secondary/30 hover:bg-secondary hover:text-white rounded-xl text-center font-bold text-xs text-secondary transition-all flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">ambulance</span> View Driver Perspective
            </Link>
            <Link
              href="/hospital"
              className="p-3 bg-tertiary/10 border border-tertiary/30 hover:bg-tertiary hover:text-white rounded-xl text-center font-bold text-xs text-tertiary transition-all flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">local_hospital</span> View Hospital ER Feed
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
