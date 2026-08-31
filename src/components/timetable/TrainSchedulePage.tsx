import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { TrainTimetableItem } from "../../types";
import {
  TrainTrack,
  Search,
  Filter,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Zap,
} from "lucide-react";

export const TrainSchedulePage: React.FC = () => {
  const { trains, sections, setActiveTab } = useRailway();

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [sectionFilter, setSectionFilter] = useState("ALL");

  const filteredTrains = trains.filter((t) => {
    const matchesSearch =
      t.trainNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.trainName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.destination.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === "ALL" || t.type === typeFilter;
    const matchesSection = sectionFilter === "ALL" || t.section === sectionFilter;

    return matchesSearch && matchesType && matchesSection;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Corridor Timetable
            </span>
            <span className="text-xs font-semibold text-slate-500">
              VSKP–RJY Section Master Working Timetable (WTT)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Train Schedule & Line Clear Roster
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time movement slots and simulated train paths across the 148 km double-line broad gauge section.
          </p>
        </div>

        {/* Timetable Quick KPIs */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Trains</span>
            <span className="text-lg font-black text-slate-900">126</span>
          </div>
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-emerald-700 block">Punctuality</span>
            <span className="text-lg font-black text-emerald-800">96.2%</span>
          </div>
          <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-blue-700 block">Avg Delay</span>
            <span className="text-lg font-black text-blue-800">8 min</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search train no. or name (e.g. 12727, Godavari)..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Train Type */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          >
            <option value="ALL">All Types (Express, VB, Freight)</option>
            <option value="Vande Bharat">Vande Bharat Express</option>
            <option value="Superfast">Superfast Express</option>
            <option value="Express">Mail / Express</option>
            <option value="Freight">Freight Rake (Coal / Oil)</option>
          </select>

          {/* Section Filter */}
          <select
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          >
            <option value="ALL">All Corridor Sections</option>
            <option value="VSKP–DVD">VSKP → Duvvada</option>
            <option value="DVD–AKP">Duvvada → Anakapalle</option>
            <option value="AKP–TUNI">Anakapalle → Tuni</option>
            <option value="TUNI–RJY">Tuni → Rajahmundry</option>
          </select>
        </div>
      </div>

      {/* Train Schedule Master Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
                <th className="p-3.5">Train Details</th>
                <th className="p-3.5">Type & Priority</th>
                <th className="p-3.5">Origin → Destination</th>
                <th className="p-3.5">Corridor Section</th>
                <th className="p-3.5">Scheduled Slot</th>
                <th className="p-3.5">Punctuality Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTrains.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No train records matching current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredTrains.map((train) => {
                  const isVB = train.type === "Vande Bharat";
                  const isFreight = train.type === "Freight";

                  return (
                    <tr key={train.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5">
                        <div className="font-extrabold text-sm text-slate-900">
                          {train.trainNumber}
                        </div>
                        <div className="text-slate-600 font-medium">{train.trainName}</div>
                      </td>

                      <td className="p-3.5">
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                            isVB
                              ? "bg-blue-100 text-blue-800 border-blue-300"
                              : isFreight
                              ? "bg-amber-100 text-amber-800 border-amber-300"
                              : "bg-slate-100 text-slate-700 border-slate-300"
                          }`}
                        >
                          {train.type}
                        </span>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          Priority: <strong>{train.priority}</strong>
                        </div>
                      </td>

                      <td className="p-3.5 font-medium text-slate-700">
                        <div className="flex items-center gap-1.5">
                          <span>{train.origin}</span>
                          <ArrowRight className="w-3 h-3 text-slate-400" />
                          <span>{train.destination}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Direction: {train.direction}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px] font-mono">
                          {train.section}
                        </span>
                        <div className="text-[10px] text-slate-400 mt-0.5">{train.track}</div>
                      </td>

                      <td className="p-3.5 font-mono">
                        <div className="text-slate-900 font-bold">
                          Arr: {train.scheduledArrival}
                        </div>
                        <div className="text-slate-500">Dep: {train.scheduledDeparture}</div>
                      </td>

                      <td className="p-3.5">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            train.status === "On-Time"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          {train.status === "On-Time" ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          <span>
                            {train.status} ({train.delayMinutes}m)
                          </span>
                        </span>
                      </td>

                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => setActiveTab("planner")}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg text-blue-600 hover:bg-blue-50 border border-blue-200 transition-colors"
                        >
                          Plan Block Slot
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
