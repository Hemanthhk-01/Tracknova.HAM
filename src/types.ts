export type UserRole =
  | "Planner"
  | "Maintenance Manager"
  | "Operations Manager"
  | "Administrator"
  | "Viewer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  organization: string;
  createdAt: string;
  lastLogin: string;
  avatarUrl?: string;
}

export type SectionStatus = "AVAILABLE" | "RESTRICTED" | "BLOCKED";

export interface StationNode {
  code: string;
  name: string;
  state: string;
  platforms: number;
  linesCount: number;
  status: SectionStatus;
  notes?: string;
}

export interface RailwaySectionDetail {
  id: string;
  code: string;
  name: string;
  fromStation: string;
  toStation: string;
  fromStationName: string;
  toStationName: string;
  distanceKm: number;
  trackType: "Double Electrified Broad Gauge" | "Triple Line Quad Track" | "Double Line Automatic Block";
  maxSpeedKmh: number;
  status: SectionStatus;
  currentTrainsCount: number;
  maintenanceActivity?: string;
  blockDuration?: string;
  blockWindow?: string;
  assetAvailability: number; // e.g. 88
  riskLevel: "Low" | "Medium" | "High";
  recommendedAction: string;
  affectedTrainMovements: number;
  lastInspection: string;
  oheTension: string;
  signalingType: string;
}

export type MaintenanceActivityType =
  | "Track Maintenance"
  | "Track Renewal"
  | "Track Renewal (TSR/CTR)"
  | "Signal Maintenance"
  | "Electrical Maintenance"
  | "Bridge Inspection"
  | "Bridge Maintenance"
  | "Overhead Equipment Maintenance"
  | "Overhead Equipment (OHE) Inspection"
  | "Signaling Upgrade"
  | "Ballast Tamping & Deep Screening"
  | "Rail Grinding"
  | "Emergency Repair";

export type MaintenanceActivity = MaintenanceActivityType;

export type BlockPriority = "Low" | "Medium" | "High" | "Emergency" | "Routine" | "Urgent" | "Seasonal";
export type MaintenancePriority = BlockPriority;

export type BlockStatus = "Draft" | "Recommended" | "Approved" | "Rejected" | "Active" | "Completed";

export interface AlternativeBlockWindow {
  option: string;
  time: string;
  trainImpact: "Low" | "Medium" | "High";
  risk: "Low" | "Medium" | "High";
  score: number;
  notes?: string;
}

export interface BlockWindowOption {
  id: string;
  name: string;
  window: string;
  time?: string;
  tag?: string;
  expectedDelay: string;
  score: number;
  impact: string;
  assetImprovement: string;
  description: string;
  trainImpact: "Low" | "Medium" | "High";
  risk: "Low" | "Medium" | "High";
  notes?: string;
}

export interface BlockPlan {
  id: string;
  sectionId: string;
  sectionName: string;
  activity: MaintenanceActivityType;
  requiredDurationHours: number;
  priority: BlockPriority;
  preferredDate: string;
  preferredStartTime: string;
  status: BlockStatus;
  
  // AI recommendations
  recommendedSection: string;
  recommendedTime: string;
  durationFormatted: string;
  trainImpact: "Low" | "Medium" | "High";
  assetImprovement: string;
  expectedDelay: string;
  resourceUtilization: string;
  riskLevel: "Low" | "Medium" | "High";
  optimizationScore: number;
  
  decisionReasons: string[];
  alternatives: AlternativeBlockWindow[];
  alternativeOptions?: BlockWindowOption[];
  safetyChecklist: string[];
  affectedTrains: string[];
  createdAt: string;
  createdBy: string;
}

export type ConflictSeverity = "No Conflict" | "Minor Conflict" | "Major Conflict";

export interface ConflictRecord {
  id: string;
  severity: ConflictSeverity;
  sectionName: string;
  proposedWindow: string;
  description: string;
  affectedTrainsCount: number;
  affectedTrains: {
    number: string;
    name: string;
    scheduledTime: string;
    impact: string;
  }[];
  suggestion: string;
  recommendedAlternative: string;
  status: "Active" | "Resolved" | "Ignored";
  date: string;
}

export type TrainStatus = "On Time" | "Delayed" | "Affected by Block";

export interface TrainTimetableItem {
  id: string;
  trainNumber: string;
  trainName: string;
  origin: string;
  destination: string;
  departure: string;
  arrival: string;
  section: string;
  status: TrainStatus;
  delayMinutes: number;
  trainType: "Vande Bharat" | "Superfast" | "Express" | "Freight Rake" | "MEMU";
  speedKmh: number;
  platform: string;
}

export type AssetCategory =
  | "Locomotives"
  | "Coaches"
  | "Track Sections"
  | "Signaling"
  | "Signaling Equipment"
  | "Electrical Equipment"
  | "Maintenance Equipment"
  | "Maintenance Machinery";

export type AssetCondition =
  | "Excellent"
  | "Good"
  | "Operational"
  | "Fair"
  | "Needs Inspection"
  | "Needs Maintenance"
  | "Maintenance Due"
  | "Critical";

export interface RailwayAsset {
  id: string;
  name: string;
  code: string;
  assetCode: string;
  category: AssetCategory;
  section: string;
  availability: number; // percentage e.g. 92
  availabilityPercentage: number;
  condition: AssetCondition;
  maintenanceDueDays: number;
  lastMaintenance: string;
  lastInspected: string;
  nextScheduledMaintenance: string;
  healthIndex: number;
  location: string;
  assignedDepot: string;
}

export type MaintenanceStatus =
  | "Requested"
  | "Scheduled"
  | "Active"
  | "In Progress"
  | "Completed"
  | "Pending Approval"
  | "Overdue"
  | "Emergency";

export interface MaintenanceRecord {
  id: string;
  sectionId?: string;
  sectionName?: string;
  activity?: MaintenanceActivityType;
  scheduledDate?: string;
  timeWindow?: string;
  affectedTrainMovements?: number;
  completionPercentage?: number;

  assetName: string;
  assetCode: string;
  category: AssetCategory;
  section: string;
  maintenanceType: MaintenanceActivityType;
  priority: BlockPriority;
  dueDate: string;
  durationHours: number;
  status: MaintenanceStatus;
  assignedTeam: string;
  workPermitNo: string;
  progressPercent: number;
  notes?: string;
}

export interface NotificationItem {
  id: string;
  type: "conflict" | "block" | "asset" | "train" | "track";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
  severity?: "info" | "warning" | "error" | "success";
}

export type ReportType =
  | "Daily Block Report"
  | "Daily Block Summary Report"
  | "Maintenance Report"
  | "Asset Availability Report"
  | "Asset Availability Analysis"
  | "Train Impact Report"
  | "Train Delay Impact Report"
  | "Conflict Report"
  | "Conflict Resolution Audit"
  | "Weekly Performance Report"
  | "Weekly Maintenance Master Plan"
  | "Weekly Maintenance Plan";

export interface GeneratedReport {
  id: string;
  title: string;
  reportType: ReportType;
  generatedDate: string;
  generatedAt?: string;
  generatedBy: string;
  section: string;
  activity: string;
  recommendedBlock: string;
  optimizationScore: number;
  assetImpact: string;
  trainImpact: string;
  conflictsSummary: string;
  summary: string;
  metrics?: {
    totalBlocks: number;
    assetAvailability: string;
    averageDelay: string;
    conflictsResolved: string;
  };
}

export type ReportRecord = GeneratedReport;
