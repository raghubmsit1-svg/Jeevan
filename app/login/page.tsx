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
    if (selectedRole === "citizen") router.push("/emergency");
    else if (selectedRole === "driver") router.push("/driver");
    else if (selectedRole === "dispatcher") router.push("/dispatcher");
    else if (selectedRole === "hospital") router.push("/hospital");
  };

  const handleQuickDemoLogin = (role: "citizen" | "driver" | "dispatcher" | "hospital") => {
    if (role === "citizen") router.push("/emergency");
    else if (role === "driver") router.push("/driver");
    else if (role === "dispatcher") router.push("/dispatcher");
    else if (role === "hospital") router.push("/hospital");
  };

  return (
    <div className="min-h-[calc(100vh-45px)] flex items-center justify-center p-4 sm:p-6 bg-surface-container-low">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-outline-variant overflow-hidden">
        {/* Header */}
        <div className="bg-[#1A237E] text-white p-6 text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center mb-3 shadow-lg">
              <span className="material-symbols-outlined text-white text-3xl">health_and_safety</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">JEEVAN AI</h1>
            <p className="text-xs text-white/80 font-medium mt-1">Select Role Portal & Sign In</p>
          </div>
        </div>

        {/* Role Selector Buttons */}
        <div className="p-6">
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">
            Choose Your Operational Role
          </label>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedRole("citizen")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "citizen"
                  ? "border-primary-container bg-primary-container/10 text-primary-container font-bold shadow-sm"
                  : "border-outline-variant bg-surface hover:bg-surface-container text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">person_alert</span>
              <div>
                <div className="text-sm font-bold">Citizen</div>
                <div className="text-[10px] text-on-surface-variant">Emergency SOS</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("driver")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "driver"
                  ? "border-secondary bg-secondary/10 text-secondary font-bold shadow-sm"
                  : "border-outline-variant bg-surface hover:bg-surface-container text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">ambulance</span>
              <div>
                <div className="text-sm font-bold">Driver</div>
                <div className="text-[10px] text-on-surface-variant">ALS Unit #04</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("dispatcher")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "dispatcher"
                  ? "border-[#1A237E] bg-[#1A237E]/10 text-[#1A237E] font-bold shadow-sm"
                  : "border-outline-variant bg-surface hover:bg-surface-container text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">dashboard</span>
              <div>
                <div className="text-sm font-bold">Dispatcher</div>
                <div className="text-[10px] text-on-surface-variant">ID: 4492 Command</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("hospital")}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                selectedRole === "hospital"
                  ? "border-tertiary bg-tertiary/10 text-tertiary font-bold shadow-sm"
                  : "border-outline-variant bg-surface hover:bg-surface-container text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">local_hospital</span>
              <div>
                <div className="text-sm font-bold">Hospital ER</div>
                <div className="text-[10px] text-on-surface-variant">Apollo ER Hub</div>
              </div>
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                {selectedRole === "citizen" ? "Phone Number" : "Employee ID / Badge No."}
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  {selectedRole === "citizen" ? "phone" : "badge"}
                </span>
                <input
                  type="text"
                  required
                  placeholder={selectedRole === "citizen" ? "+91 98765 43210" : "EMP-4492-DELHI"}
                  value={phoneOrId}
                  onChange={(e) => setPhoneOrId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Passcode / OTP</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  lock
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-container hover:bg-primary text-white font-bold py-3 rounded-xl shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <span>Access {selectedRole.toUpperCase()} Portal</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>

          {/* Quick Demo Access Bar */}
          <div className="mt-6 pt-6 border-t border-outline-variant/50">
            <div className="text-center text-xs font-bold text-on-surface-variant/80 mb-3">
              ⚡ INSTANT DEMO LOGIN (ONE-CLICK)
            </div>

            <div className="flex flex-wrap gap-2 justify-center text-xs">
              <button
                onClick={() => handleQuickDemoLogin("citizen")}
                className="px-3 py-1.5 rounded-lg bg-primary-container/10 text-primary-container font-semibold hover:bg-primary-container hover:text-white transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">sos</span> Citizen Emergency
              </button>
              <button
                onClick={() => handleQuickDemoLogin("driver")}
                className="px-3 py-1.5 rounded-lg bg-secondary/10 text-secondary font-semibold hover:bg-secondary hover:text-white transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">ambulance</span> Driver Unit
              </button>
              <button
                onClick={() => handleQuickDemoLogin("dispatcher")}
                className="px-3 py-1.5 rounded-lg bg-[#1A237E]/10 text-[#1A237E] font-semibold hover:bg-[#1A237E] hover:text-white transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">dashboard</span> Dispatcher
              </button>
              <button
                onClick={() => handleQuickDemoLogin("hospital")}
                className="px-3 py-1.5 rounded-lg bg-tertiary/10 text-tertiary font-semibold hover:bg-tertiary hover:text-white transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">local_hospital</span> Hospital ER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
