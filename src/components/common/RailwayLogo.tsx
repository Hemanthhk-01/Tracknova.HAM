import React from "react";

interface RailwayLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
  light?: boolean;
}

export const RailwayLogo: React.FC<RailwayLogoProps> = ({
  size = "md",
  showTagline = true,
  className = "",
  light = false,
}) => {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
  };

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl sm:text-3xl",
  };

  const subtitleSizes = {
    sm: "text-[10px]",
    md: "text-[11px]",
    lg: "text-xs",
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Railway Track Icon */}
      <div
        className={`${iconSizes[size]} rounded-lg bg-blue-700 text-white flex items-center justify-center shadow-sm relative overflow-hidden flex-shrink-0 border border-blue-600`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-5/6 h-5/6 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Two parallel rails */}
          <line x1="6" y1="3" x2="6" y2="21" strokeWidth="2.5" />
          <line x1="18" y1="3" x2="18" y2="21" strokeWidth="2.5" />
          {/* Railway Sleepers / Ties */}
          <line x1="3" y1="6" x2="21" y2="6" strokeWidth="1.8" />
          <line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.8" />
          <line x1="3" y1="14" x2="21" y2="14" strokeWidth="1.8" />
          <line x1="3" y1="18" x2="21" y2="18" strokeWidth="1.8" />
          {/* High-speed AI pulse dot */}
          <circle cx="12" cy="10" r="2.2" className="fill-cyan-300 stroke-none animate-pulse" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-black tracking-tight ${titleSizes[size]} ${
              light ? "text-white" : "text-slate-900"
            }`}
          >
            TRACK<span className="text-blue-600">NOVA</span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
            v2.0
          </span>
        </div>
        {showTagline && (
          <span
            className={`font-medium tracking-wide mt-0.5 ${subtitleSizes[size]} ${
              light ? "text-blue-200" : "text-slate-500"
            }`}
          >
            Smart Railway Operations
          </span>
        )}
      </div>
    </div>
  );
};
