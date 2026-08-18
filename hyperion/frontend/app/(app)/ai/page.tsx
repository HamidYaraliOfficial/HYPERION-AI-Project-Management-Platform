"use client";
import React, { useEffect, useRef, useState } from "react";
import { Sparkles, Send, Check, X as XIcon, TrendingUp, Users, FileText, GitBranch } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { AIMessage } from "@/lib/types/domain";
import { Avatar } from "@/components/ui/Avatar";
import { CURRENT_USER } from "@/lib/api/mockData";

const CAPABILITIES = [
  { icon: <TrendingUp size={16} />, title: "Deadline prediction", prompt: "What tasks might miss their deadline?" },
  { icon: <Users size={16} />, title: "Workload analysis", prompt: "Who has the most workload right now?" },
  { icon: <FileText size={16} />, title: "Project summary", prompt: "Summarize the HYPERION Core project" },
  { icon: <GitBranch size={16} />, title: "Dev activity", prompt: "Analyze development status based on Git activity" }
];

export default function AIPage() {
  const { t } = useI18n();
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [messages, busy]);

  async function send(text?: string) {
    const prompt = (text ?? input).trim();
    if (!prompt || busy) return;
    setMessages((m) => [...m, { id: `u${Date.now()}`, role: "user", content: prompt, createdAt: new Date().toISOString() }]);
    setInput("");
    setBusy(true);
    const reply = await api.askAI(prompt);
    setMessages((m) => [...m, reply]);
    setBusy(false);
  }

  function resolveAction(id: string, confirmed: boolean) {
    setMessages((m) => m.map((msg) => (msg.id === id && msg.actionPreview ? { ...msg, actionPreview: { ...msg.actionPreview, confirmed } } : msg)));
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4 animate-fade-in">
      <div className="flex items-center gap-2">
        <Sparkles size={20} className="text-accent" />
        <h1 className="text-xl font-semibold">{t("ai.title")}</h1>
      </div>

      {messages.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CAPABILITIES.map((c) => (
            <button key={c.title} onClick={() => send(c.prompt)} className="hy-card p-4 text-start hover:border-accent/40 transition-colors">
              <div className="flex items-center gap-2 text-accent mb-1.5">{c.icon}<span className="text-sm font-medium text-fg">{c.title}</span></div>
              <p className="text-xs text-fg-subtle">{c.prompt}</p>
            </button>
          ))}
        </div>
      )}

      <div ref={scrollRef} className="space-y-4 max-h-[52vh] overflow-y-auto">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            {m.role === "assistant" ? (
              <div className="h-8 w-8 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0"><Sparkles size={15} /></div>
            ) : (
              <Avatar user={CURRENT_USER} size={30} />
            )}
            <div className={`max-w-[80%] rounded-win px-3.5 py-2.5 text-sm ${m.role === "user" ? "bg-accent text-accent-fg" : "hy-card"}`}>
              <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
              {m.actionPreview && (
                <div className="mt-2.5 rounded-win-sm border border-accent/30 bg-accent/5 p-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent mb-1">{t("ai.actionPreview")}</p>
                  <p className="text-xs font-medium text-fg">{m.actionPreview.label}</p>
                  <p className="text-xs text-fg-subtle mt-0.5">{m.actionPreview.description}</p>
                  {m.actionPreview.confirmed === undefined && (
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => resolveAction(m.id, true)} className="hy-focus-ring flex items-center gap-1 rounded-win-sm bg-accent text-accent-fg text-xs font-medium px-2.5 py-1"><Check size={12} />{t("ai.approve")}</button>
                      <button onClick={() => resolveAction(m.id, false)} className="hy-focus-ring flex items-center gap-1 rounded-win-sm border border-border text-xs font-medium px-2.5 py-1"><XIcon size={12} />{t("ai.reject")}</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {busy && <div className="text-xs text-fg-subtle animate-pulse ps-10">{t("ai.thinking")}</div>}
      </div>

      <div className="flex items-center gap-2 rounded-win border border-border bg-bg-card px-3 py-2.5">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={t("ai.placeholder")}
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-fg-subtle"
        />
        <button onClick={() => send()} disabled={busy || !input.trim()} className="hy-focus-ring text-accent disabled:opacity-40"><Send size={17} /></button>
      </div>
    </div>
  );
}
