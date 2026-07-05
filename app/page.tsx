"use client";

import React, { useState, useEffect } from "react";
import PersonaSwitcher from "@/lib/components/PersonaSwitcher";
import StreamSimulator from "@/lib/components/StreamSimulator";
import ChatTerminal from "@/lib/components/ChatTerminal";
import SuggestionChips from "@/lib/components/SuggestionChips";
import ChatInput from "@/lib/components/ChatInput";
import { Message } from "@/lib/components/MessageItem";

export default function Home() {
  const [selectedPersona, setSelectedPersona] = useState<"hitesh" | "piyush">("hitesh");
  
  // Separate message histories for Hitesh and Piyush
  const [hiteshMessages, setHiteshMessages] = useState<Message[]>([
    {
      id: "init-hitesh",
      role: "assistant",
      text: "Dekho, welcome to the stream! Let's build something together today. Frontend, backend, system design, or whatever you want, ask me anything. Simple si baat hai, don't worry about the hype, let's understand concepts from first principles. Right?",
      timestamp: new Date(),
    },
  ]);

  const [piyushMessages, setPiyushMessages] = useState<Message[]>([
    {
      id: "init-piyush",
      role: "assistant",
      text: "Welcome back, guys! Excited to explain and review some cool engineering concepts today. Ask me anything about AI coding tools, Next.js, or dev setups. It's going to be pretty pretty amazing, okay? Let's dive in!",
      timestamp: new Date(),
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  // Active messages based on selected persona
  const activeMessages = selectedPersona === "hitesh" ? hiteshMessages : piyushMessages;

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isThinking) return;

    // Create user message
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      text,
      timestamp: new Date(),
    };

    // Update appropriate state
    if (selectedPersona === "hitesh") {
      setHiteshMessages((prev) => [...prev, userMsg]);
    } else {
      setPiyushMessages((prev) => [...prev, userMsg]);
    }

    setInputValue("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userQuestion: text,
          persona: selectedPersona,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const assistantMsg: Message = {
          id: `msg-${Date.now() + 1}`,
          role: "assistant",
          text: data.response,
          timestamp: new Date(),
        };

        if (selectedPersona === "hitesh") {
          setHiteshMessages((prev) => [...prev, assistantMsg]);
        } else {
          setPiyushMessages((prev) => [...prev, assistantMsg]);
        }
      } else {
        throw new Error(data.error || "Failed to fetch response");
      }
    } catch (error: any) {
      console.error("Error sending message:", error);
      const errorMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        text: `Error: ${error.message || "Could not connect to the persona. Please check your API configuration."}`,
        timestamp: new Date(),
      };

      if (selectedPersona === "hitesh") {
        setHiteshMessages((prev) => [...prev, errorMsg]);
      } else {
        setPiyushMessages((prev) => [...prev, errorMsg]);
      }
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <main className={`flex flex-col h-screen overflow-hidden theme-${selectedPersona}`}>
      {/* Top Header / Switcher */}
      <PersonaSwitcher
        selectedPersona={selectedPersona}
        setSelectedPersona={setSelectedPersona}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#070b12]">
        
        {/* Left Side: Live Stream Simulator (Full width on mobile, 35% on desktop) */}
        <div className="w-full md:w-[35%] lg:w-[30%] shrink-0 border-b md:border-b-0 border-slate-800/80">
          <StreamSimulator
            selectedPersona={selectedPersona}
            isThinking={isThinking}
          />
        </div>

        {/* Right Side: Chat Container (Full width on mobile, 65% on desktop) */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#0c101a]/50">
          
          {/* Scrollable Chat Area */}
          <ChatTerminal
            messages={activeMessages}
            selectedPersona={selectedPersona}
            isThinking={isThinking}
          />

          {/* Preset Suggestions */}
          <SuggestionChips
            selectedPersona={selectedPersona}
            onSelectSuggestion={(suggestion) => handleSendMessage(suggestion)}
          />

          {/* Text Input Area */}
          <ChatInput
            inputValue={inputValue}
            setInputValue={setInputValue}
            onSubmit={handleSendMessage}
            disabled={isThinking}
            selectedPersona={selectedPersona}
          />
        </div>
      </div>
    </main>
  );
}
