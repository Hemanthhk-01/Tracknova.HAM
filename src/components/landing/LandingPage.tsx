import React from "react";
import { useRailway } from "../../context/RailwayContext";
import { RailwayLogo } from "../common/RailwayLogo";
import {
  CalendarCheck,
  AlertTriangle,
  Layers,
  BarChart3,
  ArrowRight,
  Sparkles,
  GitBranch,
  ShieldCheck,
  Zap,
  CheckCircle2,
  TrainTrack,
  Clock,
  TrendingUp,
} from "lucide-react";

export const LandingPage: React.FC = () => {
  const { setActiveTab, setShowAuthModal, setAuthModalMode } = useRailway();

  const featureCards = [
    {
      icon: CalendarCheck,
      title: "Smart Block Planning",
      description:
        "Find suitable maintenance windows with AI-driven timetable shadow detection and headway optimization.",
      badge: "Automated Heuristic",
      color: "text-blue-600 bg-blue-50 border-blue-200",
      tab: "planner",
    },
    {
      icon: AlertTriangle,
      title: "Conflict Detection",
      description:
        "Identify conflicts between maintenance blocks and scheduled passenger or freight train movements before locking corridors.",
      badge: "Real-time Resolution",
      color: "text-amber-600 bg-amber-50 border-amber-200",
      tab: "conflicts",
    },
    {
      icon: Layers,
      title: "Asset Optimization",
      description:
        "Monitor and improve railway asset availability across locomotives, track sections, OHE traction, and signaling.",
      badge: "Availability +4.8%",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      tab: "assets",
    },
    {
      icon: BarChart3,
      title: "Operational Analytics",
      description:
        "Understand railway performance through visual analytics: delay trends, utilization scores, and safety compliance.",
      badge: "Visual KPIs",
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
      tab: "analytics",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200 pt-12 pb-16 lg:py-24">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-blue-600 animate-spin" style={{ animationDuration: "6s" }} />
              <span>AI-Assisted Railway Decision Support Prototype</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              TRACK<span className="text-blue-600">NOVA</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-700">
              AI-Powered Automatic Block Planning for Smarter Railway Operations
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              “Optimize maintenance blocks, reduce operational conflicts, and maximize railway asset
              availability through intelligent planning and data-driven recommendations.”
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setActiveTab("dashboard")}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>OPEN DASHBOARD</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab("planner")}
                className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm rounded-xl border border-slate-300 hover:border-slate-400 shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>EXPLORE BLOCK PLANNER</span>
              </button>
            </div>

            {/* Secondary note */}
            <div className="pt-2 flex items-center justify-center gap-6 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Simulated IR Corridor
                (VSKP–RJY)
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600" /> Zero Live Track Interlock
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Instant Demo Access
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Corridor Quick Metrics Strip */}
      <section className="bg-slate-100/80 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-xs text-slate-500 font-medium">Corridor Availability</div>
              <div className="text-2xl font-black text-emerald-700 mt-1">94.2%</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                +4.8% improvement
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-xs text-slate-500 font-medium">Active Express Trains</div>
              <div className="text-2xl font-black text-slate-900 mt-1">126</div>
              <div className="text-[11px] text-blue-600 font-semibold mt-0.5">
                On-time rate 96.2%
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-xs text-slate-500 font-medium">Active Maintenance Blocks</div>
              <div className="text-2xl font-black text-amber-700 mt-1">18</div>
              <div className="text-[11px] text-amber-600 font-semibold mt-0.5">
                Shadow slot optimized
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-xs text-slate-500 font-medium">Average Induced Delay</div>
              <div className="text-2xl font-black text-blue-700 mt-1">8 min</div>
              <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                Down from 34 min baseline
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Complete Railway Operational Intelligence
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Designed specifically for Divisional Operating Managers, Chief Controllers, and
              Permanent Way (P-Way) maintenance engineers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featureCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveTab(card.tab)}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${card.color}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {card.badge}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                    <span>Explore module →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Schematic Preview Callout */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <span className="px-3 py-1 rounded-full bg-blue-500/30 text-blue-200 text-xs font-semibold border border-blue-400/30">
                Interactive Schematic
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                VSKP → Duvvada → Anakapalle → Tuni → RJY
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Clickable railway line diagram displaying real-time simulated train densities,
                track availability percentages, and live scheduled maintenance blocks.
              </p>
              <button
                onClick={() => setActiveTab("schematic")}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Launch Live Schematic</span>
                <GitBranch className="w-4 h-4" />
              </button>
            </div>

            {/* Visual preview box */}
            <div className="w-full lg:w-96 bg-slate-800/80 rounded-2xl p-4 border border-slate-700 font-mono text-xs space-y-2 text-slate-300">
              <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-700">
                <span>SIMULATED CORRIDOR</span>
                <span className="text-emerald-400 font-bold">● ACTIVE</span>
              </div>
              <div className="flex items-center justify-between">
                <span>VSKP → Duvvada</span>
                <span className="text-emerald-400 font-bold">🟢 AVAILABLE (96%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Duvvada → Anakapalle</span>
                <span className="text-amber-400 font-bold">🟠 RESTRICTED (88%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Anakapalle → Tuni</span>
                <span className="text-emerald-400 font-bold">🟢 AVAILABLE (94%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tuni → Rajahmundry</span>
                <span className="text-rose-400 font-bold">🔴 PLANNED BLOCK (79%)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
