"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

export function VakAIWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hallo! Ik ben Vak-AI, uw slimme assistent van ThuisService. 👋\n\nHeeft u een probleem thuis? Beschrijf het en ik help u — misschien kunt u het zelf oplossen, zodat u geen vakman hoeft te boeken!",
      timestamp: new Date().toISOString(),
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { id: Date.now().toString(), role: "assistant", content: data.content, timestamp: new Date().toISOString() },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { id: "err", role: "assistant", content: "Sorry, er is een fout opgetreden. Probeer het opnieuw.", timestamp: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#003DA5] text-white shadow-[0_4px_16px_rgba(0,61,165,0.4)] flex items-center justify-center hover:bg-[#002d7a] transition-colors",
          open && "hidden"
        )}
        aria-label="Open Vak-AI"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#E8630A] text-white text-[9px] font-bold flex items-center justify-center">AI</span>
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] max-h-[560px] bg-white rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-[#E8E4DC] flex flex-col animate-fade-up">
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b border-[#E8E4DC] bg-[#003DA5] rounded-t-xl">
            <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-white text-sm">Vak-AI</p>
              <p className="text-xs text-white/70">Gratis probleemoplossing</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
            {messages.map((msg) => (
              <div key={msg.id} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-3 py-2 text-sm",
                    msg.role === "user"
                      ? "bg-[#003DA5] text-white rounded-tr-sm"
                      : "bg-[#F5F3EF] text-[#1A1A2E] rounded-tl-sm border border-[#E8E4DC]"
                  )}
                >
                  {msg.content.split("\n").map((line, i) => (
                    <p key={i} className={i > 0 ? "mt-1" : ""}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#F5F3EF] border border-[#E8E4DC] rounded-2xl rounded-tl-sm px-3 py-2">
                  <Loader2 className="h-4 w-4 text-[#003DA5] animate-spin" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-[#E8E4DC] flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Beschrijf uw probleem..."
              className="flex-1 text-sm"
            />
            <Button size="icon" onClick={sendMessage} disabled={loading || !input.trim()} className="shrink-0 h-9 w-9">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
