import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import {
  MaintenanceRecord,
  MaintenanceStatus,
  MaintenancePriority,
  MaintenanceActivity,
} from "../../types";
import {
  Wrench,
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Users,
  ShieldCheck,
  Calendar,
  X,
  ArrowRight,
  Filter,
} from "lucide-react";

export const MaintenanceManagementPage: React.FC = () => {
  const {
    maintenanceRecords,
    createMaintenanceRequest,
    updateMaintenanceStatus,
    sections,
    showToast,
    setActiveTab,
  } = useRailway();

  const [activeTabFilter, setActiveTabFilter] = useState<MaintenanceStatus | "ALL">("Scheduled");
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

  // Form states
  const [sectionId, setSectionId] = useState<string>("sec-2");
  const [activity, setActivity] = useState<MaintenanceActivity>("Track Renewal (TSR/CTR)");
  const [scheduledDate, setScheduledDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [timeWindow, setTimeWindow] = useState<string>("01:30–03:30");
  const [durationHours, setDurationHours] = useState<number>(2.0);
  const [assignedTeam, setAssignedTeam] = useState<string>(
    "P-Way Senior Section Engineer (SSE) Anakapalle"
  );
  const [priority, setPriority] = useState<MaintenancePriority>("Routine");
  const [affectedMovements, setAffectedMovements] = useState<number>(2);

  const filteredRecords = maintenanceRecords.filter((record) => {
    if (activeTabFilter === "ALL") return true;
    return record.status === activeTabFilter;
  });

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedSec = sections.find((s) => s.id === sectionId);
    createMaintenanceRequest({
      sectionId,
      sectionName: selectedSec?.name || "Duvvada–Anakapalle",
      activity,
      scheduledDate,
      timeWindow,
      durationHours,
      assignedTeam,
      priority,
      status: "Scheduled",
      affectedTrainMovements: affectedMovements,
      completionPercentage: 0,
    });
    setShowCreateModal(false);
  };

  const getStatusBadge = (status: MaintenanceStatus) => {
    switch (status) {
      case "Active":
        return "bg-amber-50 text-amber-700 border-amber-300 animate-pulse";
      case "Scheduled":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Pending Approval":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Overdue":
        return "bg-rose-50 text-rose-700 border-rose-300";
      case "Emergency":
        return "bg-rose-100 text-rose-800 border-rose-400";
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
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              P-Way & Electrical Maintenance
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Permanent Way, OHE Traction & S&T Coordination
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Maintenance Management & Block Execution
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track, approve, and execute scheduled corridor blocks across engineering departments.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Maintenance Request</span>
        </button>
      </div>

      {/* Status Category Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs flex items-center gap-1 overflow-x-auto">
        {(
          [
            "ALL",
            "Scheduled",
            "Active",
            "Completed",
            "Pending Approval",
            "Overdue",
            "Emergency",
          ] as const
        ).map((tab) => {
          const count =
            tab === "ALL"
              ? maintenanceRecords.length
              : maintenanceRecords.filter((r) => r.status === tab).length;
          const isActive = activeTabFilter === tab;

          return (
            <button
              key={tab}
              onClick={() => setActiveTabFilter(tab)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                isActive
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span>{tab}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? "bg-blue-800 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Maintenance Records List */}
      <div className="space-y-4">
        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            <Wrench className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">No records found in this category.</p>
            <p className="text-xs text-slate-400 mt-1">
              Select another status filter or create a new maintenance block request.
            </p>
          </div>
        ) : (
          filteredRecords.map((record) => (
            <div
              key={record.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:border-slate-300 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                        record.status
                      )}`}
                    >
                      {record.status}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Work Order: <strong>{record.id}</strong> • Priority:{" "}
                      <strong className="text-slate-800">{record.priority}</strong>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {record.activity} — {record.sectionName}
                  </h3>
                </div>

                {/* Progress / Status Controls */}
                <div className="flex items-center gap-2">
                  {record.status === "Scheduled" && (
                    <button
                      onClick={() => updateMaintenanceStatus(record.id, "Active")}
                      className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      Start Block Work
                    </button>
                  )}

                  {record.status === "Active" && (
                    <button
                      onClick={() => updateMaintenanceStatus(record.id, "Completed")}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      Complete & Clear Track
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setActiveTab("planner");
                      showToast(
                        "info",
                        "AI Block Optimizer",
                        `Re-evaluating window slot for ${record.id}`
                      );
                    }}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 transition-colors"
                  >
                    AI Optimize
                  </button>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-medium block">Scheduled Date</span>
                  <strong className="text-slate-900 font-bold">{record.scheduledDate}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-medium block">Approved Time Window</span>
                  <strong className="text-blue-700 font-bold">{record.timeWindow}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-medium block">Duration</span>
                  <strong className="text-slate-900 font-bold">{record.durationHours} Hours</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-medium block">Affected Movements</span>
                  <strong className="text-slate-900 font-bold">
                    {record.affectedTrainMovements} Trains
                  </strong>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>
                    Assigned Execution Unit: <strong>{record.assignedTeam}</strong>
                  </span>
                </div>
                <div>
                  Completion: <strong>{record.completionPercentage}%</strong>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create Maintenance Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 text-slate-900 relative my-8 animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Create Engineering Maintenance Request
                </h3>
                <p className="text-xs text-slate-500">
                  Submit track, OHE or signaling block requisition
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Target Section</label>
                <select
                  value={sectionId}
                  onChange={(e) => setSectionId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  {sections.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {sec.name} ({sec.distanceKm} km)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Maintenance Activity</label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value as MaintenanceActivity)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="Track Renewal (TSR/CTR)">Track Renewal (TSR/CTR)</option>
                  <option value="Overhead Equipment (OHE) Inspection">
                    Overhead Equipment (OHE) Inspection
                  </option>
                  <option value="Bridge Maintenance">Bridge Maintenance</option>
                  <option value="Signaling Upgrade">Signaling Upgrade (Kavach TCAS)</option>
                  <option value="Ballast Tamping & Deep Screening">
                    Ballast Tamping & Deep Screening
                  </option>
                  <option value="Rail Grinding">Rail Grinding</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Scheduled Date</label>
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Requested Window</label>
                  <input
                    type="text"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    placeholder="01:30–03:30"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Duration (Hours)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="6.0"
                    value={durationHours}
                    onChange={(e) => setDurationHours(parseFloat(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as MaintenancePriority)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  >
                    <option value="Routine">Routine</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Seasonal">Seasonal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Assigned Department</label>
                <input
                  type="text"
                  value={assignedTeam}
                  onChange={(e) => setAssignedTeam(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
