"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, Send, Check, X as XIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useAppStore } from "@/lib/store/useAppStore";
import { api } from "@/lib/api/client";
import type { AIMessage } from "@/lib/types/domain";
import { Avatar } from "@/components/ui/Avatar";
import { CURRENT_USER } from "@/lib/api/mockData";

const SUGGESTED = [
  "What tasks might miss their deadline?",
  "Who has the most workload right now?",
  "Summarize the HYPERION Core project",
  "What should I pick for the next sprint?"
];

export function AIAssistantPanel() {
  const { t } = useI18n();
  const open = useAppStore((s) => s.aiPanelOpen);
  const setOpen = useAppStore((s) => s.setAiPanelOpen);
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text?: string) {
    const prompt = (text ?? input).trim();
    if (!prompt || busy) return;
    const userMsg: AIMessage = { id: `u${Date.now()}`, role: "user", content: prompt, createdAt: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setBusy(true);
    const reply = await api.askAI(prompt);
    setMessages((m) => [...m, reply]);
    setBusy(false);
  }

  function resolveAction(id: string, confirmed: boolean) {
    setMessages((m) =>
      m.map((msg) =>
        msg.id === id && msg.actionPreview ? { ...msg, actionPreview: { ...msg.actionPreview, confirmed } } : msg
      )
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/30 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            className="hy-mica fixed inset-y-0 end-0 z-50 w-full max-w-md border-s border-border flex flex-col shadow-win-flyout"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex items-center gap-2 h-14 px-4 border-b border-border shrink-0">
              <Sparkles size={18} className="text-accent" />
              <h2 className="font-semibold text-sm flex-1">{t("ai.title")}</h2>
              <button onClick={() => setOpen(false)} className="hy-focus-ring rounded-win-sm p-1.5 text-fg-subtle hover:bg-bg-elevated">
                <X size={16} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.length === 0 && (
                <div>
                  <p className="text-sm text-fg-muted mb-3">{t("ai.suggestedPrompts")}</p>
                  <div className="grid gap-2">
                    {SUGGESTED.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="hy-focus-ring text-start text-sm rounded-win border border-border bg-bg-card px-3 py-2 hover:border-accent/50 hover:bg-accent/5"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div key={m.id} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  {m.role === "assistant" ? (
                    <div className="h-7 w-7 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
                      <Sparkles size={14} />
                    </div>
                  ) : (
                    <Avatar user={CURRENT_USER} size={28} />
                  )}
                  <div className={`max-w-[80%] rounded-win px-3 py-2 text-sm ${m.role === "user" ? "bg-accent text-accent-fg" : "bg-bg-card border border-border"}`}>
                    <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                    {m.actionPreview && (
                      <div className="mt-2.5 rounded-win-sm border border-accent/30 bg-accent/5 p-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-accent mb-1">{t("ai.actionPreview")}</p>
                        <p className="text-xs font-medium text-fg">{m.actionPreview.label}</p>
                        <p className="text-xs text-fg-subtle mt-0.5">{m.actionPreview.description}</p>
                        {m.actionPreview.confirmed === undefined && (
                          <div className="flex gap-2 mt-2">
                            <button onClick={() => resolveAction(m.id, true)} className="hy-focus-ring flex items-center gap-1 rounded-win-sm bg-accent text-accent-fg text-xs font-medium px-2.5 py-1">
                              <Check size={12} /> {t("ai.approve")}
                            </button>
                            <button onClick={() => resolveAction(m.id, false)} className="hy-focus-ring flex items-center gap-1 rounded-win-sm border border-border text-xs font-medium px-2.5 py-1">
                              <XIcon size={12} /> {t("ai.reject")}
                            </button>
                          </div>
                        )}
                        {m.actionPreview.confirmed === true && <p className="text-xs text-success mt-2">✓ Applied</p>}
                        {m.actionPreview.confirmed === false && <p className="text-xs text-fg-subtle mt-2">Dismissed</p>}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {busy && (
                <div className="flex gap-2.5">
                  <div className="h-7 w-7 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <Sparkles size={14} />
                  </div>
                  <div className="rounded-win px-3 py-2 text-sm bg-bg-card border border-border text-fg-subtle animate-pulse">
                    {t("ai.thinking")}
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 border-t border-border shrink-0">
              <div className="flex items-center gap-2 rounded-win border border-border bg-bg-card px-3 py-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder={t("ai.placeholder")}
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-fg-subtle"
                />
                <button onClick={() => send()} disabled={busy || !input.trim()} className="hy-focus-ring text-accent disabled:opacity-40">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
