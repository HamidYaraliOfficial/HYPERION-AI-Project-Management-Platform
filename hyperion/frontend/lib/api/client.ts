import * as seed from "./mockData";
import type { Task, Project, Sprint, AIMessage } from "@/lib/types/domain";

// Simulated network latency so loading states are visible/testable.
const delay = (ms = 220) => new Promise((res) => setTimeout(res, ms));

// In-memory "database" — mutations persist for the lifetime of the tab.
const db = {
  users: [...seed.USERS],
  projects: [...seed.PROJECTS],
  tasks: [...seed.TASKS],
  sprints: [...seed.SPRINTS],
  milestones: [...seed.MILESTONES],
  roadmap: [...seed.ROADMAP_ITEMS],
  docs: [...seed.DOCS],
  channels: [...seed.CHANNELS],
  messages: [...seed.MESSAGES],
  notifications: [...seed.NOTIFICATIONS],
  repositories: [...seed.REPOSITORIES],
  pullRequests: [...seed.PULL_REQUESTS],
  automations: [...seed.AUTOMATIONS],
  activity: [...seed.ACTIVITY]
};

export const api = {
  // ---- Users ----
  async listUsers() { await delay(); return db.users; },

  // ---- Projects ----
  async listProjects() { await delay(); return db.projects; },
  async getProject(id: string) { await delay(120); return db.projects.find((p) => p.id === id) ?? null; },
  async createProject(input: Partial<Project>) {
    await delay();
    const project: Project = {
      id: `p${db.projects.length + 1}`,
      workspaceId: "w1",
      name: input.name || "Untitled project",
      key: (input.key || "NEW").toUpperCase(),
      description: input.description || "",
      icon: input.icon || "📁",
      color: input.color || "#0078d4",
      status: "PLANNING",
      priority: input.priority || "MEDIUM",
      startDate: input.startDate || new Date().toISOString(),
      dueDate: input.dueDate || new Date().toISOString(),
      memberIds: input.memberIds || [],
      tags: input.tags || []
    };
    db.projects.push(project);
    return project;
  },

  // ---- Tasks ----
  async listTasks(projectId?: string) {
    await delay();
    return projectId ? db.tasks.filter((t) => t.projectId === projectId) : db.tasks;
  },
  async updateTask(id: string, patch: Partial<Task>) {
    await delay(140);
    const idx = db.tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    db.tasks[idx] = { ...db.tasks[idx], ...patch, updatedAt: new Date().toISOString() };
    return db.tasks[idx];
  },
  async createTask(input: Partial<Task>) {
    await delay();
    const projectTasks = db.tasks.filter((t) => t.projectId === input.projectId);
    const project = db.projects.find((p) => p.id === input.projectId);
    const task: Task = {
      id: `t${db.tasks.length + 1}`,
      key: `${project?.key ?? "GEN"}-${140 + projectTasks.length}`,
      projectId: input.projectId || db.projects[0].id,
      sprintId: input.sprintId ?? null,
      parentId: input.parentId ?? null,
      title: input.title || "Untitled task",
      description: input.description || "",
      status: input.status || "BACKLOG",
      priority: input.priority || "MEDIUM",
      assigneeId: input.assigneeId ?? null,
      reporterId: input.reporterId || db.users[0].id,
      startDate: input.startDate ?? null,
      dueDate: input.dueDate ?? null,
      estimatePoints: input.estimatePoints ?? null,
      actualHours: 0,
      labels: input.labels || [],
      milestoneId: input.milestoneId ?? null,
      dependsOn: input.dependsOn || [],
      attachments: 0,
      checklist: [],
      comments: [],
      gitRefs: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.tasks.push(task);
    return task;
  },

  // ---- Sprints ----
  async listSprints(projectId?: string) {
    await delay();
    return projectId ? db.sprints.filter((s) => s.projectId === projectId) : db.sprints;
  },
  async updateSprint(id: string, patch: Partial<Sprint>) {
    await delay();
    const idx = db.sprints.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    db.sprints[idx] = { ...db.sprints[idx], ...patch };
    return db.sprints[idx];
  },

  // ---- Milestones / Roadmap ----
  async listMilestones() { await delay(); return db.milestones; },
  async listRoadmap() { await delay(); return db.roadmap; },

  // ---- Documents ----
  async listDocs() { await delay(); return db.docs; },
  async getDoc(id: string) { await delay(100); return db.docs.find((d) => d.id === id) ?? null; },

  // ---- Chat ----
  async listChannels() { await delay(); return db.channels; },
  async listMessages(channelId: string) { await delay(150); return db.messages.filter((m) => m.channelId === channelId); },
  async sendMessage(channelId: string, authorId: string, body: string) {
    await delay(90);
    const msg = { id: `msg${db.messages.length + 1}`, channelId, authorId, body, createdAt: new Date().toISOString(), reactions: {} };
    db.messages.push(msg);
    return msg;
  },

  // ---- Notifications ----
  async listNotifications() { await delay(); return db.notifications; },
  async markNotificationRead(id: string) {
    const n = db.notifications.find((x) => x.id === id);
    if (n) n.read = true;
    return n;
  },
  async markAllNotificationsRead() {
    db.notifications.forEach((n) => (n.read = true));
    return db.notifications;
  },

  // ---- Git ----
  async listRepositories() { await delay(); return db.repositories; },
  async listPullRequests() { await delay(); return db.pullRequests; },

  // ---- Automation ----
  async listAutomations() { await delay(); return db.automations; },
  async toggleAutomation(id: string) {
    const rule = db.automations.find((a) => a.id === id);
    if (rule) rule.enabled = !rule.enabled;
    return rule;
  },

  // ---- Activity ----
  async listActivity() { await delay(); return db.activity; },

  // ---- AI Project Manager (mock reasoning over the in-memory workspace) ----
  async askAI(prompt: string): Promise<AIMessage> {
    await delay(650);
    const lower = prompt.toLowerCase();
    const overdue = db.tasks.filter((t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "DONE");
    const byAssignee: Record<string, number> = {};
    db.tasks.forEach((t) => { if (t.assigneeId) byAssignee[t.assigneeId] = (byAssignee[t.assigneeId] || 0) + 1; });
    const busiest = Object.entries(byAssignee).sort((a, b) => b[1] - a[1])[0];
    const busiestUser = busiest ? db.users.find((u) => u.id === busiest[0]) : null;

    let content = "";
    let actionPreview: AIMessage["actionPreview"] = null;

    if (lower.includes("deadline") || lower.includes("overdue") || lower.includes("miss")) {
      content = overdue.length
        ? `${overdue.length} task(s) are past their due date and not yet Done: ${overdue.slice(0, 5).map((t) => t.key).join(", ")}. I'd recommend re-prioritizing these first.`
        : "Nothing is currently overdue — the workspace is on track.";
    } else if (lower.includes("workload") || lower.includes("busiest")) {
      content = busiestUser
        ? `${busiestUser.name} currently has the most open tasks (${busiest?.[1]}). Consider rebalancing 2–3 items to teammates with more available capacity.`
        : "I don't see enough assignment data yet to compute workload.";
    } else if (lower.includes("sprint")) {
      content = "For the next sprint, I'd prioritize high-priority Backlog items with no blocking dependencies first — that keeps velocity predictable. I can pre-fill the sprint backlog for you.";
      actionPreview = { label: "Create Sprint 26 with 8 suggested tasks", description: "Adds the 8 highest-priority unblocked backlog tasks to a new sprint starting Monday." };
    } else if (lower.includes("summar")) {
      content = "HYPERION Core is 72% through its current milestone with one at-risk dependency in Git integration. AI Copilot is tracking well toward the Sprint 9 goal. Two projects (Mobile App, Design System) are outside active development this cycle.";
    } else if (lower.includes("meeting") || lower.includes("transcript")) {
      content = "I found 4 action items in the notes you shared. I can create tasks for each, assigned to the people mentioned.";
      actionPreview = { label: "Create 4 tasks from meeting notes", description: "Creates tasks in HYPERION Core, assigned based on who was named as the owner in the notes." };
    } else if (lower.includes("git") || lower.includes("development")) {
      content = `Across ${db.repositories.length} repositories there are ${db.pullRequests.filter(p=>p.status==="OPEN").length} open pull requests and ${db.repositories.reduce((s,r)=>s+r.openIssues,0)} open issues. Merge velocity looks steady this week.`;
    } else {
      content = "I can analyze tasks, sprints, workload, Git activity, and documents across this workspace. Try asking about deadlines, workload, or ask me to summarize a project.";
    }

    return { id: `aim${Date.now()}`, role: "assistant", content, actionPreview, createdAt: new Date().toISOString() };
  }
};
