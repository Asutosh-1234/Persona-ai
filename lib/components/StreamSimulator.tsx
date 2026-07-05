"use client";

import React from "react";
import Image from "next/image";
import { Radio, Mic, Star, Sparkles } from "lucide-react";

interface StreamSimulatorProps {
  selectedPersona: "hitesh" | "piyush";
  isThinking: boolean;
}

export default function StreamSimulator({
  selectedPersona,
  isThinking,
}: StreamSimulatorProps) {
  const details = {
    hitesh: {
      name: "Hitesh Choudhary",
      role: "Lead Tech Educator",
      avatar: "/hitesh_avatar.jpg",
      philosophy: "Learn by building real-world projects step-by-step from first principles. Practice over theory.",
      vocabulary: ["Dekho...", "Simple si baat hai...", "Let's build this together", "Production mein aisa nahi karte", "Right?"],
      metrics: [
        { label: "Practical Focus", value: 98 },
        { label: "Hype Skepticism", value: 85 },
        { label: "Hinglish Flow", value: 92 },
      ],
      streamTag: "SYSTEM_ACTIVE"
    },
    piyush: {
      name: "Piyush Garg",
      role: "Hands-on AI Engineer",
      avatar: "/piyush_avatar.jpg",
      philosophy: "Enthusiastic building with AI coding assistants. Demystify modern tech with live, unfiltered walk-throughs.",
      vocabulary: ["Right?", "Okay?", "Basically...", "Bare minimum...", "Just like me", "Pretty pretty amazing"],
      metrics: [
        { label: "Hands-on Demos", value: 95 },
        { label: "Tech Enthusiasm", value: 96 },
        { label: "Live Reviews", value: 90 },
      ],
      streamTag: "ENGINE_RUNNING"
    },
  }[selectedPersona];

  return (
    <div className="flex flex-col h-full bg-[#090d16] border-r border-slate-800/80 text-slate-300">
      {/* Video Stream Frame Simulator */}
      <div className="p-4 shrink-0">
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/70 group glow-accent transition-all duration-300">
          
          {/* Avatar Image */}
          <div className="absolute inset-0 flex items-center justify-center bg-linear-to-t from-slate-950 via-transparent to-transparent">
            <Image
              src={details.avatar}
              alt={details.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
              loading="eager"
            />
          </div>

          {/* Livestream Overlay Elements */}
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold rounded-full uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </span>
            <span className="px-2 py-1 bg-slate-900/80 border border-slate-700/40 text-slate-300 text-[9px] font-mono rounded-md tracking-wider">
              {details.streamTag}
            </span>
          </div>

          <div className="absolute top-3 right-3">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/80 border border-slate-800 text-[10px] text-slate-400 font-mono rounded-md">
              1080p 60fps
            </span>
          </div>

          {/* Waveform visualizer container */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 bg-slate-900/80 border border-slate-800/80 backdrop-blur-md rounded-xl">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-slate-800/50 flex items-center justify-center text-(--accent)">
                <Mic size={12} className={isThinking ? "animate-bounce" : ""} />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-white tracking-wide">{details.name}</p>
                <p className="text-[8px] text-slate-400 font-medium uppercase tracking-wider">
                  {isThinking ? "Thinking & Explaining..." : "Listening..."}
                </p>
              </div>
            </div>

            {/* Simulated bouncing audio waves */}
            <div className="flex items-end gap-0.5 h-6">
              <span className={`w-1 bg-(--accent) rounded-full origin-bottom transition-all ${isThinking ? "animate-wave-1 h-4" : "h-1.5"}`} />
              <span className={`w-1 bg-(--accent) rounded-full origin-bottom transition-all ${isThinking ? "animate-wave-2 h-6" : "h-1"}`} />
              <span className={`w-1 bg-(--accent) rounded-full origin-bottom transition-all ${isThinking ? "animate-wave-3 h-5" : "h-2"}`} />
              <span className={`w-1 bg-(--accent) rounded-full origin-bottom transition-all ${isThinking ? "animate-wave-4 h-3" : "h-1.5"}`} />
              <span className={`w-1 bg-(--accent) rounded-full origin-bottom transition-all ${isThinking ? "animate-wave-5 h-5" : "h-1"}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Info Cards Section */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
        {/* Biography & Philosophy */}
        <div className="p-4 bg-[#0d1323] border border-slate-800/50 rounded-2xl">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={14} className="text-(--accent)" />
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider">Teaching Philosophy</h2>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            {details.philosophy}
          </p>
        </div>

        {/* Vocabulary Cheatsheet */}
        <div className="p-4 bg-[#0d1323] border border-slate-800/50 rounded-2xl">
          <div className="flex items-center gap-1.5 mb-3">
            <Radio size={14} className="text-(--accent)" />
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider">Catchphrases</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {details.vocabulary.map((phrase, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-slate-950 border border-slate-800/80 rounded-lg text-[10px] text-slate-300 font-medium hover:border-(--accent) hover:text-white transition-all duration-300"
              >
                &ldquo;{phrase}&rdquo;
              </span>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="p-4 bg-[#0d1323] border border-slate-800/50 rounded-2xl">
          <div className="flex items-center gap-1.5 mb-3.5">
            <Star size={14} className="text-(--accent)" />
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider">Persona Metrics</h2>
          </div>
          <div className="space-y-3">
            {details.metrics.map((metric, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-[10px] font-medium">
                  <span className="text-slate-400">{metric.label}</span>
                  <span className="text-white">{metric.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${metric.value}%`,
                      backgroundColor: "var(--accent)",
                      boxShadow: "0 0 8px rgba(var(--accent-rgb), 0.5)"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
