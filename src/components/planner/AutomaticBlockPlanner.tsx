import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { MaintenanceActivity, MaintenancePriority, BlockWindowOption } from "../../types";
import {
  Sparkles,
  CalendarCheck,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Layers,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  FileSpreadsheet,
  Sliders,
  Scale,
  X,
  Zap,
} from "lucide-react";

export const AutomaticBlockPlanner: React.FC = () => {
  const {
    sections,
    currentBlockPlan,
    generateBlockPlan,
    approveBlockPlan,
    rejectBlockPlan,
    isGeneratingPlan,
    showToast,
    setActiveTab,
  } = useRailway();

  // Form states
  const [selectedSectionId, setSelectedSectionId] = useState<string>("sec-2");
  const [maintenanceActivity, setMaintenanceActivity] =
    useState<MaintenanceActivity>("Track Renewal (TSR/CTR)");
  const [durationHours, setDurationHours] = useState<number>(2.0);
  const [priority, setPriority] = useState<MaintenancePriority>("Routine");
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [preferredStartTime, setPreferredStartTime] = useState<string>("01:30");

  // State for Alternative Comparison Modal
  const [comparingOptions, setComparingOptions] = useState<boolean>(false);
  const [selectedAlternative, setSelectedAlternative] = useState<BlockWindowOption | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateBlockPlan(
      selectedSectionId,
      maintenanceActivity,
      durationHours,
      priority,
      selectedDate,
      preferredStartTime
    );
  };

  const handleSelectAlternative = (option: BlockWindowOption) => {
    setSelectedAlternative(option);
    showToast(
      "success",
      "Alternative Selected",
      `Active block window changed to ${option.window} (Score: ${option.score}/100)`
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              AI Planning Engine
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Timetable Shadow Window Optimization
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Automatic Railway Block Planner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Evaluate engineering maintenance windows against scheduled express trains to maximize asset availability and minimize detention delays.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setComparingOptions(true)}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Scale className="w-4 h-4 text-blue-600" />
            <span>Compare Window Options</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Block Parameters</span>
            </h2>
            <span className="text-[11px] font-semibold text-slate-500">Simulated Input</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Section selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Railway Section / Corridor Segment
              </label>
              <select
                value={selectedSectionId}
                onChange={(e) => setSelectedSectionId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              >
                {sections.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.name} ({sec.fromStationCode}–{sec.toStationCode} • {sec.distanceKm} km)
                  </option>
                ))}
              </select>
            </div>

            {/* Maintenance Activity */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Maintenance Activity
              </label>
              <select
                value={maintenanceActivity}
                onChange={(e) => setMaintenanceActivity(e.target.value as MaintenanceActivity)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              >
                <option value="Track Renewal (TSR/CTR)">Track Renewal (TSR / CTR)</option>
                <option value="Overhead Equipment (OHE) Inspection">
                  Overhead Equipment (OHE) Inspection
                </option>
                <option value="Bridge Maintenance">Bridge Maintenance & Girder Inspection</option>
                <option value="Signaling Upgrade">Signaling Upgrade (Kavach / EI)</option>
                <option value="Ballast Tamping & Deep Screening">
                  Ballast Tamping & Deep Screening
                </option>
                <option value="Rail Grinding">Rail Grinding (RGM Machine)</option>
              </select>
            </div>

            {/* Duration Slider */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">Requested Block Duration</label>
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {durationHours.toFixed(1)} Hours ({Math.round(durationHours * 60)} min)
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="6.0"
                step="0.5"
                value={durationHours}
                onChange={(e) => setDurationHours(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>0.5h (Quick slot)</span>
                <span>2.0h (Standard)</span>
                <span>4.0h (Major)</span>
                <span>6.0h (Mega block)</span>
              </div>
            </div>

            {/* Priority & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as MaintenancePriority)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                >
                  <option value="Routine">Routine Maintenance</option>
                  <option value="Urgent">Urgent / Safety Critical</option>
                  <option value="Emergency">Emergency Rail Fracture</option>
                  <option value="Seasonal">Seasonal Monsoon Precaution</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Target Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Preferred Window Starting Hour
              </label>
              <input
                type="time"
                value={preferredStartTime}
                onChange={(e) => setPreferredStartTime(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isGeneratingPlan}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isGeneratingPlan ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>ANALYZING TIMETABLE SHADOWS...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>GENERATE OPTIMAL BLOCK PLAN</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: AI Recommendation & Decision Explanation (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {currentBlockPlan && (
            <>
              {/* Primary AI Recommendation Card */}
              <div className="bg-white rounded-2xl border-2 border-blue-500 p-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                  AI RECOMMENDATION
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Optimal Maintenance Window
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Evaluated for <strong>{currentBlockPlan.recommendedSection}</strong>
                    </p>
                  </div>
                </div>

                {/* Score and Core Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-blue-50/70 border border-blue-100 rounded-xl mb-4 text-xs">
                  <div>
                    <span className="text-slate-500 block font-medium">Window</span>
                    <strong className="text-base font-extrabold text-blue-800">
                      {currentBlockPlan.recommendedTime}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-medium">Optimization Score</span>
                    <strong className="text-base font-extrabold text-slate-900">
                      {currentBlockPlan.optimizationScore}/100
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-medium">Expected Delay</span>
                    <strong className="text-base font-extrabold text-emerald-700">
                      {currentBlockPlan.expectedDelay}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-medium">Asset Avail. Gain</span>
                    <strong className="text-base font-extrabold text-emerald-700">
                      {currentBlockPlan.assetImprovement}
                    </strong>
                  </div>
                </div>

                {/* Transparent AI Decision Explanation */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-5">
                  <h4 className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>Decision Explanation (Heuristic Reasoning)</span>
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {currentBlockPlan.decisionExplanation}
                  </p>
                </div>

                {/* Action Buttons: APPROVE DEMO BLOCK / REJECT DEMO BLOCK */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={approveBlockPlan}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>APPROVE DEMO BLOCK</span>
                    </button>
                    <button
                      onClick={rejectBlockPlan}
                      className="px-4 py-2.5 bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 font-bold text-xs rounded-xl border border-slate-300 hover:border-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>REJECT DEMO BLOCK</span>
                    </button>
                  </div>

                  <button
                    onClick={() => setActiveTab("conflicts")}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    Inspect Conflict Resolution →
                  </button>
                </div>
              </div>

              {/* 3 Alternative Windows Comparison Table/Cards */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Alternative Block Windows Comparison
                    </h3>
                    <p className="text-xs text-slate-500">
                      Compare operational trade-offs across 3 potential shadow windows
                    </p>
                  </div>
                  <button
                    onClick={() => setComparingOptions(true)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    Side-by-side Matrix →
                  </button>
                </div>

                <div className="space-y-3">
                  {currentBlockPlan.alternativeOptions.map((opt) => (
                    <div
                      key={opt.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        opt.tag === "BEST FIT"
                          ? "bg-blue-50/70 border-blue-300 shadow-xs"
                          : "bg-slate-50 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {opt.name}: {opt.window}
                          </span>
                          {opt.tag && (
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                              {opt.tag}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 font-medium">
                          <span>
                            Delay: <strong>{opt.expectedDelay}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Score: <strong>{opt.score}/100</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Impact: <strong>{opt.impact}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Asset Gain: <strong>{opt.assetImprovement}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSelectAlternative(opt)}
                          className="px-3 py-1.5 bg-white hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-lg border border-blue-200 transition-colors shadow-xs"
                        >
                          SELECT
                        </button>
                        <button
                          onClick={() => {
                            setSelectedAlternative(opt);
                            setComparingOptions(true);
                          }}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg border border-slate-300 transition-colors"
                        >
                          COMPARE
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Comparison Modal */}
      {comparingOptions && currentBlockPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 text-slate-900 relative my-8 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setComparingOptions(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Block Window Trade-Off Matrix
                </h3>
                <p className="text-xs text-slate-500">
                  Comparative analysis of scheduled slot efficiency for {currentBlockPlan.recommendedSection}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse border border-slate-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-3 border border-slate-200">Evaluation Metric</th>
                    {currentBlockPlan.alternativeOptions.map((opt) => (
                      <th
                        key={opt.id}
                        className={`p-3 border border-slate-200 ${
                          opt.tag === "BEST FIT" ? "bg-blue-100 text-blue-900" : ""
                        }`}
                      >
                        {opt.name} ({opt.window})
                        {opt.tag && (
                          <span className="block text-[9px] text-blue-700 font-normal">
                            ★ RECOMMENDED
                          </span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold text-slate-800 bg-slate-50 border border-slate-200">
                      Overall Efficiency Score
                    </td>
                    {currentBlockPlan.alternativeOptions.map((opt) => (
                      <td
                        key={opt.id}
                        className="p-3 font-extrabold text-sm border border-slate-200"
                      >
                        <span
                          className={
                            opt.score >= 90
                              ? "text-emerald-700"
                              : opt.score >= 70
                              ? "text-amber-700"
                              : "text-rose-700"
                          }
                        >
                          {opt.score}/100
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-800 bg-slate-50 border border-slate-200">
                      Induced Network Delay
                    </td>
                    {currentBlockPlan.alternativeOptions.map((opt) => (
                      <td key={opt.id} className="p-3 font-bold border border-slate-200">
                        {opt.expectedDelay}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-800 bg-slate-50 border border-slate-200">
                      Operational Traffic Impact
                    </td>
                    {currentBlockPlan.alternativeOptions.map((opt) => (
                      <td key={opt.id} className="p-3 border border-slate-200 font-medium">
                        {opt.impact}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-800 bg-slate-50 border border-slate-200">
                      Corridor Asset Improvement
                    </td>
                    {currentBlockPlan.alternativeOptions.map((opt) => (
                      <td
                        key={opt.id}
                        className="p-3 font-bold text-emerald-700 border border-slate-200"
                      >
                        {opt.assetImprovement}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-800 bg-slate-50 border border-slate-200">
                      Scheduled Train Overlaps
                    </td>
                    {currentBlockPlan.alternativeOptions.map((opt) => (
                      <td key={opt.id} className="p-3 border border-slate-200">
                        {opt.conflictsCount} Train(s)
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setComparingOptions(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl"
              >
                Close Comparison
              </button>
              <button
                onClick={() => {
                  approveBlockPlan();
                  setComparingOptions(false);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Approve Optimal Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
