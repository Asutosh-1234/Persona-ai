"use client";

import React from "react";
import { Lightbulb } from "lucide-react";

interface SuggestionChipsProps {
  selectedPersona: "hitesh" | "piyush";
  onSelectSuggestion: (suggestion: string) => void;
}

export default function SuggestionChips({
  selectedPersona,
  onSelectSuggestion,
}: SuggestionChipsProps) {
  const suggestions = {
    hitesh: [
      "Explain AI agents by comparing them to onboarding a company intern.",
      "What are the best practices for production-ready backend code?",
      "Is the hype around new frontend frameworks actually worth the anxiety?",
    ],
    piyush: [
      "Are AI code assistants actually ready for principal engineers?",
      "Review Next.js 16 features in a live first-person style.",
      "What is the bare minimum setup to deploy a real-world app today?",
    ],
  }[selectedPersona];

  return (
    <div className="px-4 py-2 border-t border-slate-800/40 bg-[#090d16]/30">
      <div className="flex items-center gap-1.5 mb-2 text-slate-500">
        <Lightbulb size={12} className="text-(--accent)" />
        <span className="text-[10px] font-semibold uppercase tracking-wider">Suggested Questions</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onSelectSuggestion(suggestion)}
            className="p-2.5 text-left bg-slate-950/70 border border-slate-800 hover:border-(--accent) rounded-xl text-[11px] text-slate-400 hover:text-white leading-normal transition-all duration-300 shadow-sm cursor-pointer"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
