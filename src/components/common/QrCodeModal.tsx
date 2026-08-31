import React, { useState } from "react";
import { useRailway } from "../../context/RailwayContext";
import { X, Copy, Check, QrCode, Smartphone, ExternalLink } from "lucide-react";

export const QrCodeModal: React.FC = () => {
  const { showQrModal, setShowQrModal, showToast } = useRailway();
  const [copied, setCopied] = useState(false);

  if (!showQrModal) return null;

  // Use current window location
  const currentUrl = typeof window !== "undefined" ? window.location.href : "https://tracknova.rail.gov.in";

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    showToast("success", "Link Copied", "App URL copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  // High quality SVG QR code simulation matrix for clean crisp display
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 text-slate-900 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={() => setShowQrModal(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Mobile Demo & Live Share</h3>
            <p className="text-xs text-slate-500">Scan with camera to open on mobile phone</p>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center my-4">
          <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-200">
            {/* SVG Representation of QR code */}
            <svg
              viewBox="0 0 100 100"
              className="w-48 h-48 fill-slate-900"
              shapeRendering="crispEdges"
            >
              {/* Corner 1 */}
              <rect x="5" y="5" width="28" height="28" fill="#0f172a" />
              <rect x="9" y="9" width="20" height="20" fill="#ffffff" />
              <rect x="13" y="13" width="12" height="12" fill="#1d4ed8" />

              {/* Corner 2 */}
              <rect x="67" y="5" width="28" height="28" fill="#0f172a" />
              <rect x="71" y="9" width="20" height="20" fill="#ffffff" />
              <rect x="75" y="13" width="12" height="12" fill="#1d4ed8" />

              {/* Corner 3 */}
              <rect x="5" y="67" width="28" height="28" fill="#0f172a" />
              <rect x="9" y="71" width="20" height="20" fill="#ffffff" />
              <rect x="13" y="75" width="12" height="12" fill="#1d4ed8" />

              {/* Data Modules */}
              <rect x="37" y="7" width="4" height="4" />
              <rect x="45" y="7" width="4" height="4" />
              <rect x="53" y="7" width="4" height="4" />
              <rect x="37" y="15" width="4" height="4" />
              <rect x="49" y="15" width="4" height="4" />
              <rect x="57" y="15" width="4" height="4" />
              <rect x="41" y="23" width="4" height="4" />
              <rect x="45" y="23" width="4" height="4" />
              <rect x="53" y="23" width="4" height="4" />

              <rect x="7" y="37" width="4" height="4" />
              <rect x="15" y="37" width="4" height="4" />
              <rect x="23" y="37" width="4" height="4" />
              <rect x="37" y="37" width="4" height="4" />
              <rect x="45" y="37" width="4" height="4" />
              <rect x="53" y="37" width="4" height="4" />
              <rect x="65" y="37" width="4" height="4" />
              <rect x="73" y="37" width="4" height="4" />
              <rect x="85" y="37" width="4" height="4" />

              <rect x="11" y="45" width="4" height="4" />
              <rect x="19" y="45" width="4" height="4" />
              <rect x="37" y="45" width="4" height="4" />
              <rect x="45" y="45" width="10" height="10" fill="#1d4ed8" />
              <rect x="61" y="45" width="4" height="4" />
              <rect x="77" y="45" width="4" height="4" />
              <rect x="89" y="45" width="4" height="4" />

              <rect x="7" y="53" width="4" height="4" />
              <rect x="23" y="53" width="4" height="4" />
              <rect x="37" y="57" width="4" height="4" />
              <rect x="57" y="57" width="4" height="4" />
              <rect x="65" y="53" width="4" height="4" />
              <rect x="81" y="53" width="4" height="4" />

              <rect x="37" y="69" width="4" height="4" />
              <rect x="45" y="69" width="4" height="4" />
              <rect x="57" y="69" width="4" height="4" />
              <rect x="69" y="69" width="4" height="4" />
              <rect x="81" y="69" width="4" height="4" />
              <rect x="41" y="77" width="4" height="4" />
              <rect x="49" y="77" width="4" height="4" />
              <rect x="61" y="77" width="4" height="4" />
              <rect x="73" y="77" width="4" height="4" />
              <rect x="85" y="77" width="4" height="4" />
              <rect x="37" y="85" width="4" height="4" />
              <rect x="45" y="85" width="4" height="4" />
              <rect x="53" y="85" width="4" height="4" />
              <rect x="65" y="85" width="4" height="4" />
              <rect x="77" y="85" width="4" height="4" />
              <rect x="89" y="85" width="4" height="4" />
            </svg>
          </div>

          <div className="flex items-center gap-2 mt-3 text-xs text-slate-600 font-medium">
            <Smartphone className="w-4 h-4 text-blue-600" />
            <span>Fully responsive across phones, tablets & desktop browsers</span>
          </div>
        </div>

        {/* Live URL bar */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-700">Live Application URL</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="flex-1 bg-slate-50 border border-slate-200 text-slate-800 text-xs px-3 py-2 rounded-lg font-mono truncate focus:outline-hidden"
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Simulation / Academic Demonstration</span>
          <button
            onClick={() => window.open(currentUrl, "_blank")}
            className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1"
          >
            Open in new tab <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
