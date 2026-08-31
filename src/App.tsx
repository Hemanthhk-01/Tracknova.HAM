import React, { useState } from "react";
import { RailwayProvider, useRailway } from "./context/RailwayContext";
import { Navbar } from "./components/layout/Navbar";
import { Sidebar } from "./components/layout/Sidebar";
import { Footer } from "./components/layout/Footer";
import { LandingPage } from "./components/landing/LandingPage";
import { DashboardOverview } from "./components/dashboard/DashboardOverview";
import { RailwaySchematic } from "./components/schematic/RailwaySchematic";
import { AutomaticBlockPlanner } from "./components/planner/AutomaticBlockPlanner";
import { ConflictDetectionPage } from "./components/conflicts/ConflictDetectionPage";
import { TrainSchedulePage } from "./components/timetable/TrainSchedulePage";
import { AssetManagementPage } from "./components/assets/AssetManagementPage";
import { MaintenanceManagementPage } from "./components/maintenance/MaintenanceManagementPage";
import { AnalyticsPage } from "./components/analytics/AnalyticsPage";
import { ReportsPage } from "./components/reports/ReportsPage";
import { UserProfilePage } from "./components/profile/UserProfilePage";
import { AuthModal } from "./components/auth/AuthModal";
import { QrCodeModal } from "./components/common/QrCodeModal";
import { ToastContainer } from "./components/common/ToastContainer";

const MainContent: React.FC = () => {
  const { activeTab } = useRailway();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Render Landing page in full-width mode if activeTab === 'landing'
  if (activeTab === "landing") {
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans antialiased text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1">
          <LandingPage />
        </main>
        <Footer />
        <AuthModal />
        <QrCodeModal />
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === "dashboard" && <DashboardOverview />}
          {activeTab === "schematic" && <RailwaySchematic />}
          {activeTab === "planner" && <AutomaticBlockPlanner />}
          {activeTab === "conflicts" && <ConflictDetectionPage />}
          {activeTab === "timetable" && <TrainSchedulePage />}
          {activeTab === "assets" && <AssetManagementPage />}
          {activeTab === "maintenance" && <MaintenanceManagementPage />}
          {activeTab === "analytics" && <AnalyticsPage />}
          {activeTab === "reports" && <ReportsPage />}
          {activeTab === "profile" && <UserProfilePage />}
        </main>
      </div>

      <Footer />
      <AuthModal />
      <QrCodeModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <RailwayProvider>
      <MainContent />
    </RailwayProvider>
  );
}
