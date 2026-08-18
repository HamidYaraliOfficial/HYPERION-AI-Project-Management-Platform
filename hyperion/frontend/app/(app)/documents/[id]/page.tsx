"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Sparkles, ListChecks, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { DocPage, DocBlock } from "@/lib/types/domain";
import { Button } from "@/components/ui/Button";

export default function DocumentDetailPage() {
  const { t } = useI18n();
  const params = useParams<{ id: string }>();
  const [doc, setDoc] = useState<DocPage | null>(null);
  const [summary, setSummary] = useState<string | null>(null);

  useEffect(() => { api.getDoc(params.id).then(setDoc); }, [params.id]);

  if (!doc) return <div className="text-sm text-fg-subtle">{t("common.loading")}</div>;

  function updateBlock(id: string, content: string) {
    setDoc((d) => (d ? { ...d, blocks: d.blocks.map((b) => (b.id === id ? { ...b, content } : b)) } : d));
  }

  function toggleChecklist(id: string) {
    setDoc((d) => (d ? { ...d, blocks: d.blocks.map((b) => (b.id === id ? { ...b, checked: !b.checked } : b)) } : d));
  }

  function addBlock(type: DocBlock["type"]) {
    setDoc((d) => (d ? { ...d, blocks: [...d.blocks, { id: `b${Date.now()}`, type, content: "" }] } : d));
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{doc.icon}</span>
          <input
            defaultValue={doc.title}
            className="text-2xl font-bold bg-transparent outline-none hy-focus-ring rounded-win-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={() => setSummary("This document outlines the AI Project Manager's action-preview flow and defines two open follow-ups for permission-aware RAG retrieval.")}>
            <Sparkles size={14} />{t("docs.aiSummarize")}
          </Button>
          <Button size="sm" variant="secondary"><ListChecks size={14} />{t("docs.aiActionItems")}</Button>
        </div>
      </div>

      {summary && (
        <div className="rounded-win border border-accent/30 bg-accent/5 px-4 py-3 text-sm text-fg-muted flex gap-2">
          <Sparkles size={16} className="text-accent shrink-0 mt-0.5" />
          {summary}
        </div>
      )}

      <div className="space-y-2">
        {doc.blocks.map((block) => (
          <BlockEditor key={block.id} block={block} onChange={(v) => updateBlock(block.id, v)} onToggle={() => toggleChecklist(block.id)} />
        ))}
      </div>

      <div className="flex gap-2 pt-2">
        <Button size="sm" variant="ghost" onClick={() => addBlock("paragraph")}><Plus size={13} /> Text</Button>
        <Button size="sm" variant="ghost" onClick={() => addBlock("checklist")}><Plus size={13} /> Checklist</Button>
        <Button size="sm" variant="ghost" onClick={() => addBlock("heading")}><Plus size={13} /> Heading</Button>
      </div>
    </div>
  );
}

function BlockEditor({ block, onChange, onToggle }: { block: DocBlock; onChange: (v: string) => void; onToggle: () => void }) {
  if (block.type === "heading") {
    return (
      <input
        defaultValue={block.content}
        onBlur={(e) => onChange(e.target.value)}
        className="w-full text-lg font-semibold bg-transparent outline-none hy-focus-ring rounded-win-sm py-1"
        placeholder="Heading"
      />
    );
  }
  if (block.type === "checklist") {
    return (
      <label className="flex items-center gap-2 py-1">
        <input type="checkbox" checked={!!block.checked} onChange={onToggle} className="accent-accent" />
        <input
          defaultValue={block.content}
          onBlur={(e) => onChange(e.target.value)}
          className={`flex-1 bg-transparent outline-none hy-focus-ring rounded-win-sm text-sm ${block.checked ? "line-through text-fg-subtle" : ""}`}
        />
      </label>
    );
  }
  if (block.type === "code") {
    return (
      <textarea
        defaultValue={block.content}
        onBlur={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full font-mono text-xs bg-bg-elevated rounded-win p-3 outline-none hy-focus-ring"
      />
    );
  }
  return (
    <textarea
      defaultValue={block.content}
      onBlur={(e) => onChange(e.target.value)}
      rows={2}
      className="w-full text-sm leading-relaxed bg-transparent outline-none hy-focus-ring rounded-win-sm resize-none py-1"
      placeholder="Type text…"
    />
  );
}
