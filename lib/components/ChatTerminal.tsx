"use client";

import React, { useEffect, useRef } from "react";
import MessageItem, { Message } from "./MessageItem";
import { Terminal } from "lucide-react";

interface ChatTerminalProps {
  messages: Message[];
  selectedPersona: "hitesh" | "piyush";
  isThinking: boolean;
}

export default function ChatTerminal({
  messages,
  selectedPersona,
  isThinking,
}: ChatTerminalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const teacherName = selectedPersona === "hitesh" ? "Hitesh Choudhary" : "Piyush Garg";

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center justify-center text-(--accent) glow-accent transition-colors duration-300">
            <Terminal size={20} />
          </div>
          <div className="max-w-md">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-1">
              Ask {teacherName} Anything
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ask a question about web development, AI coding assistants, production design, or tech hype. The response will adapt to their signature voice.
            </p>
          </div>
        </div>
      ) : (
        messages.map((msg) => (
          <MessageItem
            key={msg.id}
            message={msg}
            selectedPersona={selectedPersona}
          />
        ))
      )}

      {/* Floating typing status */}
      {isThinking && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800/80 w-fit text-[10px] text-slate-400 font-medium">
          <span className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-(--accent) animate-bounce" style={{ animationDuration: "1s" }} />
            <span className="w-1.5 h-1.5 rounded-full bg-(--accent) animate-bounce [animation-delay:0.2s]" style={{ animationDuration: "1s" }} />
            <span className="w-1.5 h-1.5 rounded-full bg-(--accent) animate-bounce [animation-delay:0.4s]" style={{ animationDuration: "1s" }} />
          </span>
          {teacherName} is explaining...
        </div>
      )}

      <div ref={scrollRef} />
    </div>
  );
}
