import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { ReportRecord } from "../../types";
import {
  FileSpreadsheet,
  Download,
  Printer,
  Calendar,
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Clock,
  Eye,
} from "lucide-react";

export const ReportsPage: React.FC = () => {
  const { reports, createReport, currentUser, showToast } = useRailway();

  const [selectedReportType, setSelectedReportType] = useState<string>("Daily Block Summary Report");
  const [dateRange, setDateRange] = useState<string>("Today (Simulated 24-Hour Cycle)");
  const [sectionFilter, setSectionFilter] = useState<string>("All Sections (VSKP–RJY Corridor)");
  const [activePreviewReport, setActivePreviewReport] = useState<ReportRecord | null>(
    reports.length > 0 ? reports[0] : null
  );

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    createReport(selectedReportType);
    if (reports.length > 0) {
      setActivePreviewReport(reports[0]);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (type: string) => {
    showToast(
      "success",
      "Report Downloaded",
      `Exported "${activePreviewReport?.title || selectedReportType}" as ${type} file.`
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Audit & Documentation
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Divisional Operating Reports
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Operational Reports & Export Suite
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Generate formal documentation for block approvals, punctuality logs, and asset availability audits.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Generator & History (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-blue-600" />
              <span>Generate New Report</span>
            </h2>

            <form onSubmit={handleGenerate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Report Category</label>
                <select
                  value={selectedReportType}
                  onChange={(e) => setSelectedReportType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Daily Block Summary Report">Daily Block Summary Report</option>
                  <option value="Asset Availability Analysis">
                    Asset Availability Audit (94.2%)
                  </option>
                  <option value="Train Delay Impact Report">Train Delay Impact Assessment</option>
                  <option value="Conflict Resolution Audit">
                    Conflict Resolution & Clearance Log
                  </option>
                  <option value="Weekly Maintenance Master Plan">
                    Weekly Maintenance Master Plan
                  </option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Time Period</label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="Today (Simulated 24-Hour Cycle)">
                    Today (Simulated 24-Hour Cycle)
                  </option>
                  <option value="Last 7 Days (Weekly Review)">Last 7 Days (Weekly Review)</option>
                  <option value="Current Month (Monthly Audit)">Current Month (Monthly Audit)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Corridor Segment</label>
                <select
                  value={sectionFilter}
                  onChange={(e) => setSectionFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="All Sections (VSKP–RJY Corridor)">
                    All Sections (VSKP–RJY Corridor)
                  </option>
                  <option value="VSKP–DVD (Visakhapatnam–Duvvada)">
                    VSKP–DVD (Visakhapatnam–Duvvada)
                  </option>
                  <option value="DVD–AKP (Duvvada–Anakapalle)">
                    DVD–AKP (Duvvada–Anakapalle)
                  </option>
                  <option value="AKP–TUNI (Anakapalle–Tuni)">AKP–TUNI (Anakapalle–Tuni)</option>
                  <option value="TUNI–RJY (Tuni–Rajahmundry)">TUNI–RJY (Tuni–Rajahmundry)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>GENERATE REPORT</span>
              </button>
            </form>
          </div>

          {/* Generated Reports List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              Generated Reports Archive
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {reports.map((r) => (
                <div
                  key={r.id}
                  onClick={() => setActivePreviewReport(r)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                    activePreviewReport?.id === r.id
                      ? "bg-blue-50 border-blue-300 text-blue-950 font-bold"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate">{r.title}</span>
                    <Eye className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                  </div>
                  <div className="text-[10px] text-slate-400 font-normal mt-1">
                    {r.generatedAt} • ID: {r.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form: Document Printable Preview (8 cols) */}
        <div className="lg:col-span-8">
          {activePreviewReport ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              {/* Document Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-blue-600">
                    Indian Railways — Waltair Division (Simulated Roster)
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                    {activePreviewReport.title}
                  </h2>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    Doc Ref: {activePreviewReport.id} • Generated: {activePreviewReport.generatedAt} • By: {activePreviewReport.generatedBy}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300 transition-colors"
                    title="Print Document"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDownload("PDF")}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                  <button
                    onClick={() => handleDownload("CSV")}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 transition-colors"
                  >
                    CSV
                  </button>
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Executive Summary
                </h3>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-medium">
                  {activePreviewReport.summary}
                </div>
              </div>

              {/* Key Indicators in Report */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Total Blocks</span>
                  <strong className="text-base font-extrabold text-slate-900">
                    {activePreviewReport.metrics.totalBlocks}
                  </strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Asset Availability</span>
                  <strong className="text-base font-extrabold text-emerald-700">
                    {activePreviewReport.metrics.assetAvailability}
                  </strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Average Delay</span>
                  <strong className="text-base font-extrabold text-blue-700">
                    {activePreviewReport.metrics.averageDelay}
                  </strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 font-medium block">Conflicts Resolved</span>
                  <strong className="text-base font-extrabold text-indigo-700">
                    {activePreviewReport.metrics.conflictsResolved}
                  </strong>
                </div>
              </div>

              {/* Detail Table */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Corridor Maintenance & Line Clearance Breakdown
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse border border-slate-200 rounded-xl overflow-hidden">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-3 border border-slate-200">Section</th>
                        <th className="p-3 border border-slate-200">Activity</th>
                        <th className="p-3 border border-slate-200">Time Window</th>
                        <th className="p-3 border border-slate-200">Asset Avail</th>
                        <th className="p-3 border border-slate-200">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="p-3 font-semibold text-slate-900 border border-slate-200">
                          VSKP → Duvvada
                        </td>
                        <td className="p-3 text-slate-600 border border-slate-200">
                          Signaling Upgrade (Kavach)
                        </td>
                        <td className="p-3 font-mono border border-slate-200">00:30–02:00</td>
                        <td className="p-3 text-emerald-700 font-bold border border-slate-200">
                          96.0%
                        </td>
                        <td className="p-3 text-emerald-700 font-bold border border-slate-200">
                          COMPLETED
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-900 border border-slate-200">
                          Duvvada → Anakapalle
                        </td>
                        <td className="p-3 text-slate-600 border border-slate-200">
                          Track Renewal (TSR/CTR)
                        </td>
                        <td className="p-3 font-mono border border-slate-200">01:30–03:30</td>
                        <td className="p-3 text-amber-700 font-bold border border-slate-200">
                          88.0%
                        </td>
                        <td className="p-3 text-amber-700 font-bold border border-slate-200">
                          IN PROGRESS
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-900 border border-slate-200">
                          Anakapalle → Tuni
                        </td>
                        <td className="p-3 text-slate-600 border border-slate-200">
                          OHE Wire Tension Inspection
                        </td>
                        <td className="p-3 font-mono border border-slate-200">02:15–03:45</td>
                        <td className="p-3 text-emerald-700 font-bold border border-slate-200">
                          94.0%
                        </td>
                        <td className="p-3 text-emerald-700 font-bold border border-slate-200">
                          COMPLETED
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-900 border border-slate-200">
                          Tuni → Rajahmundry
                        </td>
                        <td className="p-3 text-slate-600 border border-slate-200">
                          Deep Screening (BCM Machine)
                        </td>
                        <td className="p-3 font-mono border border-slate-200">03:00–05:00</td>
                        <td className="p-3 text-rose-700 font-bold border border-slate-200">
                          79.0%
                        </td>
                        <td className="p-3 text-blue-700 font-bold border border-slate-200">
                          APPROVED
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer Stamp */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>TRACKNOVA Decision Support Roster</span>
                <span>AUTHENTICATED PROTOTYPE EXPORT</span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
              <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p>Select or generate a report on the left to preview.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
