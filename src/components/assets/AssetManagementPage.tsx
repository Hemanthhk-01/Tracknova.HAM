import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { RailwayAsset, AssetCategory, AssetCondition } from "../../types";
import {
  Layers,
  Search,
  Filter,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Zap,
  Radio,
  TrainTrack,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export const AssetManagementPage: React.FC = () => {
  const { assets, setActiveTab, setSelectedSection, sections, showToast } = useRailway();

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [conditionFilter, setConditionFilter] = useState<string>("ALL");
  const [selectedAssetModal, setSelectedAssetModal] = useState<RailwayAsset | null>(null);

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.assetCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === "ALL" || asset.category === categoryFilter;
    const matchesCondition = conditionFilter === "ALL" || asset.condition === conditionFilter;

    return matchesSearch && matchesCategory && matchesCondition;
  });

  const getConditionBadge = (condition: AssetCondition) => {
    switch (condition) {
      case "Good":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Fair":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Operational":
        return "bg-teal-50 text-teal-700 border-teal-200";
      case "Needs Maintenance":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Critical":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
              Asset Inventory & Health
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Locomotives, Track, OHE & Machinery Roster
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Railway Asset Management & Availability
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Optimize asset lifecycles and maximize operational track availability by synchronizing machine maintenance slots.
          </p>
        </div>

        {/* Global Asset Availability Metric */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-emerald-700 block">
              Fleet Availability
            </span>
            <span className="text-2xl font-black text-emerald-800">94.2%</span>
          </div>
          <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-blue-700 block">
              TRACKNOVA Gain
            </span>
            <span className="text-lg font-black text-blue-800">+4.8%</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search asset name, code, or depot..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Category */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          >
            <option value="ALL">All Categories</option>
            <option value="Locomotives">Locomotives</option>
            <option value="Track Sections">Track Sections</option>
            <option value="Electrical Equipment">Electrical / OHE Equipment</option>
            <option value="Signaling Equipment">Signaling & TCAS (Kavach)</option>
            <option value="Maintenance Machinery">Maintenance Machinery</option>
            <option value="Coaches">Coaches</option>
          </select>

          {/* Condition */}
          <select
            value={conditionFilter}
            onChange={(e) => setConditionFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          >
            <option value="ALL">All Conditions</option>
            <option value="Good">Good</option>
            <option value="Operational">Operational</option>
            <option value="Fair">Fair</option>
            <option value="Needs Maintenance">Needs Maintenance</option>
          </select>
        </div>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {asset.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-tight mt-0.5">
                    {asset.name}
                  </h3>
                  <span className="font-mono text-xs text-blue-700 font-semibold">
                    {asset.assetCode}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getConditionBadge(
                    asset.condition
                  )}`}
                >
                  {asset.condition}
                </span>
              </div>

              {/* Availability Progress Bar */}
              <div className="my-3">
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Operational Availability</span>
                  <span className="text-slate-900 font-bold">{asset.availabilityPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      asset.availabilityPercentage >= 90
                        ? "bg-emerald-500"
                        : asset.availabilityPercentage >= 80
                        ? "bg-blue-500"
                        : "bg-amber-500"
                    }`}
                    style={{ width: `${asset.availabilityPercentage}%` }}
                  />
                </div>
              </div>

              {/* Specs & Location Details */}
              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 my-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Depot / Yard:</span>
                  <strong className="text-slate-800">{asset.location}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Inspected:</span>
                  <strong className="text-slate-800">{asset.lastInspected}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Next Scheduled:</span>
                  <strong className="text-blue-700 font-bold">{asset.nextScheduledMaintenance}</strong>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  setSelectedAssetModal(asset);
                }}
                className="text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                Inspect Telemetry
              </button>

              <button
                onClick={() => {
                  setActiveTab("planner");
                  showToast(
                    "info",
                    "Asset Block Planner",
                    `Configuring optimal maintenance window for ${asset.name}`
                  );
                }}
                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-lg border border-blue-200 transition-colors flex items-center gap-1"
              >
                <Wrench className="w-3 h-3" />
                <span>Schedule Block</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Asset Telemetry Inspector Modal */}
      {selectedAssetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 text-slate-900 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setSelectedAssetModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{selectedAssetModal.name}</h3>
                <span className="text-xs text-blue-600 font-mono">
                  {selectedAssetModal.assetCode} • {selectedAssetModal.category}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Operating Division:</span>
                <strong className="text-slate-900">Waltair (ECoR / SCR Joint Corridor)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Asset Health Score:</span>
                <strong className="text-emerald-700 font-bold">
                  {selectedAssetModal.availabilityPercentage}% (Optimal)
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Maintenance Cycle:</span>
                <strong className="text-slate-900">Monthly P-Way / Monthly Trip Inspection</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Simulated Wear Index:</span>
                <strong className="text-slate-900">12.4% (Within allowable safety tolerances)</strong>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setSelectedAssetModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedAssetModal(null);
                  setActiveTab("planner");
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
              >
                Plan Maintenance Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
