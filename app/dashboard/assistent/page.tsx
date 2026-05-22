"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, Loader2, RefreshCw, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ChatMessage } from "@/types";

const QUICK_QUESTIONS = [
  "Mijn kraan druppelt — wat kan ik zelf doen?",
  "Hoe verhelp ik een verstopte afvoer?",
  "CV ketel maakt lawaai — oorzaak?",
  "Zekering springt steeds — wat doe ik?",
  "Hoe verwijder ik een hardnekkige kalk­aanslag?",
];

export default function AssistentPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hallo! Ik ben Vak-AI van ThuisService. 👋\n\nBeschrijf uw probleem en ik help u om het zelf op te lossen — of ik verbind u door met een gecertificeerde vakman als dat nodig is.\n\nU kunt ook een foto uploaden van het probleem.",
      timestamp: new Date().toISOString(),
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const content = text || input;
    if (!content.trim() || loading) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content, timestamp: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    if (!text) setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { id: Date.now().toString(), role: "assistant", content: data.content, timestamp: new Date().toISOString() }]);
    } catch {
      setMessages((m) => [...m, { id: "err", role: "assistant", content: "Sorry, er is een fout opgetreden.", timestamp: new Date().toISOString() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-[#003DA5] flex items-center justify-center">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-[#1A1A2E]">Vak-AI Assistent</h1>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Online — gratis probleemoplossing
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setMessages([messages[0]])} className="gap-1.5 text-[#6B7280]">
          <RefreshCw className="h-4 w-4" /> Opnieuw starten
        </Button>
      </div>

      {/* Info banner */}
      <div className="bg-[#003DA5]/5 border border-[#003DA5]/20 rounded-lg p-3 mb-4 flex items-start gap-3">
        <span className="text-lg shrink-0">💡</span>
        <div className="text-xs text-[#003DA5]">
          <strong>Vak-AI helpt u eerst zelf het probleem op te lossen</strong> — zodat u geen vakman hoeft te boeken.
          Als zelf-oplossen niet lukt, verbindt Vak-AI u direct door met een gecertificeerde vakman.
        </div>
      </div>

      {/* Quick questions */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
        {QUICK_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            className="shrink-0 text-xs bg-white border border-[#E8E4DC] rounded-full px-3 py-1.5 text-[#1A1A2E] hover:border-[#003DA5] hover:text-[#003DA5] transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div className="dutch-card flex flex-col" style={{ height: "calc(100vh - 360px)", minHeight: "400px" }}>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="h-7 w-7 rounded-full bg-[#003DA5] flex items-center justify-center shrink-0 mr-2 mt-1">
                  <Bot className="h-4 w-4 text-white" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                msg.role === "user"
                  ? "bg-[#003DA5] text-white rounded-tr-sm"
                  : "bg-[#F5F3EF] text-[#1A1A2E] rounded-tl-sm border border-[#E8E4DC]"
              }`}>
                {msg.content.split("\n").map((line, i) => (
                  <p key={i} className={i > 0 ? "mt-1.5" : ""}>{line}</p>
                ))}
                {msg.role === "assistant" && msg.content.includes("vakman") && (
                  <a href="/boek/loodgieterwerk" className="inline-flex items-center gap-1 mt-2 text-[#003DA5] text-xs font-semibold underline">
                    <ExternalLink className="h-3 w-3" /> Vakman boeken
                  </a>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="h-7 w-7 rounded-full bg-[#003DA5] flex items-center justify-center shrink-0 mr-2 mt-1">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-[#F5F3EF] border border-[#E8E4DC] rounded-2xl rounded-tl-sm px-4 py-2.5">
                <Loader2 className="h-4 w-4 text-[#003DA5] animate-spin" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="p-3 border-t border-[#E8E4DC] flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Beschrijf uw probleem of stel een vraag..."
            className="flex-1"
          />
          <Button size="icon" onClick={() => sendMessage()} disabled={loading || !input.trim()} className="h-10 w-10 shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </main>
  );
}
