"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<"citizen" | "driver" | "dispatcher" | "hospital">("citizen");
  const [phoneOrId, setPhoneOrId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === "citizen") router.push("/report");
    else if (selectedRole === "driver") router.push("/driver");
    else if (selectedRole === "dispatcher") router.push("/dispatcher");
    else if (selectedRole === "hospital") router.push("/hospital");
  };

  const handleQuickDemoLogin = (role: "citizen" | "driver" | "dispatcher" | "hospital") => {
    if (role === "citizen") router.push("/report");
    else if (role === "driver") router.push("/driver");
    else if (role === "dispatcher") router.push("/dispatcher");
    else if (role === "hospital") router.push("/hospital");
  };

  return (
    <div className="min-h-[calc(100vh-48px)] flex items-center justify-center p-4 sm:p-6 bg-slate-50">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center mb-3 shadow-md">
              <span className="material-symbols-outlined text-white text-2xl">health_and_safety</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">JEEVAN</h1>
            <p className="text-xs text-slate-300 font-medium mt-1">Select Role Portal & Sign In</p>
          </div>
        </div>

        {/* Role Selector Buttons */}
        <div className="p-6">
          <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3">
            Choose Your Operational Role
          </label>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedRole("citizen")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "citizen"
                  ? "border-red-600 bg-red-50 text-red-700 font-bold shadow-sm"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900"
              }`}
            >
              <span className="material-symbols-outlined text-2xl text-red-600">person_alert</span>
              <div>
                <div className="text-sm font-bold">Citizen</div>
                <div className="text-[10px] text-slate-500">Emergency SOS</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("driver")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "driver"
                  ? "border-blue-600 bg-blue-50 text-blue-700 font-bold shadow-sm"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900"
              }`}
            >
              <span className="material-symbols-outlined text-2xl text-blue-600">ambulance</span>
              <div>
                <div className="text-sm font-bold">Driver</div>
                <div className="text-[10px] text-slate-500">ALS Unit #04</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("dispatcher")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "dispatcher"
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold shadow-sm"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900"
              }`}
            >
              <span className="material-symbols-outlined text-2xl text-indigo-600">dashboard</span>
              <div>
                <div className="text-sm font-bold">Dispatcher</div>
                <div className="text-[10px] text-slate-500">Command Center</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("hospital")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "hospital"
                  ? "border-teal-600 bg-teal-50 text-teal-700 font-bold shadow-sm"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900"
              }`}
            >
              <span className="material-symbols-outlined text-2xl text-teal-600">local_hospital</span>
              <div>
                <div className="text-sm font-bold">Hospital ER</div>
                <div className="text-[10px] text-slate-500">ER Operations</div>
              </div>
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {selectedRole === "citizen" ? "Phone Number" : "Employee ID / Badge No."}
              </label>
              <input
                type="text"
                required
                placeholder={selectedRole === "citizen" ? "+91 98765 43210" : "EMP-4492-DELHI"}
                value={phoneOrId}
                onChange={(e) => setPhoneOrId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Passcode / OTP</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3 rounded-lg shadow transition-all flex items-center justify-center gap-2"
            >
              <span>Access {selectedRole.toUpperCase()} Portal</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="text-center text-xs font-extrabold text-slate-500 mb-3">
              ⚡ INSTANT DEMO LOGIN (ONE-CLICK)
            </div>

            <div className="flex flex-wrap gap-2 justify-center text-xs">
              <button
                onClick={() => handleQuickDemoLogin("citizen")}
                className="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 font-bold hover:bg-red-200 transition-colors"
              >
                Citizen Emergency
              </button>
              <button
                onClick={() => handleQuickDemoLogin("driver")}
                className="px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 font-bold hover:bg-blue-200 transition-colors"
              >
                Driver Unit
              </button>
              <button
                onClick={() => handleQuickDemoLogin("dispatcher")}
                className="px-3 py-1.5 rounded-lg bg-indigo-100 text-indigo-700 font-bold hover:bg-indigo-200 transition-colors"
              >
                Command Center
              </button>
              <button
                onClick={() => handleQuickDemoLogin("hospital")}
                className="px-3 py-1.5 rounded-lg bg-teal-100 text-teal-700 font-bold hover:bg-teal-200 transition-colors"
              >
                Hospital ER Hub
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
