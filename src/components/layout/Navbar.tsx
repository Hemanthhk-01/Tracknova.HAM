import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { RailwayLogo } from "../common/RailwayLogo";
import {
  Bell,
  Menu,
  X,
  QrCode,
  User as UserIcon,
  LogOut,
  Sparkles,
  Radio,
  Clock,
  ChevronDown,
  CheckCheck,
  Trash2,
  Calendar,
  AlertTriangle,
} from "lucide-react";

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const {
    currentUser,
    logout,
    setShowAuthModal,
    setAuthModalMode,
    setShowQrModal,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearAllNotifications,
    simulationClock,
    setActiveTab,
  } = useRailway();

  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top operational banner */}
      <div className="bg-slate-900 text-white px-4 py-1 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>OPERATIONAL VIEW</span>
          </div>
          <span className="hidden sm:inline text-slate-400">|</span>
          <div className="hidden sm:flex items-center gap-1 text-slate-300">
            <Clock className="w-3 h-3 text-blue-400" />
            <span>Simulated Time:</span>
            <span className="font-mono text-white font-semibold">{simulationClock} IST</span>
          </div>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-400 text-[11px]">
            Corridor: <strong className="text-slate-200">VSKP – RJY (148 km)</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60">
          <Radio className="w-3 h-3 text-amber-400 animate-pulse" />
          <span className="font-medium">Simulation / Demonstration Environment</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section: mobile hamburger & brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <button
              onClick={() => setActiveTab("dashboard")}
              className="text-left focus:outline-hidden"
            >
              <RailwayLogo size="md" />
            </button>
          </div>

          {/* Quick shortcuts (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab("schematic")}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-700 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            >
              Live Schematic
            </button>
            <button
              onClick={() => setActiveTab("planner")}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Block Planner</span>
            </button>
            <button
              onClick={() => setActiveTab("conflicts")}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-700 hover:text-rose-700 hover:bg-rose-50 transition-colors flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span>Conflicts</span>
            </button>
            <button
              onClick={() => setActiveTab("timetable")}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-700 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            >
              Train Schedule
            </button>
          </div>

          {/* Right section: QR Share, Notifications, User */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* QR Mobile Share */}
            <button
              onClick={() => setShowQrModal(true)}
              className="p-2 rounded-xl text-slate-600 hover:text-blue-700 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-colors flex items-center gap-1.5 text-xs font-medium"
              title="Scan QR code on Mobile"
            >
              <QrCode className="w-4 h-4 text-blue-600" />
              <span className="hidden sm:inline">Mobile Demo</span>
            </button>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotificationsDropdown(!showNotificationsDropdown);
                  setShowUserDropdown(false);
                }}
                className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors relative"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotificationsDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-xl py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Notification Center</h4>
                      <p className="text-[11px] text-slate-500">
                        {unreadCount} unread operational alerts
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="p-1 text-slate-500 hover:text-blue-600 text-xs rounded hover:bg-slate-100"
                        title="Mark all as read"
                      >
                        <CheckCheck className="w-4 h-4" />
                      </button>
                      <button
                        onClick={clearAllNotifications}
                        className="p-1 text-slate-400 hover:text-rose-600 text-xs rounded hover:bg-slate-100"
                        title="Clear all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 px-2 py-1">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        No notifications in inbox
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationAsRead(notif.id)}
                          className={`p-2.5 rounded-xl transition-colors cursor-pointer text-xs ${
                            notif.isRead ? "bg-white opacity-70" : "bg-blue-50/70 hover:bg-blue-100/70"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="font-semibold text-slate-900 leading-tight">
                              {notif.title}
                            </h5>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap">
                              {notif.timestamp}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="pt-2 px-3 border-t border-slate-100 text-center">
                    <button
                      onClick={() => {
                        setShowNotificationsDropdown(false);
                        setActiveTab("conflicts");
                      }}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      View All Conflict Logs →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile / Auth */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowUserDropdown(!showUserDropdown);
                    setShowNotificationsDropdown(false);
                  }}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-700 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    {getUserInitials(currentUser.name)}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-xs font-bold text-slate-900 leading-tight truncate max-w-[120px]">
                      {currentUser.name}
                    </div>
                    <div className="text-[10px] text-blue-600 font-medium leading-none">
                      {currentUser.role}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-500">Welcome,</p>
                      <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
                      <span className="inline-block mt-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                        {currentUser.role}
                      </span>
                    </div>

                    <div className="py-1 text-xs">
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          setActiveTab("profile");
                        }}
                        className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-100 flex items-center gap-2"
                      >
                        <UserIcon className="w-4 h-4 text-slate-400" />
                        <span>User Profile & Settings</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          setActiveTab("reports");
                        }}
                        className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-100 flex items-center gap-2"
                      >
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span>Generated Reports</span>
                      </button>
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          logout();
                        }}
                        className="w-full px-4 py-2 text-left text-rose-600 hover:bg-rose-50 flex items-center gap-2 text-xs font-semibold"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setAuthModalMode("signin");
                    setShowAuthModal(true);
                  }}
                  className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
                >
                  SIGN IN
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
