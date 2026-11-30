"use client";

import { useState } from "react";
import { X } from "lucide-react";

const LIGHT_COLORS = [
  { fill: "#ef4444", glow: "rgba(239, 68, 68, 0.75)" },   // red
  { fill: "#22c55e", glow: "rgba(34, 197, 94, 0.75)" },   // green
  { fill: "#eab308", glow: "rgba(234, 179, 8, 0.75)" },   // gold
  { fill: "#38bdf8", glow: "rgba(56, 189, 248, 0.75)" },  // ice blue
];

export default function ChristmasVibe() {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <>
      {/* Twinkling Christmas Fairy Lights along the top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 overflow-hidden select-none"
      >
        <div className="flex w-full justify-between px-2">
          {Array.from({ length: 24 }).map((_, i) => {
            const color = LIGHT_COLORS[i % LIGHT_COLORS.length];
            const delay = `${(i % 4) * 0.45}s`;
            return (
              <div
                key={i}
                className="flex flex-col items-center"
                style={{ marginTop: i % 2 === 0 ? "-2px" : "2px" }}
              >
                <span className="h-2 w-1.5 rounded-t-sm bg-slate-700" />
                <span
                  className="h-3 w-2.5 rounded-full animate-pulse"
                  style={{
                    backgroundColor: color.fill,
                    boxShadow: `0 0 8px 2px ${color.glow}`,
                    animationDelay: delay,
                    animationDuration: "2s",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Slim Festive Holiday Greeting Bar */}
      {showBanner && (
        <div className="relative z-40 bg-gradient-to-r from-red-700 via-emerald-800 to-red-700 text-white text-xs sm:text-sm py-2 px-8 text-center font-medium shadow-sm">
          <span>
            🎄 Season&apos;s Greetings from On Time Private Limited — Wishing you a warm, safe &amp; joyful Christmas! ✨
          </span>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss holiday banner"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
