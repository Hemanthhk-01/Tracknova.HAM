import React from "react";
import { RailwayLogo } from "../common/RailwayLogo";
import { ShieldCheck, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { useRailway } from "../../context/RailwayContext";

export const Footer: React.FC = () => {
  const { setActiveTab, setShowQrModal } = useRailway();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Brand & Tagline */}
          <div className="md:col-span-2 space-y-3">
            <RailwayLogo size="md" light={true} />
            <p className="text-slate-300 font-medium text-sm">
              AI-Powered Automatic Block Planning to Maximize Asset Availability for Train Operations
              on Indian Railways
            </p>
            <p className="text-slate-400 text-xs italic">
              “Smarter Blocks. Higher Availability. Better Rail Operations.”
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 text-emerald-400 text-[11px] font-mono border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                VSKP–RJY Corridor Simulation Environment
              </span>
            </div>
          </div>

          {/* Column 2: System Modules */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActiveTab("schematic")}
                  className="hover:text-white transition-colors"
                >
                  Live Railway Schematic
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("planner")}
                  className="hover:text-white transition-colors"
                >
                  Automatic Block Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("conflicts")}
                  className="hover:text-white transition-colors"
                >
                  Conflict Detection Engine
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("timetable")}
                  className="hover:text-white transition-colors"
                >
                  Train Timetable & Schedules
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("assets")}
                  className="hover:text-white transition-colors"
                >
                  Asset Availability Roster
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Analytics & Actions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
              Demonstration Tools
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActiveTab("analytics")}
                  className="hover:text-white transition-colors"
                >
                  Comparative Analytics
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("reports")}
                  className="hover:text-white transition-colors"
                >
                  Export Operational Reports
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowQrModal(true)}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  Mobile Share & QR Code <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("profile")}
                  className="hover:text-white transition-colors"
                >
                  User Profile & Roles
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Safety Disclaimer (Mandatory Requirement) */}
        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-2 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-400 leading-relaxed">
              <strong className="text-slate-300">Safety & Operational Disclaimer:</strong>{" "}
              TRACKNOVA is a decision-support and planning prototype. Final operational and
              maintenance decisions remain subject to authorized railway personnel and applicable
              railway safety procedures.
            </p>
          </div>

          <div className="text-[11px] text-slate-400 whitespace-nowrap font-mono">
            TRACKNOVA v2.0 • Waltair Division Academic Prototype
          </div>
        </div>
      </div>
    </footer>
  );
};
