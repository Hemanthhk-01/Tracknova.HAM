import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { RailwaySectionDetail, StationNode } from "../../types";
import {
  TrainTrack,
  CheckCircle2,
  AlertTriangle,
  Info,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Radio,
  Zap,
  Gauge,
  Activity,
  Maximize2,
  Minimize2,
} from "lucide-react";

export const RailwaySchematic: React.FC = () => {
  const {
    stations,
    sections,
    selectedSection,
    setSelectedSection,
    trains,
    setActiveTab,
  } = useRailway();

  const [selectedStation, setSelectedStation] = useState<StationNode | null>(null);
  const [activeTrackFilter, setActiveTrackFilter] = useState<"ALL" | "AVAILABLE" | "RESTRICTED" | "BLOCKED">("ALL");

  const filteredSections = sections.filter((s) => {
    if (activeTrackFilter === "ALL") return true;
    return s.status === activeTrackFilter;
  });

  const getStatusColorClass = (status: string) => {
    switch (status) {
      case "AVAILABLE":
        return "text-emerald-700 bg-emerald-50 border-emerald-300";
      case "RESTRICTED":
        return "text-amber-700 bg-amber-50 border-amber-300";
      case "BLOCKED":
        return "text-rose-700 bg-rose-50 border-rose-300";
      default:
        return "text-slate-700 bg-slate-50 border-slate-300";
    }
  };

  const getStatusLineColor = (status: string) => {
    switch (status) {
      case "AVAILABLE":
        return "#10b981"; // Emerald
      case "RESTRICTED":
        return "#f59e0b"; // Amber
      case "BLOCKED":
        return "#f43f5e"; // Rose
      default:
        return "#94a3b8";
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Interactive Schematic
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Waltair Main Line Division (VSKP–RJY Corridor)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Railway Network Status & Live Schematic
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Click any section or station node to inspect real-time block schedules, asset health, and train movement density.
          </p>
        </div>

        {/* Legend Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">
            Track Status:
          </span>
          <div className="flex items-center gap-1.5 text-emerald-700">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-xs"></span>
            <span>🟢 Available</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-700">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-xs"></span>
            <span>🟠 Restricted / Maint.</span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-700">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-xs"></span>
            <span>🔴 Planned Block</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Schematic Visual Canvas */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Corridor Layout:
            </span>
            <span className="font-mono text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
              VSKP (km 0) → Duvvada (km 17) → Anakapalle (km 34) → Tuni (km 82) → RJY (km 148)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTrackFilter("ALL")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                activeTrackFilter === "ALL"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All Sections
            </button>
            <button
              onClick={() => setActiveTrackFilter("AVAILABLE")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                activeTrackFilter === "AVAILABLE"
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              Available
            </button>
            <button
              onClick={() => setActiveTrackFilter("RESTRICTED")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                activeTrackFilter === "RESTRICTED"
                  ? "bg-amber-600 text-white"
                  : "bg-amber-50 text-amber-700 hover:bg-amber-100"
              }`}
            >
              Restricted
            </button>
            <button
              onClick={() => setActiveTrackFilter("BLOCKED")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                activeTrackFilter === "BLOCKED"
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-700 hover:bg-rose-100"
              }`}
            >
              Blocked
            </button>
          </div>
        </div>

        {/* Scrollable Railway Schematic SVG Diagram */}
        <div className="overflow-x-auto pb-4 pt-2">
          <div className="min-w-[850px] p-4 bg-slate-50/70 border border-slate-200 rounded-2xl relative">
            <svg viewBox="0 0 900 240" className="w-full h-auto select-none">
              <defs>
                {/* Pattern for Track Ties / Sleepers */}
                <pattern id="sleepers" width="8" height="10" patternUnits="userSpaceOnUse">
                  <line x1="4" y1="0" x2="4" y2="10" stroke="#cbd5e1" strokeWidth="1.5" />
                </pattern>

                <linearGradient id="gradientGreen" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>

                <linearGradient id="gradientAmber" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>

                <linearGradient id="gradientRed" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#e11d48" />
                </linearGradient>
              </defs>

              {/* Station X Coordinates */}
              {/* VSKP: 80, Duvvada: 270, Anakapalle: 460, Tuni: 650, RJY: 830 */}

              {/* Station Siding & Loop Lines (Railway Engineering Style) */}
              <g stroke="#94a3b8" strokeWidth="2" strokeDasharray="3,3">
                {/* VSKP Yard Loops */}
                <path d="M 50,90 Q 70,70 110,70 L 110,70 Q 130,70 150,90" fill="none" />
                {/* Duvvada Siding */}
                <path d="M 240,90 Q 260,65 300,65 Q 320,65 340,90" fill="none" />
                {/* Anakapalle Loop */}
                <path d="M 430,90 Q 450,115 490,115 Q 510,115 530,90" fill="none" />
                {/* Tuni Siding */}
                <path d="M 620,90 Q 640,65 680,65 Q 700,65 720,90" fill="none" />
                {/* RJY Godavari Loops */}
                <path d="M 790,90 Q 810,115 850,115 Q 870,115 890,90" fill="none" />
              </g>

              {/* Section 1: VSKP → Duvvada (km 0 to 17) */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedSection(sections[0]);
                  setSelectedStation(null);
                }}
              >
                {/* Background sleeper track */}
                <rect x="80" y="86" width="190" height="8" fill="url(#sleepers)" />
                {/* Main Double Rail line */}
                <line
                  x1="80"
                  y1="88"
                  x2="270"
                  y2="88"
                  stroke={getStatusLineColor(sections[0].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />
                <line
                  x1="80"
                  y1="94"
                  x2="270"
                  y2="94"
                  stroke={getStatusLineColor(sections[0].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />

                {/* Section Tag Badge */}
                <g transform="translate(145, 45)">
                  <rect
                    width="60"
                    height="20"
                    rx="4"
                    fill="#ffffff"
                    stroke="#10b981"
                    strokeWidth="1.5"
                    className="shadow-xs"
                  />
                  <text x="30" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065f46">
                    🟢 96% Clear
                  </text>
                </g>

                {/* Moving Train Indicator on Section 1 */}
                <g transform="translate(175, 78)">
                  <rect width="24" height="12" rx="3" fill="#1e40af" stroke="#ffffff" strokeWidth="1" />
                  <text x="12" y="9" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">
                    20833
                  </text>
                </g>
              </g>

              {/* Section 2: Duvvada → Anakapalle (km 17 to 34) */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedSection(sections[1]);
                  setSelectedStation(null);
                }}
              >
                <rect x="270" y="86" width="190" height="8" fill="url(#sleepers)" />
                <line
                  x1="270"
                  y1="88"
                  x2="460"
                  y2="88"
                  stroke={getStatusLineColor(sections[1].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />
                <line
                  x1="270"
                  y1="94"
                  x2="460"
                  y2="94"
                  stroke={getStatusLineColor(sections[1].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />

                {/* Section Tag Badge */}
                <g transform="translate(330, 45)">
                  <rect
                    width="70"
                    height="20"
                    rx="4"
                    fill="#ffffff"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    className="shadow-xs"
                  />
                  <text x="35" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400e">
                    🟠 Maint (88%)
                  </text>
                </g>

                {/* Maintenance Icon */}
                <g transform="translate(360, 78)">
                  <circle cx="6" cy="6" r="8" fill="#f59e0b" />
                  <text x="6" y="9" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="bold">
                    🔧
                  </text>
                </g>
              </g>

              {/* Section 3: Anakapalle → Tuni (km 34 to 82) */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedSection(sections[2]);
                  setSelectedStation(null);
                }}
              >
                <rect x="460" y="86" width="190" height="8" fill="url(#sleepers)" />
                <line
                  x1="460"
                  y1="88"
                  x2="650"
                  y2="88"
                  stroke={getStatusLineColor(sections[2].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />
                <line
                  x1="460"
                  y1="94"
                  x2="650"
                  y2="94"
                  stroke={getStatusLineColor(sections[2].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />

                {/* Section Tag Badge */}
                <g transform="translate(525, 45)">
                  <rect
                    width="60"
                    height="20"
                    rx="4"
                    fill="#ffffff"
                    stroke="#10b981"
                    strokeWidth="1.5"
                    className="shadow-xs"
                  />
                  <text x="30" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065f46">
                    🟢 130 km/h
                  </text>
                </g>

                {/* Train Indicator on Section 3 */}
                <g transform="translate(540, 78)">
                  <rect width="24" height="12" rx="3" fill="#1e40af" stroke="#ffffff" strokeWidth="1" />
                  <text x="12" y="9" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">
                    12841
                  </text>
                </g>
              </g>

              {/* Section 4: Tuni → Rajahmundry (km 82 to 148) */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedSection(sections[3]);
                  setSelectedStation(null);
                }}
              >
                <rect x="650" y="86" width="180" height="8" fill="url(#sleepers)" />
                <line
                  x1="650"
                  y1="88"
                  x2="830"
                  y2="88"
                  stroke={getStatusLineColor(sections[3].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />
                <line
                  x1="650"
                  y1="94"
                  x2="830"
                  y2="94"
                  stroke={getStatusLineColor(sections[3].status)}
                  strokeWidth="5"
                  className="transition-all group-hover:stroke-width-6"
                />

                {/* Section Tag Badge */}
                <g transform="translate(710, 45)">
                  <rect
                    width="70"
                    height="20"
                    rx="4"
                    fill="#ffffff"
                    stroke="#f43f5e"
                    strokeWidth="1.5"
                    className="shadow-xs"
                  />
                  <text x="35" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#9f1239">
                    🔴 Blocked (79%)
                  </text>
                </g>

                {/* Block Icon */}
                <g transform="translate(735, 78)">
                  <circle cx="6" cy="6" r="8" fill="#e11d48" />
                  <text x="6" y="9" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="bold">
                    🚫
                  </text>
                </g>
              </g>

              {/* STATION NODES (Railway Semaphore / Modern Junction Nodes) */}

              {/* Station 1: VSKP */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedStation(stations[0]);
                  setSelectedSection(sections[0]);
                }}
              >
                <circle cx="80" cy="91" r="18" fill="#1e3a8a" stroke="#ffffff" strokeWidth="3" />
                <circle cx="80" cy="91" r="8" fill="#ffffff" />
                <text x="80" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">
                  VSKP
                </text>
                <text x="80" y="145" textAnchor="middle" fontSize="10" fontWeight="500" fill="#64748b">
                  Visakhapatnam
                </text>
                <text x="80" y="160" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#059669">
                  🟢 Available
                </text>
                <text x="80" y="174" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="monospace">
                  km 0.0 • PF 8
                </text>
              </g>

              {/* Station 2: Duvvada */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedStation(stations[1]);
                  setSelectedSection(sections[0]);
                }}
              >
                <circle cx="270" cy="91" r="16" fill="#1e3a8a" stroke="#ffffff" strokeWidth="3" />
                <circle cx="270" cy="91" r="7" fill="#ffffff" />
                <text x="270" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">
                  DVD
                </text>
                <text x="270" y="145" textAnchor="middle" fontSize="10" fontWeight="500" fill="#64748b">
                  Duvvada
                </text>
                <text x="270" y="160" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#059669">
                  🟢 Available
                </text>
                <text x="270" y="174" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="monospace">
                  km 17.4 • PF 4
                </text>
              </g>

              {/* Station 3: Anakapalle */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedStation(stations[2]);
                  setSelectedSection(sections[1]);
                }}
              >
                <circle cx="460" cy="91" r="16" fill="#d97706" stroke="#ffffff" strokeWidth="3" />
                <circle cx="460" cy="91" r="7" fill="#ffffff" />
                <text x="460" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">
                  AKP
                </text>
                <text x="460" y="145" textAnchor="middle" fontSize="10" fontWeight="500" fill="#64748b">
                  Anakapalle
                </text>
                <text x="460" y="160" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#d97706">
                  🟠 Restricted
                </text>
                <text x="460" y="174" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="monospace">
                  km 33.6 • PF 3
                </text>
              </g>

              {/* Station 4: Tuni */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedStation(stations[3]);
                  setSelectedSection(sections[2]);
                }}
              >
                <circle cx="650" cy="91" r="16" fill="#1e3a8a" stroke="#ffffff" strokeWidth="3" />
                <circle cx="650" cy="91" r="7" fill="#ffffff" />
                <text x="650" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">
                  TUNI
                </text>
                <text x="650" y="145" textAnchor="middle" fontSize="10" fontWeight="500" fill="#64748b">
                  Tuni
                </text>
                <text x="650" y="160" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#059669">
                  🟢 Available
                </text>
                <text x="650" y="174" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="monospace">
                  km 82.1 • PF 3
                </text>
              </g>

              {/* Station 5: Rajahmundry */}
              <g
                className="cursor-pointer group"
                onClick={() => {
                  setSelectedStation(stations[4]);
                  setSelectedSection(sections[3]);
                }}
              >
                <circle cx="830" cy="91" r="18" fill="#e11d48" stroke="#ffffff" strokeWidth="3" />
                <circle cx="830" cy="91" r="8" fill="#ffffff" />
                <text x="830" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">
                  RJY
                </text>
                <text x="830" y="145" textAnchor="middle" fontSize="10" fontWeight="500" fill="#64748b">
                  Rajahmundry
                </text>
                <text x="830" y="160" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#e11d48">
                  🔴 Planned Block
                </text>
                <text x="830" y="174" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="monospace">
                  km 147.9 • PF 4
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Guidance tip */}
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <Info className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <span>
            Click on any railway track segment (e.g. <strong>Duvvada → Anakapalle</strong>) or station node to open the live engineering telemetry panel below.
          </span>
        </div>
      </div>

      {/* Detail Inspector Panel (Item 9 Requirements) */}
      {selectedSection && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md transition-all animate-in fade-in duration-150">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 mb-4 border-b border-slate-100 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Section Details:
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getStatusColorClass(
                    selectedSection.status
                  )}`}
                >
                  {selectedSection.status === "AVAILABLE" && "🟢 AVAILABLE"}
                  {selectedSection.status === "RESTRICTED" && "🟠 RESTRICTED"}
                  {selectedSection.status === "BLOCKED" && "🔴 PLANNED BLOCK"}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                {selectedSection.name} ({selectedSection.fromStationName} to{" "}
                {selectedSection.toStationName})
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab("planner")}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Optimize Block for This Section</span>
              </button>
              <button
                onClick={() => setActiveTab("timetable")}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl border border-slate-300 transition-colors"
              >
                View Section Timetable
              </button>
            </div>
          </div>

          {/* Operational Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-5 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium block">Asset Availability</span>
              <strong className="text-base font-extrabold text-slate-900">
                {selectedSection.assetAvailability}%
              </strong>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium block">Block Window</span>
              <strong className="text-base font-extrabold text-blue-700">
                {selectedSection.blockWindow || "None"}
              </strong>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium block">Block Duration</span>
              <strong className="text-base font-extrabold text-slate-900">
                {selectedSection.blockDuration || "0h"}
              </strong>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium block">Affected Trains</span>
              <strong className="text-base font-extrabold text-amber-700">
                {selectedSection.affectedTrainMovements} simulated movements
              </strong>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium block">Risk Level</span>
              <strong
                className={`text-base font-extrabold ${
                  selectedSection.riskLevel === "High"
                    ? "text-rose-600"
                    : selectedSection.riskLevel === "Medium"
                    ? "text-amber-600"
                    : "text-emerald-600"
                }`}
              >
                {selectedSection.riskLevel}
              </strong>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium block">Max Line Speed</span>
              <strong className="text-base font-extrabold text-slate-900">
                {selectedSection.maxSpeedKmh} km/h
              </strong>
            </div>
          </div>

          {/* Technical and Recommendation rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl">
              <h4 className="font-bold text-blue-900 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-700" />
                <span>TRACKNOVA Recommended Action</span>
              </h4>
              <p className="text-blue-950 font-medium leading-relaxed">
                {selectedSection.recommendedAction}
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-slate-700">
              <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-600" />
                <span>Engineering & Electrical Telemetry</span>
              </h4>
              <div>
                Maintenance: <strong>{selectedSection.maintenanceActivity}</strong>
              </div>
              <div>
                OHE 25kV Tension: <strong>{selectedSection.oheTension}</strong>
              </div>
              <div>
                Signaling: <strong>{selectedSection.signalingType}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
