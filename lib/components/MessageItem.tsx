"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Copy, Check, Terminal, User } from "lucide-react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

interface MessageItemProps {
  message: Message;
  selectedPersona: "hitesh" | "piyush";
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs text-slate-300">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
        <span className="flex items-center gap-1.5">
          <Terminal size={12} className="text-(--accent)" />
          {language || "code"}
        </span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1 hover:text-white transition-colors duration-200 cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function TextParagraph({ text }: { text: string }) {
  const renderInlineCode = (paragraph: string) => {
    const parts = [];
    const regex = /`([^`]+)`/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(paragraph)) !== null) {
      const before = paragraph.substring(lastIndex, match.index);
      if (before) parts.push(before);
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-(--accent) font-medium"
        >
          {match[1]}
        </code>
      );
      lastIndex = regex.lastIndex;
    }

    const after = paragraph.substring(lastIndex);
    if (after) parts.push(after);

    return parts.length > 0 ? parts : paragraph;
  };

  return (
    <div className="space-y-2">
      {text.split("\n").map((para, idx) => {
        if (!para.trim()) return null;
        return (
          <p key={idx} className="text-sm text-slate-300 leading-relaxed font-normal">
            {renderInlineCode(para)}
          </p>
        );
      })}
    </div>
  );
}

export default function MessageItem({ message, selectedPersona }: MessageItemProps) {
  const isUser = message.role === "user";
  const avatarSrc = selectedPersona === "hitesh" ? "/hitesh_avatar.png" : "/piyush_avatar.png";
  const teacherName = selectedPersona === "hitesh" ? "Hitesh Sir" : "Piyush Sir";

  const parseMessageText = (text: string) => {
    const parts: Array<{ type: "text"; content: string } | { type: "code"; language: string; content: string }> = [];
    const regex = /```(\w*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const textBefore = text.substring(lastIndex, match.index);
      if (textBefore) {
        parts.push({ type: "text", content: textBefore });
      }
      parts.push({
        type: "code",
        language: match[1] || "code",
        content: match[2].trim(),
      });
      lastIndex = regex.lastIndex;
    }

    const textAfter = text.substring(lastIndex);
    if (textAfter) {
      parts.push({ type: "text", content: textAfter });
    }

    if (parts.length === 0) {
      parts.push({ type: "text", content: text });
    }

    return parts;
  };

  const parsedContent = parseMessageText(message.text);

  return (
    <div className={`flex gap-4 w-full ${isUser ? "justify-end" : "justify-start"}`}>
      {/* Avatar (Left side, only for Assistant) */}
      {!isUser && (
        <div className="relative w-8 h-8 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shrink-0">
          <Image src={avatarSrc} alt={teacherName} fill className="object-cover" />
        </div>
      )}

      {/* Message Box */}
      <div className="flex flex-col max-w-[85%] sm:max-w-[75%] gap-1">
        {/* Name Tag */}
        <div className={`text-[10px] font-semibold tracking-wide uppercase text-slate-500 px-1 ${isUser ? "text-right" : "text-left"}`}>
          {isUser ? "You" : teacherName}
        </div>

        {/* Content Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl border transition-colors duration-300 ${
            isUser
              ? "bg-[#0b1320] border-slate-800 text-white rounded-tr-none"
              : "bg-[#090d16]/40 border-slate-800/80 text-slate-100 rounded-tl-none"
          }`}
        >
          {parsedContent.map((chunk, idx) =>
            chunk.type === "code" ? (
              <CodeBlock key={idx} language={chunk.language} code={chunk.content} />
            ) : (
              <TextParagraph key={idx} text={chunk.content} />
            )
          )}
        </div>
      </div>

      {/* Avatar (Right side, only for User) */}
      {isUser && (
        <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-slate-400">
          <User size={14} />
        </div>
      )}
    </div>
  );
}
