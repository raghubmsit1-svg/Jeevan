"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="relative min-h-[calc(100vh-45px)] flex flex-col justify-between overflow-hidden bg-surface-container-lowest text-on-surface">
      {/* Dynamic Animated background lines */}
      <div className="abstract-lines">
        <div className="line" style={{ top: "20%", left: "-50%", animationDelay: "0s", opacity: 0.7 }}></div>
        <div className="line" style={{ top: "40%", left: "-20%", animationDelay: "2s", opacity: 0.5 }}></div>
        <div className="line" style={{ top: "60%", left: "-80%", animationDelay: "4s", opacity: 0.8 }}></div>
        <div className="line" style={{ top: "80%", left: "10%", animationDelay: "1s", opacity: 0.6 }}></div>
      </div>

      {/* Main Hero Banner */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 z-10 relative max-w-4xl mx-auto text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container/10 border border-primary-container/20 text-primary-container mb-8 animate-pulse">
          <span className="material-symbols-outlined text-sm">bolt</span>
          <span className="text-xs font-bold uppercase tracking-wider">AI Autonomous Emergency Network</span>
        </div>

        {/* JEEVAN Heart / Shield Logo Icon */}
        <div className="w-36 h-36 md:w-48 md:h-48 mb-8 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-primary-container/20 rounded-full animate-pulse-sos blur-xl"></div>
          <div className="relative z-10 w-full h-full rounded-full bg-gradient-to-tr from-primary to-primary-container p-6 shadow-2xl flex items-center justify-center border-4 border-white/80">
            <span className="material-symbols-outlined text-white text-7xl md:text-8xl">
              health_and_safety
            </span>
          </div>
        </div>

        <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl text-on-secondary-container tracking-tight mb-4">
          JEEVAN <span className="text-primary-container">AI</span>
        </h1>
        
        <p className="text-xl sm:text-2xl font-bold text-on-secondary-container/90 max-w-lg mb-4">
          Every Second Saves a Life
        </p>

        <p className="text-sm sm:text-base text-on-surface-variant max-w-md mb-10 leading-relaxed">
          Zero-delay AI triage, automatic ALS ambulance dispatch, live vital telemetry, and pre-allocated ER hospital trauma bays.
        </p>

        {/* Emergency Direct Trigger Button */}
        <div className="w-full max-w-md space-y-4">
          <button
            onClick={() => router.push("/emergency")}
            className="w-full bg-primary-container hover:bg-primary text-white font-extrabold text-xl py-5 rounded-2xl shadow-[0px_8px_30px_rgba(211,47,47,0.35)] transition-all active:scale-[0.98] flex items-center justify-center group h-[68px] border border-white/20"
          >
            <span className="material-symbols-outlined mr-3 text-3xl animate-bounce">sos</span>
            <span>TRIGGER EMERGENCY DISPATCH</span>
            <span className="material-symbols-outlined ml-3 group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>

          <Link
            href="/login"
            className="block text-center text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors py-2"
          >
            Operator or Provider? <span className="underline">Sign in with Role Credentials →</span>
          </Link>
        </div>
      </div>

      {/* Role Quick Cards Grid */}
      <div className="w-full bg-surface-container-low border-t border-outline-variant/40 py-8 px-6 z-10">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs font-bold uppercase text-on-surface-variant/70 tracking-widest mb-6">
            Ecosystem Portals & Live Simulations
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Citizen Portal Card */}
            <Link
              href="/emergency"
              className="bg-white p-5 rounded-xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-primary-container transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-primary-container/10 text-primary-container flex items-center justify-center mb-3 group-hover:bg-primary-container group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">person_alert</span>
                </div>
                <h3 className="font-bold text-on-surface mb-1">Citizen App</h3>
                <p className="text-xs text-on-surface-variant">
                  AI Triage, 1-Tap SOS dispatch, Live GPS & Vitals tracking.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-primary-container flex items-center gap-1">
                Launch Flow <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </Link>

            {/* Driver Portal Card */}
            <Link
              href="/driver"
              className="bg-white p-5 rounded-xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-secondary transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">ambulance</span>
                </div>
                <h3 className="font-bold text-on-surface mb-1">Driver Portal</h3>
                <p className="text-xs text-on-surface-variant">
                  ALS Ambulance tablet screen, accept dispatch, navigation, patient telemetry.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-secondary flex items-center gap-1">
                Open Tablet <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </Link>

            {/* Dispatcher Command Center */}
            <Link
              href="/dispatcher"
              className="bg-white p-5 rounded-xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-[#1A237E] transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#1A237E]/10 text-[#1A237E] flex items-center justify-center mb-3 group-hover:bg-[#1A237E] group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">dashboard</span>
                </div>
                <h3 className="font-bold text-on-surface mb-1">Central Command</h3>
                <p className="text-xs text-on-surface-variant">
                  Desktop 911 dispatcher grid, fleet management, AI route optimizer.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#1A237E] flex items-center gap-1">
                Open Command <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </Link>

            {/* Hospital ER Hub */}
            <Link
              href="/hospital"
              className="bg-white p-5 rounded-xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-tertiary transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center mb-3 group-hover:bg-tertiary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">local_hospital</span>
                </div>
                <h3 className="font-bold text-on-surface mb-1">Hospital ER Hub</h3>
                <p className="text-xs text-on-surface-variant">
                  Apollo Hospitals trauma bay pre-allocation, live telemetry stream.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-tertiary flex items-center gap-1">
                View ER Feed <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
