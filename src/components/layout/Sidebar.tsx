import React from "react";
import { useRailway } from "../../context/RailwayContext";
import {
  LayoutDashboard,
  GitBranch,
  CalendarCheck,
  AlertTriangle,
  TrainTrack,
  Layers,
  Wrench,
  BarChart3,
  FileSpreadsheet,
  UserCheck,
  Sparkles,
  Info,
  ShieldCheck,
} from "lucide-react";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { activeTab, setActiveTab, conflicts, currentUser, switchDemoUser } = useRailway();

  const activeConflictsCount = conflicts.filter((c) => c.status === "Active").length;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: null },
    { id: "schematic", label: "Live Schematic", icon: GitBranch, badge: "Live" },
    {
      id: "planner",
      label: "Block Planner",
      icon: CalendarCheck,
      badge: "AI",
      badgeColor: "bg-blue-100 text-blue-800",
    },
    {
      id: "conflicts",
      label: "Conflict Detection",
      icon: AlertTriangle,
      badge: activeConflictsCount > 0 ? `${activeConflictsCount}` : null,
      badgeColor: "bg-rose-100 text-rose-800",
    },
    { id: "timetable", label: "Train Schedule", icon: TrainTrack, badge: "126 Active" },
    { id: "assets", label: "Asset Management", icon: Layers, badge: "94.2%" },
    { id: "maintenance", label: "Maintenance", icon: Wrench, badge: null },
    { id: "analytics", label: "Analytics", icon: BarChart3, badge: null },
    { id: "reports", label: "Reports", icon: FileSpreadsheet, badge: null },
    { id: "profile", label: "User Profile", icon: UserCheck, badge: null },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Operations & Planning
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? "bg-blue-800 text-white"
                        : item.badgeColor || "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Corridor Info Card */}
          <div className="mt-6 pt-4 border-t border-slate-100 px-1">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
                <Info className="w-3.5 h-3.5 text-blue-600" />
                <span>Waltair Division</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-tight">
                Corridor: <strong>VSKP → Duvvada → Anakapalle → Tuni → RJY</strong>
              </p>
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Distance: 148 km</span>
                <span className="text-emerald-700 font-semibold">Broad Gauge</span>
              </div>
            </div>
          </div>
        </div>

        {/* Prototype Environment Notice */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <div className="leading-tight">
              <span className="font-bold text-slate-800">Academic Prototype</span>
              <p className="text-[10px] text-slate-500">AI Block Optimization Simulation</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
