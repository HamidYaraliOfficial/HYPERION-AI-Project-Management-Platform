"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Star, FileText } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { DocPage } from "@/lib/types/domain";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { USERS } from "@/lib/api/mockData";

export default function DocumentsPage() {
  const { t } = useI18n();
  const [docs, setDocs] = useState<DocPage[]>([]);

  useEffect(() => { api.listDocs().then(setDocs); }, []);

  const favorites = docs.filter((d) => d.favorite);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("docs.title")}</h1>
        <Button variant="primary"><Plus size={15} />{t("docs.newPage")}</Button>
      </div>

      {favorites.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-fg-subtle mb-2 flex items-center gap-1"><Star size={12} /> {t("docs.favorites")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {favorites.map((d) => <DocCard key={d.id} doc={d} />)}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold text-fg-subtle mb-2">{t("docs.title")}</p>
        <Card className="divide-y divide-border-subtle p-0">
          {docs.map((d) => {
            const author = USERS.find((u) => u.id === d.authorId);
            return (
              <Link key={d.id} href={`/documents/${d.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-bg-elevated transition-colors">
                <span className="text-lg">{d.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{d.title}</p>
                  <p className="text-xs text-fg-subtle">{author?.name} · {new Date(d.updatedAt).toLocaleDateString()}</p>
                </div>
                {d.favorite && <Star size={14} className="text-warning fill-warning" />}
              </Link>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

function DocCard({ doc }: { doc: DocPage }) {
  return (
    <Link href={`/documents/${doc.id}`}>
      <Card className="hover:border-accent/40 transition-colors cursor-pointer h-full">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{doc.icon}</span>
          <FileText size={14} className="text-fg-subtle ms-auto" />
        </div>
        <p className="text-sm font-medium truncate">{doc.title}</p>
        <p className="text-xs text-fg-subtle mt-1">{new Date(doc.updatedAt).toLocaleDateString()}</p>
      </Card>
    </Link>
  );
}
