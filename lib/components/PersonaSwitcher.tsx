"use client";

import React from "react";
import { Terminal, UserCheck } from "lucide-react";

interface PersonaSwitcherProps {
  selectedPersona: "hitesh" | "piyush";
  setSelectedPersona: (persona: "hitesh" | "piyush") => void;
}

export default function PersonaSwitcher({
  selectedPersona,
  setSelectedPersona,
}: PersonaSwitcherProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-[#0d131f] border-b border-slate-800/80">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-900 border border-slate-800 text-(--accent) transition-colors duration-300">
          <Terminal size={16} />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-wide text-white uppercase">
            Persona AI
          </h1>
          <p className="text-[10px] text-slate-400 font-medium">
            Interactive Teacher Stream Workspace
          </p>
        </div>
      </div>

      <div className="flex gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800/60">
        <button
          onClick={() => setSelectedPersona("hitesh")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
            selectedPersona === "hitesh"
              ? "bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/20 shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent"
          }`}
        >
          <UserCheck size={14} />
          Hitesh Choudhary
        </button>
        <button
          onClick={() => setSelectedPersona("piyush")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
            selectedPersona === "piyush"
              ? "bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20 shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent"
          }`}
        >
          <UserCheck size={14} />
          Piyush Garg
        </button>
      </div>
    </div>
  );
}
