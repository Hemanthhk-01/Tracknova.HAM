import React from "react";
import { useRailway } from "../../context/RailwayContext";
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  Layers,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Scale,
} from "lucide-react";

export const AnalyticsPage: React.FC = () => {
  const { setActiveTab } = useRailway();

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const availabilityData = [87.0, 88.2, 89.5, 90.8, 91.5, 92.8, 93.6, 94.2];
  const delayData = [34, 31, 26, 22, 18, 14, 11, 8];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Corridor Performance Metrics
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Waltair Division (VSKP–RJY)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Operational Analytics & Asset Availability
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Empirical data visualizations contrasting conventional manual block planning against AI-optimized timetable shadow slots.
          </p>
        </div>

        <button
          onClick={() => setActiveTab("reports")}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
        >
          <span>Export Analytics Report</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Before vs. With TRACKNOVA Comparison Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-blue-600" />
              <span>Comparative Performance: Before vs. With TRACKNOVA</span>
            </h2>
            <p className="text-xs text-slate-500">
              Measured over 148 km VSKP–RJY high-density trunk corridor
            </p>
          </div>
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
            ★ SIGNIFICANT EFFICIENCY GAIN
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          {/* Metric 1 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              Asset Availability
            </span>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-400 line-through">87.0%</span>
                <div className="text-2xl font-black text-emerald-700 mt-0.5">94.2%</div>
              </div>
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <ArrowUpRight className="w-4 h-4" /> +7.2%
              </span>
            </div>
            <p className="text-[11px] text-slate-500">More track uptime for passenger & freight</p>
          </div>

          {/* Metric 2 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              Induced Train Delay
            </span>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-400 line-through">34 min</span>
                <div className="text-2xl font-black text-blue-700 mt-0.5">8 min</div>
              </div>
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <ArrowDownRight className="w-4 h-4" /> -76.4%
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Sharp drop in train detention times</p>
          </div>

          {/* Metric 3 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              Conflict Resolution Speed
            </span>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-400 line-through">45 min</span>
                <div className="text-2xl font-black text-indigo-700 mt-0.5">1.2 sec</div>
              </div>
              <span className="text-xs font-bold text-indigo-600 flex items-center">
                <Sparkles className="w-3.5 h-3.5" /> Instant AI
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Automated timetable shadow analysis</p>
          </div>

          {/* Metric 4 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              Block Slot Utilization
            </span>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-400 line-through">71.0%</span>
                <div className="text-2xl font-black text-teal-700 mt-0.5">92.0%</div>
              </div>
              <span className="text-xs font-bold text-teal-600 flex items-center">
                <ArrowUpRight className="w-4 h-4" /> +21.0%
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Optimal machinery & crew utilization</p>
          </div>
        </div>
      </div>

      {/* 6 Visual Analytics Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Chart 1: Asset Availability Trend */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">1. Asset Availability Trend</h3>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                94.2%
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Monthly availability growth over 8 months</p>

            {/* Bar visualization */}
            <div className="h-40 flex items-end justify-between gap-2 pt-4 border-b border-slate-100">
              {availabilityData.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                  <span className="text-[10px] font-bold text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    {val}%
                  </span>
                  <div
                    className="w-full bg-emerald-500 hover:bg-emerald-600 rounded-t-md transition-all"
                    style={{ height: `${(val - 75) * 4.5}%` }}
                  />
                  <span className="text-[10px] font-semibold text-slate-500 mt-1">
                    {months[idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-3 text-[11px] text-slate-500 flex justify-between font-medium">
            <span>Baseline: 87.0%</span>
            <span className="text-emerald-700 font-bold">Current: 94.2%</span>
          </div>
        </div>

        {/* Chart 2: Train Delay Trend */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">2. Train Delay Reduction</h3>
              <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                8 min
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Average induced delay per maintenance block</p>

            {/* Delay Bars */}
            <div className="h-40 flex items-end justify-between gap-2 pt-4 border-b border-slate-100">
              {delayData.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                  <span className="text-[10px] font-bold text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    {val}m
                  </span>
                  <div
                    className="w-full bg-blue-600 hover:bg-blue-700 rounded-t-md transition-all"
                    style={{ height: `${(val / 35) * 100}%` }}
                  />
                  <span className="text-[10px] font-semibold text-slate-500 mt-1">
                    {months[idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-3 text-[11px] text-slate-500 flex justify-between font-medium">
            <span>Jan: 34 min</span>
            <span className="text-blue-700 font-bold">Aug: 8 min</span>
          </div>
        </div>

        {/* Chart 3: Block Slot Utilization Rate */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">3. Block Slot Utilization</h3>
              <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                92.0%
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Ratio of granted block time actively used</p>

            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Track Renewal (TSR/CTR)</span>
                  <span className="font-bold text-slate-900">95%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: "95%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>OHE Power Block Maintenance</span>
                  <span className="font-bold text-slate-900">92%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: "92%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Signaling Interlocking & Kavach</span>
                  <span className="font-bold text-slate-900">89%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-600 rounded-full" style={{ width: "89%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Bridge & Culvert Rehabilitation</span>
                  <span className="font-bold text-slate-900">91%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-600 rounded-full" style={{ width: "91%" }} />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-3 text-[11px] text-slate-500 font-medium">
            Overall efficiency index: <strong>92.0%</strong>
          </div>
        </div>

        {/* Chart 4: Maintenance Completion Rate */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">4. On-Time Track Clearance</h3>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                95.8%
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Blocks cleared within requested window without overrun
            </p>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Cleared On-Time:</span>
                <strong className="text-emerald-700 font-bold">114 Blocks (95.8%)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Minor Overruns (≤10 min):</span>
                <strong className="text-amber-700 font-bold">4 Blocks (3.4%)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Major Overruns (&gt;10 min):</span>
                <strong className="text-rose-700 font-bold">1 Block (0.8%)</strong>
              </div>
            </div>
          </div>
          <div className="pt-3 text-[11px] text-slate-500 font-medium">
            Safety burst compliance: <strong className="text-slate-800">100%</strong>
          </div>
        </div>

        {/* Chart 5: Conflict Resolution Rate */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">5. Conflict Resolution Rate</h3>
              <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                98.4%
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Automatic resolution of passenger train overlaps
            </p>

            <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-purple-900">Detected Conflicts:</span>
                <strong className="text-purple-950 font-bold">64</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-900">Resolved Automatically:</span>
                <strong className="text-emerald-700 font-bold">63 (98.4%)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-900">Manual Escalations:</span>
                <strong className="text-purple-950 font-bold">1 (1.6%)</strong>
              </div>
            </div>
          </div>
          <div className="pt-3 text-[11px] text-slate-500 font-medium">
            Zero passenger cancellation index achieved
          </div>
        </div>

        {/* Chart 6: Machinery & Equipment Utilization */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">6. Machinery Utilization</h3>
              <span className="text-xs font-extrabold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                88.5%
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Heavy track machinery active deployment hours
            </p>

            <div className="space-y-2.5 pt-1 text-xs">
              <div>
                <div className="flex justify-between text-slate-700 font-semibold mb-1">
                  <span>CSM Tamping Machines</span>
                  <strong>92%</strong>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-600" style={{ width: "92%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-700 font-semibold mb-1">
                  <span>Rail Grinding Rakes (RGM)</span>
                  <strong>85%</strong>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: "85%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-700 font-semibold mb-1">
                  <span>OHE Tower Wagons</span>
                  <strong>89%</strong>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-600" style={{ width: "89%" }} />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-3 text-[11px] text-slate-500 font-medium">
            Depot turnaround time: <strong>3.2 hrs</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
