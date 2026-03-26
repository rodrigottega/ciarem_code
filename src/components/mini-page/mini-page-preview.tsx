"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Home,
  Building2,
  MessageCircle,
  Send,
  Bot,
  BadgeCheck,
  BedDouble,
  Bath,
  Ruler,
} from "lucide-react";

type Tab = "home" | "properties" | "chat";

interface ChatMsg {
  id: string;
  role: "user" | "ai";
  content: string;
}

const QUICK_REPLIES = [
  "Show me properties",
  "Schedule a visit",
  "I have questions",
];

const CANNED: Record<string, string> = {
  properties:
    "Here are some of our top listings:\n\n1. 1420 Brickell Bay Dr — $485,000 (2bd/2ba)\n2. 4731 Pine Tree Dr — $1,250,000 (5bd/4ba)\n3. 1643 Brickell Ave PH-4 — $810,000 (3bd/3ba)\n\nWould you like details on any of these?",
  schedule:
    "I'd love to set that up! We have availability this week on Wednesday at 2 PM or Thursday at 11 AM. Which works best for you?",
  questions:
    "Of course! I can help with pricing, neighborhoods, financing options, or anything else. What would you like to know?",
  default:
    "Thanks for your interest! Could you tell me a bit more about what you're looking for? For example, your budget range, preferred area, or number of bedrooms.",
};

function pickResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("propert") || lower.includes("listing")) return CANNED.properties;
  if (lower.includes("schedule") || lower.includes("visit") || lower.includes("tour"))
    return CANNED.schedule;
  if (lower.includes("question")) return CANNED.questions;
  return CANNED.default;
}

export default function MiniPagePreview({ theme }: { theme?: "light" | "dark" }) {
  const { userProfile, properties } = useApp();
  const resolvedTheme = theme ?? userProfile.miniPageTheme;
  const isDark = resolvedTheme === "dark";

  const [tab, setTab] = useState<Tab>("home");
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    {
      id: "ai-0",
      role: "ai",
      content: `Hi! I'm the AI assistant for ${userProfile.displayName}. How can I help you find your perfect property?`,
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const featured = properties.filter((p) => p.featured);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: ChatMsg = { id: `user-${Date.now()}`, role: "user", content: text.trim() };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: ChatMsg = {
        id: `ai-${Date.now()}`,
        role: "ai",
        content: pickResponse(text),
      };
      setChatMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  }

  // ---------- Sub-views ----------

  const HomeTab = (
    <div className="flex flex-col gap-5 p-4 pb-20">
      {/* Profile header */}
      <div className="flex flex-col items-center text-center gap-2 pt-4">
        <Avatar className="h-16 w-16">
          {userProfile.logoUrl && <AvatarImage src={userProfile.logoUrl} />}
          <AvatarFallback className={cn("text-lg font-semibold", isDark ? "bg-zinc-800 text-white" : "bg-primary/10 text-primary")}>
            CM
          </AvatarFallback>
        </Avatar>
        <div className="flex items-center gap-1.5">
          <h2 className="text-lg font-semibold">{userProfile.displayName}</h2>
          <BadgeCheck className="h-4 w-4 text-blue-500" />
        </div>
        <p className={cn("text-xs", isDark ? "text-zinc-400" : "text-muted-foreground")}>
          {userProfile.headline}
        </p>
      </div>

      {/* Trust indicators */}
      <div className="flex justify-center gap-2 flex-wrap">
        {["150+ Sold", "4.9\u2605 Rating", "12 Yrs Exp."].map((t) => (
          <span
            key={t}
            className={cn(
              "text-[10px] px-2 py-0.5 rounded-full font-medium",
              isDark ? "bg-zinc-800 text-zinc-300" : "bg-muted text-muted-foreground"
            )}
          >
            {t}
          </span>
        ))}
      </div>

      {/* CTA */}
      <Button
        className="w-full"
        size="sm"
        onClick={() => setTab("chat")}
      >
        <MessageCircle className="h-4 w-4 mr-2" />
        Chat with AI Assistant
      </Button>

      {/* Featured Properties */}
      <div>
        <h3 className="text-sm font-semibold mb-3">Featured Properties</h3>
        <div className="flex flex-col gap-3">
          {featured.slice(0, 3).map((p) => (
            <div
              key={p.id}
              className={cn(
                "rounded-lg overflow-hidden border",
                isDark ? "border-zinc-800 bg-zinc-900" : "border-border bg-card"
              )}
            >
              <div className={cn("h-28 flex items-center justify-center", isDark ? "bg-zinc-800" : "bg-muted")}>
                <img
                  src={p.image}
                  alt={p.address}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-2.5">
                <p className="text-sm font-semibold">{formatCurrency(p.price)}</p>
                <p className={cn("text-xs truncate", isDark ? "text-zinc-400" : "text-muted-foreground")}>
                  {p.address}, {p.city}
                </p>
                <div className="flex gap-2 mt-1.5">
                  <span className="flex items-center gap-0.5 text-[10px]">
                    <BedDouble className="h-3 w-3" /> {p.bedrooms}
                  </span>
                  <span className="flex items-center gap-0.5 text-[10px]">
                    <Bath className="h-3 w-3" /> {p.bathrooms}
                  </span>
                  <span className="flex items-center gap-0.5 text-[10px]">
                    <Ruler className="h-3 w-3" /> {p.sqMeters}m&sup2;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PropertiesTab = (
    <div className="flex flex-col gap-3 p-4 pb-20">
      <h3 className="text-sm font-semibold">All Properties</h3>
      {properties
        .filter((p) => p.status === "available")
        .map((p) => (
          <div
            key={p.id}
            className={cn(
              "flex gap-3 rounded-lg border p-2",
              isDark ? "border-zinc-800 bg-zinc-900" : "border-border bg-card"
            )}
          >
            <div
              className={cn(
                "h-20 w-20 rounded-md flex-shrink-0 overflow-hidden flex items-center justify-center",
                isDark ? "bg-zinc-800" : "bg-muted"
              )}
            >
              <img src={p.image} alt={p.address} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <p className="text-sm font-semibold">{formatCurrency(p.price)}</p>
              <p className={cn("text-xs truncate", isDark ? "text-zinc-400" : "text-muted-foreground")}>
                {p.address}, {p.city}
              </p>
              <div className="flex gap-2 mt-1">
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  {p.bedrooms}bd
                </Badge>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  {p.bathrooms}ba
                </Badge>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  {p.sqMeters}m&sup2;
                </Badge>
              </div>
            </div>
          </div>
        ))}
    </div>
  );

  const ChatTab = (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div
        className={cn(
          "flex items-center gap-2 px-4 py-2.5 border-b",
          isDark ? "border-zinc-800" : "border-border"
        )}
      >
        <Bot className="h-5 w-5 text-primary" />
        <span className="text-sm font-semibold">AI Assistant</span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 pb-2">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[80%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line",
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : isDark
                    ? "bg-zinc-800 text-zinc-100"
                    : "bg-muted text-foreground"
              )}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div
              className={cn(
                "rounded-xl px-4 py-2 flex gap-1 items-center",
                isDark ? "bg-zinc-800" : "bg-muted"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        {/* Quick replies - show only when there's just the initial message */}
        {chatMessages.length === 1 && !isTyping && (
          <div className="flex flex-wrap gap-2 pt-1">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                onClick={() => sendMessage(qr)}
                className={cn(
                  "text-[11px] px-3 py-1.5 rounded-full border transition-colors",
                  isDark
                    ? "border-zinc-700 text-zinc-200 hover:bg-zinc-800"
                    : "border-border text-foreground hover:bg-muted"
                )}
              >
                {qr}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input area */}
      <div
        className={cn(
          "flex items-center gap-2 p-3 border-t",
          isDark ? "border-zinc-800" : "border-border"
        )}
      >
        <Input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage(chatInput);
          }}
          placeholder="Type a message..."
          className={cn("text-xs h-8 flex-1", isDark ? "bg-zinc-900 border-zinc-700" : "")}
        />
        <Button
          size="icon"
          className="h-8 w-8 shrink-0"
          onClick={() => sendMessage(chatInput)}
          disabled={!chatInput.trim()}
        >
          <Send className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );

  // ---------- Render ----------

  return (
    <div
      className={cn(
        "flex flex-col h-full w-full text-sm relative",
        isDark ? "bg-zinc-950 text-white" : "bg-white text-foreground"
      )}
    >
      {/* Content area */}
      <div className="flex-1 overflow-y-auto">
        {tab === "home" && HomeTab}
        {tab === "properties" && PropertiesTab}
        {tab === "chat" && (
          <div className="h-full flex flex-col">{ChatTab}</div>
        )}
      </div>

      {/* Bottom navigation */}
      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 flex border-t",
          isDark ? "bg-zinc-950 border-zinc-800" : "bg-white border-border"
        )}
      >
        {([
          { key: "home" as Tab, icon: Home, label: "Home" },
          { key: "properties" as Tab, icon: Building2, label: "Properties" },
          { key: "chat" as Tab, icon: MessageCircle, label: "Chat" },
        ]).map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "flex-1 flex flex-col items-center gap-0.5 py-2 transition-colors",
              tab === key
                ? "text-primary"
                : isDark
                  ? "text-zinc-500"
                  : "text-muted-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
