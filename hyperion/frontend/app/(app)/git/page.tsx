"use client";
import React, { useEffect, useState } from "react";
import { GitBranch, GitPullRequest, CircleDot, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { GitRepository, PullRequest } from "@/lib/types/domain";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { USERS } from "@/lib/api/mockData";

const PR_COLOR: Record<string, string> = { OPEN: "bg-success/15 text-success", MERGED: "bg-accent/15 text-accent", DRAFT: "bg-fg-subtle/15 text-fg-muted", CLOSED: "bg-danger/15 text-danger" };

export default function GitPage() {
  const { t } = useI18n();
  const [repos, setRepos] = useState<GitRepository[]>([]);
  const [prs, setPrs] = useState<PullRequest[]>([]);

  useEffect(() => {
    api.listRepositories().then(setRepos);
    api.listPullRequests().then(setPrs);
  }, []);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("git.title")}</h1>
        <Button variant="primary"><Plus size={15} />{t("git.connectRepo")}</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {repos.map((r) => (
          <Card key={r.id}>
            <div className="flex items-center gap-2 mb-2">
              <GitBranch size={16} className="text-fg-subtle" />
              <p className="text-sm font-medium truncate">{r.fullName}</p>
            </div>
            <Badge className="bg-bg-elevated text-fg-subtle mb-3">{r.provider}</Badge>
            <div className="grid grid-cols-2 gap-2 text-xs text-fg-muted">
              <div className="flex items-center gap-1"><GitPullRequest size={13} /> {r.openPRs} {t("git.pullRequests")}</div>
              <div className="flex items-center gap-1"><CircleDot size={13} /> {r.openIssues} issues</div>
            </div>
            <p className="text-[11px] text-fg-subtle mt-2">Last push {new Date(r.lastPush).toLocaleDateString()} · {r.defaultBranch}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader title={t("git.pullRequests")} />
        <div className="divide-y divide-border-subtle">
          {prs.map((pr) => {
            const author = USERS.find((u) => u.id === pr.authorId);
            const repo = repos.find((r) => r.id === pr.repoId);
            return (
              <div key={pr.id} className="flex items-center gap-3 py-2.5">
                <Avatar user={author} size={26} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">#{pr.number} {pr.title}</p>
                  <p className="text-xs text-fg-subtle truncate">{repo?.fullName} · {pr.linkedTaskKeys.join(", ")}</p>
                </div>
                <Badge className={PR_COLOR[pr.status]}>{pr.status}</Badge>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
