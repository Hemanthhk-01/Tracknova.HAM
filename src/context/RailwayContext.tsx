import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import confetti from "canvas-confetti";
import {
  User,
  StationNode,
  RailwaySectionDetail,
  TrainTimetableItem,
  RailwayAsset,
  MaintenanceRecord,
  ConflictRecord,
  NotificationItem,
  BlockPlan,
  GeneratedReport,
  ReportType,
  MaintenanceActivityType,
  BlockPriority,
  UserRole,
} from "../types";
import {
  INITIAL_USER,
  DEMO_USERS,
  STATIONS,
  SECTIONS,
  TRAINS_TIMETABLE,
  ASSETS_LIST,
  INITIAL_MAINTENANCE_RECORDS,
  INITIAL_CONFLICTS,
  INITIAL_NOTIFICATIONS,
  DEFAULT_AI_RECOMMENDATION,
} from "../data/mockRailwayData";

export interface ToastNotification {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  message: string;
}

interface GenerateBlockParams {
  sectionId: string;
  activity: MaintenanceActivityType;
  durationHours: number;
  priority: BlockPriority;
  preferredDate: string;
  preferredStartTime: string;
}

interface RailwayContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stations: StationNode[];
  sections: RailwaySectionDetail[];
  selectedSection: RailwaySectionDetail | null;
  setSelectedSection: (sec: RailwaySectionDetail | null) => void;
  trains: TrainTimetableItem[];
  assets: RailwayAsset[];
  maintenanceRecords: MaintenanceRecord[];
  conflicts: ConflictRecord[];
  notifications: NotificationItem[];
  currentBlockPlan: BlockPlan | null;
  savedBlockPlans: BlockPlan[];
  reports: GeneratedReport[];
  isGeneratingAI: boolean;
  simulationClock: string;
  
  // UI Modals
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  authModalMode: "signin" | "signup" | "forgot";
  setAuthModalMode: (mode: "signin" | "signup" | "forgot") => void;
  showQrModal: boolean;
  setShowQrModal: (show: boolean) => void;
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  showToast: (type: "success" | "error" | "info" | "warning", title: string, message: string) => void;

  // Actions
  login: (email: string, role?: UserRole) => boolean;
  logout: () => void;
  register: (name: string, email: string, role: UserRole, department: string, organization: string) => void;
  switchDemoUser: (user: User) => void;
  updateUserProfile: (updated: Partial<User>) => void;
  updateCurrentUser: (updated: Partial<User>) => void;
  
  generateBlockPlan: (params: GenerateBlockParams) => Promise<BlockPlan>;
  approveBlockPlan: (planId?: string) => void;
  rejectBlockPlan: (planId?: string, reason?: string) => void;
  selectAlternativeWindow: (optionIndex: number) => void;
  
  addMaintenanceRecord: (record: Omit<MaintenanceRecord, "id" | "progressPercent" | "workPermitNo">) => void;
  createMaintenanceRequest: (params: {
    sectionId: string;
    sectionName: string;
    activity: MaintenanceActivityType;
    scheduledDate: string;
    timeWindow: string;
    durationHours: number;
    assignedTeam: string;
    priority: BlockPriority;
    status: MaintenanceRecord["status"];
    affectedTrainMovements: number;
    completionPercentage: number;
  }) => void;
  updateMaintenanceStatus: (id: string, status: MaintenanceRecord["status"], progress?: number) => void;
  
  resolveConflict: (id: string) => void;
  applyConflictSuggestion: (conflictId: string) => void;
  
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearAllNotifications: () => void;
  
  createReport: (reportType: string, customTitle?: string) => GeneratedReport;
}

const RailwayContext = createContext<RailwayContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_USER = "tracknova_user";
const LOCAL_STORAGE_KEY_BLOCKS = "tracknova_blocks";
const LOCAL_STORAGE_KEY_MAINT = "tracknova_maint";
const LOCAL_STORAGE_KEY_NOTIFS = "tracknova_notifs";

export const RailwayProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_USER);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_USER;
      }
    }
    return INITIAL_USER;
  });

  const [activeTab, setActiveTab] = useState<string>("landing");
  const [stations] = useState<StationNode[]>(STATIONS);
  const [sections, setSections] = useState<RailwaySectionDetail[]>(SECTIONS);
  const [selectedSection, setSelectedSection] = useState<RailwaySectionDetail | null>(SECTIONS[1]); // Duvvada -> Anakapalle default
  const [trains, setTrains] = useState<TrainTimetableItem[]>(TRAINS_TIMETABLE);
  const [assets, setAssets] = useState<RailwayAsset[]>(ASSETS_LIST);
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_MAINT);
    return saved ? JSON.parse(saved) : INITIAL_MAINTENANCE_RECORDS;
  });
  const [conflicts, setConflicts] = useState<ConflictRecord[]>(INITIAL_CONFLICTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_NOTIFS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });
  const [currentBlockPlan, setCurrentBlockPlan] = useState<BlockPlan | null>(DEFAULT_AI_RECOMMENDATION);
  const [savedBlockPlans, setSavedBlockPlans] = useState<BlockPlan[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_BLOCKS);
    return saved ? JSON.parse(saved) : [DEFAULT_AI_RECOMMENDATION];
  });
  const [reports, setReports] = useState<GeneratedReport[]>([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [simulationClock, setSimulationClock] = useState<string>("12:48:38");

  // UI state
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Simulation Clock Tick
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setSimulationClock(now.toLocaleTimeString("en-IN", { hour12: false }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(LOCAL_STORAGE_KEY_USER, JSON.stringify(currentUser));
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_MAINT, JSON.stringify(maintenanceRecords));
  }, [maintenanceRecords]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_BLOCKS, JSON.stringify(savedBlockPlans));
  }, [savedBlockPlans]);

  const showToast = (type: "success" | "error" | "info" | "warning", title: string, message: string) => {
    const id = "toast-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (email: string, role?: UserRole): boolean => {
    const matched = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (matched) {
      setCurrentUser({ ...matched, lastLogin: "Just now" });
    } else {
      setCurrentUser({
        id: "USR-" + Date.now().toString().slice(-4),
        name: email.split("@")[0].replace(".", " ").toUpperCase(),
        email: email,
        role: role || "Planner",
        department: "Operating / P-Way Planning Branch",
        organization: "Indian Railways — Waltair Division",
        createdAt: "2026-08-31",
        lastLogin: "Just now",
      });
    }
    setShowAuthModal(false);
    showToast("success", "Sign In Successful", `Welcome back, ${currentUser?.name || email}!`);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY_USER);
    showToast("info", "Signed Out", "You have been logged out of the demonstration session.");
    setActiveTab("landing");
  };

  const register = (
    name: string,
    email: string,
    role: UserRole,
    department: string,
    organization: string
  ) => {
    const newUser: User = {
      id: "USR-" + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      role,
      department: department || "Operations & Maintenance Control",
      organization: organization || "Indian Railways",
      createdAt: new Date().toISOString().split("T")[0],
      lastLogin: "Just now",
    };
    setCurrentUser(newUser);
    setShowAuthModal(false);
    showToast("success", "Account Created", `Welcome to TRACKNOVA, ${name}!`);
  };

  const switchDemoUser = (user: User) => {
    setCurrentUser({ ...user, lastLogin: "Just now" });
    showToast("info", "Role Switched", `Active as ${user.name} (${user.role})`);
  };

  const updateUserProfile = (updated: Partial<User>) => {
    if (!currentUser) return;
    setCurrentUser({ ...currentUser, ...updated });
    showToast("success", "Profile Updated", "Your demonstration profile settings have been saved.");
  };

  const updateCurrentUser = (updated: Partial<User>) => {
    updateUserProfile(updated);
  };

  const generateBlockPlan = async (params: GenerateBlockParams): Promise<BlockPlan> => {
    setIsGeneratingAI(true);
    const targetSection = sections.find((s) => s.id === params.sectionId) || sections[0];

    try {
      const res = await fetch("/api/ai/optimize-block", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: targetSection.name,
          activity: params.activity,
          duration: params.durationHours,
          priority: params.priority,
          preferredDate: params.preferredDate,
          preferredStartTime: params.preferredStartTime,
        }),
      });

      let aiResultData: any = null;
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          aiResultData = json.data;
        }
      }

      const plan: BlockPlan = {
        id: "BLK-" + Date.now().toString().slice(-6),
        sectionId: targetSection.id,
        sectionName: targetSection.name,
        activity: params.activity,
        requiredDurationHours: params.durationHours,
        priority: params.priority,
        preferredDate: params.preferredDate,
        preferredStartTime: params.preferredStartTime,
        status: "Recommended",
        recommendedSection: targetSection.name,
        recommendedTime: aiResultData?.recommendedWindow || "01:30 AM – 03:30 AM",
        durationFormatted: `${params.durationHours} Hours`,
        trainImpact: aiResultData?.trainImpact || "Low",
        assetImprovement: aiResultData?.assetImprovement || "+4.8%",
        expectedDelay: aiResultData?.expectedDelay || "0–3 minutes",
        resourceUtilization: aiResultData?.resourceUtilization || "91%",
        riskLevel: aiResultData?.riskLevel || "Low",
        optimizationScore: aiResultData?.score || 94,
        decisionReasons: aiResultData?.decisionReasons || [
          "Lower simulated train traffic during late-night off-peak hours",
          "Fewer timetable conflicts with premier express & Vande Bharat services",
          "Maintenance resources available at closest divisional depot",
          "Suitable asset availability allowing smooth diversion to secondary siding",
          "Required duration accommodated without cascaded delays",
          "Lower expected operational impact across adjacent junctions",
        ],
        alternatives: aiResultData?.alternatives || [
          {
            option: "Recommended",
            time: "01:30–03:30",
            trainImpact: "Low",
            risk: "Low",
            score: 94,
            notes: "Optimal low-density shadow slot with zero passenger delays.",
          },
          {
            option: "Option 2",
            time: "11:00–13:00",
            trainImpact: "Medium",
            risk: "Medium",
            score: 82,
            notes: "Mid-day freight window; minor loop line regulation required.",
          },
          {
            option: "Option 3",
            time: "22:00–00:00",
            trainImpact: "Low",
            risk: "Low",
            score: 89,
            notes: "Late night window; 3-minute regulation on 1 incoming express.",
          },
        ],
        safetyChecklist: aiResultData?.safetyChecklist || [
          "Caution Order (30 km/h) issued to Division Control",
          "25kV OHE Power Block permit confirmed by TRD Controller",
          "P-Way track circuit shunting clips verified",
          "Detonator & Red Banner flag protection placed at 600m/1200m",
        ],
        affectedTrains: [],
        createdAt: new Date().toLocaleDateString("en-IN") + " " + simulationClock,
        createdBy: currentUser ? `${currentUser.name} (${currentUser.role})` : "TRACKNOVA AI",
      };

      setCurrentBlockPlan(plan);
      setSavedBlockPlans((prev) => [plan, ...prev]);

      // Add a notification
      const newNotif: NotificationItem = {
        id: "NOTIF-" + Date.now(),
        type: "block",
        title: "Block Optimized Successfully",
        message: `AI recommendation ready for ${targetSection.name} (${plan.recommendedTime}, Score: ${plan.optimizationScore}/100).`,
        timestamp: "Just now",
        isRead: false,
        severity: "success",
      };
      setNotifications((prev) => [newNotif, ...prev]);

      showToast("success", "AI Block Optimized", `Optimal window found: ${plan.recommendedTime} (Score: ${plan.optimizationScore}/100)`);
      return plan;
    } catch (e: any) {
      console.error(e);
      showToast("error", "Optimization Error", "Fallback algorithm engaged.");
      return DEFAULT_AI_RECOMMENDATION;
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const approveBlockPlan = (planId?: string) => {
    const target = planId ? savedBlockPlans.find((p) => p.id === planId) : currentBlockPlan;
    if (!target) return;

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {}

    const updatedPlan: BlockPlan = { ...target, status: "Approved" };
    setCurrentBlockPlan(updatedPlan);
    setSavedBlockPlans((prev) => prev.map((p) => (p.id === target.id ? updatedPlan : p)));

    // Update section status to Restricted or Blocked
    setSections((prev) =>
      prev.map((s) => {
        if (s.name === target.sectionName || s.id === target.sectionId) {
          return {
            ...s,
            status: "RESTRICTED",
            maintenanceActivity: target.activity,
            blockDuration: target.durationFormatted,
            blockWindow: target.recommendedTime,
          };
        }
        return s;
      })
    );

    // Add maintenance record if not present
    const newMaint: MaintenanceRecord = {
      id: "MNT-" + Date.now().toString().slice(-6),
      sectionId: target.sectionId,
      sectionName: target.sectionName,
      activity: target.activity,
      scheduledDate: target.preferredDate,
      timeWindow: target.recommendedTime,
      affectedTrainMovements: 2,
      completionPercentage: 0,
      assetName: `Section Track & OHE (${target.sectionName})`,
      assetCode: "TRK-" + target.sectionId,
      category: "Track Sections",
      section: target.sectionName,
      maintenanceType: target.activity,
      priority: target.priority,
      dueDate: target.preferredDate,
      durationHours: target.requiredDurationHours,
      status: "Scheduled",
      assignedTeam: "P-Way Gang & TRD Unit",
      workPermitNo: "WP-WAL-" + Math.floor(1000 + Math.random() * 9000),
      progressPercent: 0,
      notes: `Approved AI Block for ${target.recommendedTime}.`,
    };
    setMaintenanceRecords((prev) => [newMaint, ...prev]);

    // Notification
    const notif: NotificationItem = {
      id: "NOTIF-" + Date.now(),
      type: "block",
      title: "Block Plan Approved",
      message: `Block approved for ${target.sectionName} during ${target.recommendedTime}. Work permit issued.`,
      timestamp: "Just now",
      isRead: false,
      severity: "success",
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast("success", "Demo Block Approved", `Maintenance block locked for ${target.recommendedTime}. Work permit generated.`);
  };

  const rejectBlockPlan = (planId?: string, reason?: string) => {
    const target = planId ? savedBlockPlans.find((p) => p.id === planId) : currentBlockPlan;
    if (!target) return;

    const updatedPlan: BlockPlan = { ...target, status: "Rejected" };
    setCurrentBlockPlan(updatedPlan);
    setSavedBlockPlans((prev) => prev.map((p) => (p.id === target.id ? updatedPlan : p)));

    showToast("info", "Demo Block Rejected", reason || "Block proposal marked as rejected. You can generate new alternatives.");
  };

  const selectAlternativeWindow = (optionIndex: number) => {
    if (!currentBlockPlan || !currentBlockPlan.alternatives[optionIndex]) return;
    const selectedAlt = currentBlockPlan.alternatives[optionIndex];

    const updated: BlockPlan = {
      ...currentBlockPlan,
      recommendedTime: selectedAlt.time,
      trainImpact: selectedAlt.trainImpact,
      riskLevel: selectedAlt.risk,
      optimizationScore: selectedAlt.score,
    };
    setCurrentBlockPlan(updated);
    showToast("info", "Window Selected", `Active window set to ${selectedAlt.time} (Score: ${selectedAlt.score}/100)`);
  };

  const addMaintenanceRecord = (
    record: Omit<MaintenanceRecord, "id" | "progressPercent" | "workPermitNo">
  ) => {
    const newRecord: MaintenanceRecord = {
      ...record,
      id: "MNT-" + Date.now().toString().slice(-6),
      workPermitNo: "WP-WAL-" + Math.floor(1000 + Math.random() * 9000),
      progressPercent: record.completionPercentage || 0,
    };
    setMaintenanceRecords((prev) => [newRecord, ...prev]);

    const notif: NotificationItem = {
      id: "NOTIF-" + Date.now(),
      type: "asset",
      title: "New Maintenance Request",
      message: `${record.maintenanceType || record.activity} requested for ${record.assetName || record.sectionName}.`,
      timestamp: "Just now",
      isRead: false,
      severity: "info",
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast("success", "Maintenance Request Created", `Work permit ${newRecord.workPermitNo} registered.`);
  };

  const createMaintenanceRequest = (params: {
    sectionId: string;
    sectionName: string;
    activity: MaintenanceActivityType;
    scheduledDate: string;
    timeWindow: string;
    durationHours: number;
    assignedTeam: string;
    priority: BlockPriority;
    status: MaintenanceRecord["status"];
    affectedTrainMovements: number;
    completionPercentage: number;
  }) => {
    addMaintenanceRecord({
      sectionId: params.sectionId,
      sectionName: params.sectionName,
      activity: params.activity,
      scheduledDate: params.scheduledDate,
      timeWindow: params.timeWindow,
      durationHours: params.durationHours,
      assignedTeam: params.assignedTeam,
      priority: params.priority,
      status: params.status,
      affectedTrainMovements: params.affectedTrainMovements,
      completionPercentage: params.completionPercentage,
      assetName: `Section Track & Equipment (${params.sectionName})`,
      assetCode: `SEC-${params.sectionId}`,
      category: "Track Sections",
      section: params.sectionName,
      maintenanceType: params.activity,
      dueDate: params.scheduledDate,
      notes: "Submitted via Maintenance Request portal",
    });
  };

  const updateMaintenanceStatus = (
    id: string,
    status: MaintenanceRecord["status"],
    progress?: number
  ) => {
    setMaintenanceRecords((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status,
              progressPercent: progress !== undefined ? progress : status === "Completed" ? 100 : m.progressPercent,
              completionPercentage: progress !== undefined ? progress : status === "Completed" ? 100 : m.progressPercent,
            }
          : m
      )
    );
    showToast("info", "Maintenance Updated", `Status updated to ${status}.`);
  };

  const resolveConflict = (id: string) => {
    setConflicts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Resolved", severity: "No Conflict" } : c))
    );
    showToast("success", "Conflict Resolved", "The timetable conflict has been cleared.");
  };

  const applyConflictSuggestion = (conflictId: string) => {
    const conflict = conflicts.find((c) => c.id === conflictId);
    if (!conflict) return;

    setConflicts((prev) =>
      prev.map((c) => (c.id === conflictId ? { ...c, status: "Resolved", severity: "No Conflict" } : c))
    );

    // Update trains delay
    setTrains((prev) =>
      prev.map((t) => {
        if (conflict.affectedTrains.some((at) => at.number === t.trainNumber)) {
          return { ...t, status: "On Time", delayMinutes: 0 };
        }
        return t;
      })
    );

    showToast(
      "success",
      "Recommended Window Applied",
      `Shifted block to ${conflict.recommendedAlternative}. Simulated operational delay reduced to 0 min.`
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast("info", "Notifications", "All notifications marked as read.");
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    showToast("info", "Notifications Cleared", "Notification inbox is now empty.");
  };

  const createReport = (reportType: string, customTitle?: string): GeneratedReport => {
    const targetSection = selectedSection || sections[0];
    const newReport: GeneratedReport = {
      id: "RPT-WAL-" + Math.floor(10000 + Math.random() * 90000),
      title: customTitle || `${reportType} — ${targetSection.name}`,
      reportType: reportType as ReportType,
      generatedDate: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }) + " " + simulationClock,
      generatedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }) + " " + simulationClock,
      generatedBy: currentUser ? `${currentUser.name} (${currentUser.role})` : "Automatic Decision Engine",
      section: targetSection.name,
      activity: targetSection.maintenanceActivity || "Track & Overhead Block Inspection",
      recommendedBlock: currentBlockPlan?.recommendedTime || "01:30 AM – 03:30 AM",
      optimizationScore: currentBlockPlan?.optimizationScore || 94,
      assetImpact: currentBlockPlan?.assetImprovement || "+4.8% Availability Gain",
      trainImpact: currentBlockPlan?.trainImpact || "Low (Zero Passenger Regulation)",
      conflictsSummary: "0 Active conflicts in approved shadow slot",
      summary: `Automated simulation report for Waltair Division corridor (${targetSection.name}). Analysis validates high asset availability (94.2%) and minimal 0–3 min delay mitigation under TRACKNOVA optimization heuristic.`,
      metrics: {
        totalBlocks: 4,
        assetAvailability: "94.2%",
        averageDelay: "8 min",
        conflictsResolved: "63 / 64",
      },
    };

    setReports((prev) => [newReport, ...prev]);
    showToast("success", "Report Generated", `${reportType} created successfully.`);
    return newReport;
  };

  // Initialize initial default report
  useEffect(() => {
    if (reports.length === 0) {
      createReport("Daily Block Summary Report", "Daily Block Summary Report — VSKP–RJY Corridor");
    }
  }, []);

  return (
    <RailwayContext.Provider
      value={{
        currentUser,
        isAuthenticated: Boolean(currentUser),
        activeTab,
        setActiveTab,
        stations,
        sections,
        selectedSection,
        setSelectedSection,
        trains,
        assets,
        maintenanceRecords,
        conflicts,
        notifications,
        currentBlockPlan,
        savedBlockPlans,
        reports,
        isGeneratingAI,
        simulationClock,
        showAuthModal,
        setShowAuthModal,
        authModalMode,
        setAuthModalMode,
        showQrModal,
        setShowQrModal,
        toasts,
        dismissToast,
        showToast,
        login,
        logout,
        register,
        switchDemoUser,
        updateUserProfile,
        updateCurrentUser,
        generateBlockPlan,
        approveBlockPlan,
        rejectBlockPlan,
        selectAlternativeWindow,
        addMaintenanceRecord,
        createMaintenanceRequest,
        updateMaintenanceStatus,
        resolveConflict,
        applyConflictSuggestion,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearAllNotifications,
        createReport,
      }}
    >
      {children}
    </RailwayContext.Provider>
  );
};

export const useRailway = () => {
  const context = useContext(RailwayContext);
  if (!context) {
    throw new Error("useRailway must be used within a RailwayProvider");
  }
  return context;
};
