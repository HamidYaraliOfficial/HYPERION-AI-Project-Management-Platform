"use client";
import React, { useEffect, useRef, useState } from "react";
import { Hash, Lock, Send, Pin } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { ChatChannel, ChatMessage } from "@/lib/types/domain";
import { useAppStore } from "@/lib/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { USERS, CURRENT_USER } from "@/lib/api/mockData";

export default function ChatPage() {
  const { t } = useI18n();
  const [channels, setChannels] = useState<ChatChannel[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const activeChannelId = useAppStore((s) => s.activeChannelId);
  const setActiveChannelId = useAppStore((s) => s.setActiveChannelId);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { api.listChannels().then(setChannels); }, []);
  useEffect(() => { api.listMessages(activeChannelId).then(setMessages); }, [activeChannelId]);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight }); }, [messages]);

  const channel = channels.find((c) => c.id === activeChannelId);

  async function send() {
    if (!draft.trim()) return;
    const msg = await api.sendMessage(activeChannelId, CURRENT_USER.id, draft);
    setMessages((m) => [...m, msg]);
    setDraft("");
  }

  return (
    <div className="flex h-[calc(100vh-7.5rem)] -mx-4 md:-mx-6 -mb-5 gap-0 hy-card rounded-none border-x-0 border-b-0 sm:rounded-win sm:border">
      <div className="w-60 shrink-0 border-e border-border overflow-y-auto py-3 hidden sm:block">
        <p className="px-3 text-[11px] font-semibold text-fg-subtle uppercase tracking-wide mb-1">{t("chat.channels")}</p>
        {channels.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveChannelId(c.id)}
            className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm text-start ${activeChannelId === c.id ? "bg-accent/12 text-accent font-medium" : "text-fg-muted hover:bg-bg-elevated"}`}
          >
            {c.isPrivate ? <Lock size={13} /> : <Hash size={13} />}
            {c.name}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        {channel && (
          <div className="h-12 flex items-center px-4 border-b border-border shrink-0">
            <Hash size={15} className="text-fg-subtle me-1.5" />
            <span className="font-semibold text-sm">{channel.name}</span>
            <span className="text-xs text-fg-subtle ms-3 truncate hidden md:inline">{channel.topic}</span>
            <Pin size={14} className="text-fg-subtle ms-auto" />
          </div>
        )}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
          {messages.map((m) => {
            const author = USERS.find((u) => u.id === m.authorId);
            return (
              <div key={m.id} className="flex gap-2.5">
                <Avatar user={author} size={30} />
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold">{author?.name}</span>
                    <span className="text-[11px] text-fg-subtle">{new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                  <p className="text-sm text-fg-muted mt-0.5">{m.body}</p>
                  {Object.keys(m.reactions).length > 0 && (
                    <div className="flex gap-1 mt-1.5">
                      {Object.entries(m.reactions).map(([emoji, uids]) => (
                        <span key={emoji} className="text-xs bg-bg-elevated border border-border rounded-full px-1.5 py-0.5">{emoji} {uids.length}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="p-3 border-t border-border shrink-0">
          <div className="flex items-center gap-2 rounded-win border border-border bg-bg-card px-3 py-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={t("chat.newMessage", { channel: channel?.name ?? "" })}
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-fg-subtle"
            />
            <button onClick={send} className="hy-focus-ring text-accent"><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
