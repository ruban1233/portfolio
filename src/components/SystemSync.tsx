"use client";

import { Activity } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface SystemSyncProps {
  /** Synchronization percentage [0..100] driven by scroll timeline */
  percent: number;
}

export function SystemSync({ percent }: SystemSyncProps) {
  const clamped = Math.round(Math.max(0, Math.min(100, percent)));
  const isOnline = clamped >= 100;

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Activity
            className="h-4 w-4 text-[#FF172C] drop-shadow-[0_0_8px_rgba(255,23,44,0.8)]"
            aria-hidden="true"
          />
          <span className="font-display text-[15px] font-semibold tracking-wide text-[#F5F7FA] lg:text-[17px]">
            {portfolioConfig.sync.loadingLabel}
          </span>
        </div>
        <span className="font-mono text-[13px] font-semibold text-[#F5F7FA] lg:text-[14px]">
          {clamped}%
        </span>
      </div>

      {/* Horizontal neon red progress rail */}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="System synchronization progress"
        className="relative h-2.5 w-full overflow-hidden rounded-full border border-[#76222D]/80 bg-[#071B29]/90"
      >
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-[#790610] via-[#FF172C] to-[#FF3045] shadow-[0_0_16px_rgba(255,23,44,0.75)] transition-[width] duration-100"
          style={{ width: `${clamped}%` }}
        >
          {clamped > 4 && (
            <span
              className="absolute right-0 top-0 h-full w-3 rounded-full bg-[#F5F7FA] shadow-[0_0_12px_#FF6975]"
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span
          className={`font-mono text-[12px] tracking-wide transition-colors duration-300 ${
            isOnline ? "text-[#F5F7FA]" : "text-[#8293A1]"
          }`}
        >
          {isOnline ? portfolioConfig.sync.readyLabel : "Synchronizing Core..."}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#00B9ED]">
          {isOnline ? "READY" : "SYNC"}
        </span>
      </div>
    </div>
  );
}
