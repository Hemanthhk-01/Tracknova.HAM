import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { ConflictRecord, TrainTimetableItem } from "../../types";
import {
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  X,
  Filter,
  TrainTrack,
} from "lucide-react";

export const ConflictDetectionPage: React.FC = () => {
  const { conflicts, resolveConflict, trains, showToast, setActiveTab } = useRailway();

  const [severityFilter, setSeverityFilter] = useState<"ALL" | "Critical" | "Moderate" | "Low">("ALL");
  const [selectedTrainModal, setSelectedTrainModal] = useState<TrainTimetableItem | null>(null);

  const filteredConflicts = conflicts.filter((c) => {
    if (severityFilter === "ALL") return true;
    return c.severity === severityFilter;
  });

  const activeConflicts = conflicts.filter((c) => c.status === "Active");
  const resolvedConflicts = conflicts.filter((c) => c.status === "Resolved");

  const handleApplyResolution = (conflictId: string) => {
    resolveConflict(conflictId);
  };

  const handleViewTrain = (trainNo: string) => {
    const foundTrain = trains.find((t) => t.trainNumber === trainNo);
    if (foundTrain) {
      setSelectedTrainModal(foundTrain);
    } else {
      showToast("info", "Train Schedule", `Displaying operational details for Train ${trainNo}`);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-200 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Conflict Engine
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Timetable & Section Movement Overlap Analysis
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Conflict Detection & Resolution
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time identification of train path interference caused by scheduled maintenance blocks.
          </p>
        </div>

        {/* Severity Counters */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-rose-50 border border-rose-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-rose-700 block">Critical</span>
            <span className="text-lg font-black text-rose-800">
              {conflicts.filter((c) => c.severity === "Critical" && c.status === "Active").length}
            </span>
          </div>
          <div className="px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-amber-700 block">Moderate</span>
            <span className="text-lg font-black text-amber-800">
              {conflicts.filter((c) => c.severity === "Moderate" && c.status === "Active").length}
            </span>
          </div>
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-emerald-700 block">Resolved</span>
            <span className="text-lg font-black text-emerald-800">{resolvedConflicts.length}</span>
          </div>
        </div>
      </div>

      {/* TRACKNOVA Smart Suggestion Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-5 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-blue-700/80 text-cyan-300 flex-shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                TRACKNOVA Smart Conflict Resolution
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-800 text-blue-200 border border-blue-700">
                Automated Buffer Heuristic
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-100 mt-1">
              "Shift maintenance block start by 20 minutes to 01:50 to create a zero-delay buffer for train 12727 Godavari Express."
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            if (activeConflicts.length > 0) {
              handleApplyResolution(activeConflicts[0].id);
            }
          }}
          className="px-4 py-2.5 bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs rounded-xl shadow-xs transition-colors whitespace-nowrap cursor-pointer"
        >
          APPLY RECOMMENDED WINDOW
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" /> Filter by Severity:
          </span>
          <button
            onClick={() => setSeverityFilter("ALL")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              severityFilter === "ALL"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All ({conflicts.length})
          </button>
          <button
            onClick={() => setSeverityFilter("Critical")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              severityFilter === "Critical"
                ? "bg-rose-600 text-white"
                : "bg-rose-50 text-rose-700 hover:bg-rose-100"
            }`}
          >
            Critical Only
          </button>
          <button
            onClick={() => setSeverityFilter("Moderate")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              severityFilter === "Moderate"
                ? "bg-amber-600 text-white"
                : "bg-amber-50 text-amber-700 hover:bg-amber-100"
            }`}
          >
            Moderate Only
          </button>
        </div>

        <button
          onClick={() => setActiveTab("timetable")}
          className="text-xs font-bold text-blue-600 hover:text-blue-800"
        >
          View Full Train Timetable →
        </button>
      </div>

      {/* Conflicts List */}
      <div className="space-y-4">
        {filteredConflicts.map((conflict) => {
          const isCritical = conflict.severity === "Critical";
          const isResolved = conflict.status === "Resolved";

          return (
            <div
              key={conflict.id}
              className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-xs transition-all ${
                isResolved
                  ? "border-emerald-200 bg-emerald-50/30"
                  : isCritical
                  ? "border-rose-300 hover:border-rose-400"
                  : "border-amber-300 hover:border-amber-400"
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                        isResolved
                          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                          : isCritical
                          ? "bg-rose-100 text-rose-800 border-rose-300"
                          : "bg-amber-100 text-amber-800 border-amber-300"
                      }`}
                    >
                      {isResolved ? "RESOLVED" : `${conflict.severity.toUpperCase()} CONFLICT`}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      ID: {conflict.id} • Section: <strong>{conflict.sectionName}</strong>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {conflict.trainNumber} - {conflict.trainName}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleViewTrain(conflict.trainNumber)}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 transition-colors flex items-center gap-1.5"
                  >
                    <TrainTrack className="w-3.5 h-3.5 text-blue-600" />
                    <span>VIEW AFFECTED TRAINS</span>
                  </button>

                  {!isResolved && (
                    <button
                      onClick={() => handleApplyResolution(conflict.id)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>APPLY RECOMMENDED WINDOW</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Conflict Specs Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Scheduled Passage</span>
                  <strong className="text-sm font-extrabold text-slate-900">
                    {conflict.scheduledPassingTime}
                  </strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Block Window</span>
                  <strong className="text-sm font-extrabold text-blue-700">
                    {conflict.blockWindow}
                  </strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Overlap Duration</span>
                  <strong className="text-sm font-extrabold text-rose-700">
                    {conflict.overlapMinutes} min detention
                  </strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Maintenance Activity</span>
                  <strong className="text-sm font-extrabold text-slate-900">
                    {conflict.maintenanceActivity}
                  </strong>
                </div>
              </div>

              {/* Suggested Resolution Box */}
              <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs">
                <span className="font-bold text-blue-900 block mb-0.5">
                  Suggested Action / Heuristic:
                </span>
                <p className="text-blue-950 font-medium">{conflict.suggestedResolution}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Train Details Modal */}
      {selectedTrainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 text-slate-900 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setSelectedTrainModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <TrainTrack className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedTrainModal.trainNumber} - {selectedTrainModal.trainName}
                </h3>
                <span className="text-xs font-semibold text-blue-600">
                  {selectedTrainModal.type} • Direction: {selectedTrainModal.direction}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Route Origin / Dest:</span>
                <strong className="text-slate-900">
                  {selectedTrainModal.origin} → {selectedTrainModal.destination}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Scheduled Arrival:</span>
                <strong className="text-slate-900 font-mono">
                  {selectedTrainModal.scheduledArrival}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Scheduled Departure:</span>
                <strong className="text-slate-900 font-mono">
                  {selectedTrainModal.scheduledDeparture}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-bold text-emerald-600">
                  {selectedTrainModal.status} (Delay: {selectedTrainModal.delayMinutes} min)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Priority Level:</span>
                <span className="font-bold text-blue-700">{selectedTrainModal.priority}</span>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setSelectedTrainModal(null)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
              >
                Close Timetable Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
