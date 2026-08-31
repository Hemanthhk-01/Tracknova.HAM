import React from "react";
import { useRailway } from "../../context/RailwayContext";
import {
  TrainTrack,
  CheckCircle2,
  Layers,
  Wrench,
  AlertTriangle,
  Clock,
  Sparkles,
  ArrowRight,
  GitBranch,
  FileSpreadsheet,
  TrendingUp,
  Activity,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const DashboardOverview: React.FC = () => {
  const {
    currentUser,
    setActiveTab,
    sections,
    setSelectedSection,
    currentBlockPlan,
    conflicts,
    maintenanceRecords,
    createReport,
  } = useRailway();

  const activeConflicts = conflicts.filter((c) => c.status === "Active");

  const kpis = [
    {
      label: "Active Trains",
      value: "126",
      subtext: "Corridor Line Traffic",
      icon: TrainTrack,
      color: "text-blue-700 bg-blue-50 border-blue-200",
      accent: "text-blue-600",
    },
    {
      label: "Track Availability",
      value: "92%",
      subtext: "Line Clear Sections",
      icon: CheckCircle2,
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
      accent: "text-emerald-600",
    },
    {
      label: "Asset Availability",
      value: "94.2%",
      subtext: "+4.8% TRACKNOVA Gain",
      icon: Layers,
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
      accent: "text-emerald-600",
    },
    {
      label: "Active Maintenance Blocks",
      value: "18",
      subtext: "Shadow Slots Approved",
      icon: Wrench,
      color: "text-amber-700 bg-amber-50 border-amber-200",
      accent: "text-amber-600",
    },
    {
      label: "Conflicts Detected",
      value: "04",
      subtext: `${activeConflicts.length} require intervention`,
      icon: AlertTriangle,
      color: "text-rose-700 bg-rose-50 border-rose-200",
      accent: "text-rose-600",
    },
    {
      label: "Estimated Train Delay",
      value: "8 min",
      subtext: "Average Induced Detention",
      icon: Clock,
      color: "text-blue-700 bg-blue-50 border-blue-200",
      accent: "text-blue-600",
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner / Welcome */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Operations Center
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Waltair Division (VSKP–RJY)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Welcome, {currentUser?.name || "Divisional Planner"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Role: <strong className="text-slate-700">{currentUser?.role || "Planner"}</strong> •{" "}
            {currentUser?.department || "Operating & P-Way Planning Branch"}
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveTab("planner")}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Plan Maintenance Block</span>
          </button>
          <button
            onClick={() => setActiveTab("schematic")}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <GitBranch className="w-4 h-4 text-blue-600" />
            <span>Live Schematic</span>
          </button>
          <button
            onClick={() => {
              createReport("Daily Block Report");
              setActiveTab("reports");
            }}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-slate-600" />
            <span>Daily Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <span>Key Performance Indicators</span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
              SIMULATED DATA
            </span>
          </h2>
          <span className="text-xs text-slate-500">Auto-refreshes with corridor timetable</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg border ${kpi.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    SIMULATED
                  </span>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 leading-none">
                    {kpi.value}
                  </div>
                  <div className="text-xs font-bold text-slate-700 mt-1 truncate">{kpi.label}</div>
                  <div className="text-[10px] text-slate-500 font-medium truncate mt-0.5">
                    {kpi.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Block Efficiency & Corridor Schematic Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Block Efficiency Score Widget (Circular) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Block Planning Efficiency</h3>
                <p className="text-xs text-slate-500">Holistic corridor optimization index</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                Optimal
              </span>
            </div>

            {/* Circular score visualization */}
            <div className="flex flex-col items-center justify-center my-4">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  {/* Background Track */}
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    className="stroke-slate-100"
                    strokeWidth="12"
                    fill="transparent"
                  />
                  {/* Score Progress */}
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    className="stroke-blue-600 transition-all duration-1000 ease-out"
                    strokeWidth="12"
                    strokeDasharray={2 * Math.PI * 48}
                    strokeDashoffset={2 * Math.PI * 48 * (1 - 0.92)}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black text-slate-900 tracking-tight leading-none">
                    92<span className="text-sm font-bold text-slate-400">/100</span>
                  </span>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mt-0.5">
                    Efficiency
                  </span>
                </div>
              </div>
            </div>

            {/* Breakdown Bars */}
            <div className="space-y-2.5 pt-2">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Train Impact Mitigation</span>
                  <span className="text-slate-900 font-bold">94%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: "94%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Asset Availability Improvement</span>
                  <span className="text-slate-900 font-bold">91%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: "91%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Resource & Machinery Utilization</span>
                  <span className="text-slate-900 font-bold">90%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: "90%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Safety & Constraint Compliance</span>
                  <span className="text-slate-900 font-bold">95%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-600 rounded-full" style={{ width: "95%" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-center">
            <button
              onClick={() => setActiveTab("analytics")}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              View Full Analytics Breakdown →
            </button>
          </div>
        </div>

        {/* Corridor Section Status & AI Block Preview */}
        <div className="lg:col-span-2 space-y-6">
          {/* Corridor Live Status List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Railway Corridor Section Status
                </h3>
                <p className="text-xs text-slate-500">VSKP → Duvvada → Anakapalle → Tuni → RJY</p>
              </div>
              <button
                onClick={() => setActiveTab("schematic")}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                Open Schematic <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {sections.map((sec) => {
                const statusBadge = {
                  AVAILABLE: "bg-emerald-50 text-emerald-700 border-emerald-200",
                  RESTRICTED: "bg-amber-50 text-amber-700 border-amber-200",
                  BLOCKED: "bg-rose-50 text-rose-700 border-rose-200",
                }[sec.status];

                const statusDot = {
                  AVAILABLE: "bg-emerald-500",
                  RESTRICTED: "bg-amber-500",
                  BLOCKED: "bg-rose-500",
                }[sec.status];

                return (
                  <div
                    key={sec.id}
                    onClick={() => {
                      setSelectedSection(sec);
                      setActiveTab("schematic");
                    }}
                    className="p-3.5 bg-slate-50 hover:bg-blue-50/70 rounded-xl border border-slate-200 hover:border-blue-300 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-3">
                      <span className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${statusDot}`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                            {sec.name}
                          </h4>
                          <span className="text-[11px] font-mono text-slate-500">
                            ({sec.distanceKm} km)
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Activity: <strong>{sec.maintenanceActivity || "None"}</strong>
                          {sec.blockWindow !== "N/A" && ` • Window: ${sec.blockWindow}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <div className="text-right">
                        <span className="text-slate-500">Asset Avail: </span>
                        <strong className="text-slate-800">{sec.assetAvailability}%</strong>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${statusBadge}`}
                      >
                        {sec.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active AI Recommendation Preview Card */}
          {currentBlockPlan && (
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-200 p-5 sm:p-6 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-600 text-white rounded-lg">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      TRACKNOVA AI Recommendation
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Latest optimal block proposal ready for execution
                    </p>
                  </div>
                </div>
                <span className="text-xs font-black px-2.5 py-1 rounded-full bg-blue-600 text-white">
                  Score: {currentBlockPlan.optimizationScore}/100
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3.5 rounded-xl border border-blue-100 my-3 text-xs">
                <div>
                  <span className="text-slate-500 block">Section</span>
                  <strong className="text-slate-900 font-bold">
                    {currentBlockPlan.recommendedSection}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Recommended Time</span>
                  <strong className="text-blue-700 font-bold">
                    {currentBlockPlan.recommendedTime}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Duration</span>
                  <strong className="text-slate-900 font-bold">
                    {currentBlockPlan.durationFormatted}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Asset Improvement</span>
                  <strong className="text-emerald-700 font-bold">
                    {currentBlockPlan.assetImprovement}
                  </strong>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="text-xs text-slate-600 font-medium">
                  Expected Delay: <strong>{currentBlockPlan.expectedDelay}</strong> • Train Impact:{" "}
                  <strong>{currentBlockPlan.trainImpact}</strong>
                </div>
                <button
                  onClick={() => setActiveTab("planner")}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  Inspect Full Recommendation & Alternatives →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
