"use client";

import React, { useRef, useEffect } from "react";
import { SendHorizontal } from "lucide-react";

interface ChatInputProps {
  inputValue: string;
  setInputValue: (val: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  selectedPersona: "hitesh" | "piyush";
}

export default function ChatInput({
  inputValue,
  setInputValue,
  onSubmit,
  disabled,
  selectedPersona,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize height of textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [inputValue]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (inputValue.trim() && !disabled) {
        onSubmit();
      }
    }
  };

  const placeholderText = selectedPersona === "hitesh"
    ? "Ask Hitesh Sir... (e.g. explain a concept step-by-step)"
    : "Ask Piyush Sir... (e.g. review a tool or framework)";

  return (
    <div className="p-4 bg-[#0d131f] border-t border-slate-800/80 flex items-end gap-3 shrink-0">
      <div className="flex-1 relative bg-slate-950/80 border border-slate-800 rounded-xl focus-within:border-(--accent) focus-within:ring-1 focus-within:ring-(--accent) transition-all duration-300">
        <textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholderText}
          disabled={disabled}
          rows={1}
          className="w-full pl-4 pr-12 py-3 bg-transparent text-slate-100 text-sm focus:outline-none resize-none min-h-[44px] max-h-[120px] scrollbar-thin placeholder-slate-500 font-normal leading-relaxed"
        />
        <div className="absolute right-3 bottom-2.5 text-[10px] text-slate-500 font-mono hidden md:block">
          Enter to send
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={disabled || !inputValue.trim()}
        className={`p-3 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md ${
          disabled || !inputValue.trim()
            ? "bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed"
            : "bg-(--accent) hover:bg-(--accent-hover) text-black cursor-pointer transform hover:scale-[1.02] active:scale-95"
        }`}
        style={{
          boxShadow: !disabled && inputValue.trim() ? "0 0 15px rgba(var(--accent-rgb), 0.3)" : "none"
        }}
      >
        <SendHorizontal size={16} />
      </button>
    </div>
  );
}
