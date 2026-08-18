import type {
  HyperionUser, Project, Task, Sprint, Milestone, RoadmapItem, DocPage, ChatChannel, ChatMessage,
  AppNotification, GitRepository, PullRequest, AutomationRule, ActivityEntry, TaskStatus, TaskPriority
} from "@/lib/types/domain";

const STATUSES: TaskStatus[] = ["BACKLOG", "TODO", "IN_PROGRESS", "REVIEW", "TESTING", "DONE"];
const PRIORITIES: TaskPriority[] = ["URGENT", "HIGH", "MEDIUM", "LOW"];

function iso(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString();
}

export const USERS: HyperionUser[] = [
  { id: "u1", name: "Ava Rahimi", email: "ava@hyperion.dev", avatarColor: "#0078d4", initials: "AR", role: "OWNER", title: "Head of Product", skills: ["Strategy", "UX"], capacityHoursPerWeek: 32, online: true },
  { id: "u2", name: "Liam Chen", email: "liam@hyperion.dev", avatarColor: "#8764b8", initials: "LC", role: "ADMIN", title: "Engineering Manager", skills: ["Kotlin", "Architecture"], capacityHoursPerWeek: 36, online: true },
  { id: "u3", name: "Sara Moradi", email: "sara@hyperion.dev", avatarColor: "#e3008c", initials: "SM", role: "DEVELOPER", title: "Frontend Engineer", skills: ["React", "TypeScript"], capacityHoursPerWeek: 40, online: false },
  { id: "u4", name: "Noah Wang", email: "noah@hyperion.dev", avatarColor: "#00b7c3", initials: "NW", role: "DEVELOPER", title: "Backend Engineer", skills: ["Kotlin", "PostgreSQL"], capacityHoursPerWeek: 40, online: true },
  { id: "u5", name: "Yuki Tanaka", email: "yuki@hyperion.dev", avatarColor: "#ff8c00", initials: "YT", role: "DESIGNER", title: "Product Designer", skills: ["Figma", "Design Systems"], capacityHoursPerWeek: 30, online: false },
  { id: "u6", name: "Mona Karimi", email: "mona@hyperion.dev", avatarColor: "#107c10", initials: "MK", role: "MANAGER", title: "Delivery Manager", skills: ["Scrum", "Planning"], capacityHoursPerWeek: 38, online: true }
];

export const PROJECTS: Project[] = [
  { id: "p1", workspaceId: "w1", name: "HYPERION Core", key: "HYP", description: "Core platform: tasks, sprints, docs.", icon: "🪐", color: "#0078d4", status: "ACTIVE", priority: "HIGH", startDate: iso(-40), dueDate: iso(50), memberIds: ["u1", "u2", "u3", "u4"], tags: ["platform", "core"] },
  { id: "p2", workspaceId: "w1", name: "AI Copilot", key: "AIC", description: "AI project manager & RAG layer.", icon: "🤖", color: "#8764b8", priority: "URGENT" as TaskPriority, status: "ACTIVE", startDate: iso(-20), dueDate: iso(70), memberIds: ["u2", "u4", "u6"], tags: ["ai", "rag"] },
  { id: "p3", workspaceId: "w1", name: "Mobile App", key: "MOB", description: "Native Android client.", icon: "📱", color: "#00b7c3", status: "PLANNING", priority: "MEDIUM", startDate: iso(10), dueDate: iso(120), memberIds: ["u3", "u5"], tags: ["android", "kotlin"] },
  { id: "p4", workspaceId: "w1", name: "Design System", key: "DSG", description: "Fluent-inspired component library.", icon: "🎨", color: "#e3008c", status: "ON_HOLD", priority: "LOW", startDate: iso(-60), dueDate: iso(-5), memberIds: ["u5", "u3"], tags: ["design"] }
];

function makeTasks(): Task[] {
  const titles = [
    "Design onboarding flow", "Implement JWT refresh rotation", "Kanban drag performance pass",
    "Set up Flyway migrations", "RAG index for documents", "Build burndown chart",
    "Fix RTL layout in sidebar", "Webhook signature verification", "Workload balancer heuristic",
    "Command palette fuzzy search", "Gantt dependency arrows", "Chat typing indicator",
    "Notification digest emails", "Sprint retrospective template", "Roadmap zoom controls",
    "OAuth provider integration", "Admin audit log viewer", "File upload virus scan",
    "Automation rule builder UI", "Dark theme contrast audit", "Working hours widget",
    "Multi-tenant row isolation", "Search relevance tuning", "PR → task auto-link",
    "Story point estimation modal", "Time tracking timer widget", "Meeting transcript summarizer",
    "Dependency cycle detection", "Duplicate task detector", "Standup generator prompt"
  ];
  const tasks: Task[] = [];
  titles.forEach((title, i) => {
    const project = PROJECTS[i % PROJECTS.length];
    const status = STATUSES[i % STATUSES.length];
    const priority = PRIORITIES[i % PRIORITIES.length];
    const assignee = USERS[(i + 1) % USERS.length];
    tasks.push({
      id: `t${i + 1}`,
      key: `${project.key}-${140 + i}`,
      projectId: project.id,
      sprintId: i % 3 === 0 ? "s1" : i % 3 === 1 ? "s2" : null,
      parentId: null,
      title,
      description: `${title}. Acceptance criteria to be refined with design & QA.`,
      status,
      priority,
      assigneeId: assignee.id,
      reporterId: USERS[i % USERS.length].id,
      startDate: iso(-5 + (i % 10)),
      dueDate: iso(2 + (i % 21) - 7),
      estimatePoints: [1, 2, 3, 5, 8][i % 5],
      actualHours: (i % 6) * 2,
      labels: [{ id: "l1", name: i % 2 === 0 ? "frontend" : "backend", color: i % 2 === 0 ? "#0078d4" : "#8764b8" }],
      milestoneId: i % 4 === 0 ? "m1" : null,
      dependsOn: i > 0 && i % 7 === 0 ? [`t${i}`] : [],
      attachments: i % 3,
      checklist: [
        { id: `c${i}-1`, text: "Write tests", done: i % 2 === 0 },
        { id: `c${i}-2`, text: "Update docs", done: false }
      ],
      comments: [],
      gitRefs: i % 4 === 0 ? [{ type: "PULL_REQUEST", label: `#${200 + i}`, url: "#", status: "OPEN" }] : [],
      createdAt: iso(-30 + i),
      updatedAt: iso(-1)
    });
  });
  return tasks;
}

export const TASKS: Task[] = makeTasks();

export const MILESTONES: Milestone[] = [
  { id: "m1", projectId: "p1", name: "Public Beta", version: "v0.9.0", dueDate: iso(30), status: "IN_PROGRESS" },
  { id: "m2", projectId: "p2", name: "AI GA Launch", version: "v1.0.0", dueDate: iso(60), status: "PLANNED" }
];

export const SPRINTS: Sprint[] = [
  { id: "s1", projectId: "p1", name: "Sprint 24", goal: "Ship Kanban v2 and RTL polish", startDate: iso(-7), endDate: iso(7), status: "ACTIVE", taskIds: TASKS.filter(t => t.sprintId === "s1").map(t => t.id) },
  { id: "s2", projectId: "p2", name: "Sprint 9", goal: "RAG indexing MVP", startDate: iso(-14), endDate: iso(0), status: "COMPLETED", taskIds: TASKS.filter(t => t.sprintId === "s2").map(t => t.id) },
  { id: "s3", projectId: "p1", name: "Sprint 25", goal: "Automation engine v1", startDate: iso(8), endDate: iso(22), status: "PLANNED", taskIds: [] }
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  { id: "r1", title: "Core workspace GA", projectId: "p1", start: iso(-40), end: iso(20), progress: 72, status: "IN_PROGRESS" },
  { id: "r2", title: "AI Project Manager", projectId: "p2", start: iso(-10), end: iso(60), progress: 35, status: "IN_PROGRESS" },
  { id: "r3", title: "Android native app", projectId: "p3", start: iso(15), end: iso(120), progress: 4, status: "PLANNED" },
  { id: "r4", title: "Design system v2", projectId: "p4", start: iso(-60), end: iso(-5), progress: 100, status: "DONE" },
  { id: "r5", title: "Git deep integration", projectId: "p1", start: iso(0), end: iso(45), progress: 18, status: "AT_RISK" }
];

export const DOCS: DocPage[] = [
  {
    id: "d1", workspaceId: "w1", parentId: null, title: "Product Spec — AI Project Manager", icon: "📄",
    blocks: [
      { id: "b1", type: "heading", content: "Overview" },
      { id: "b2", type: "paragraph", content: "The AI Project Manager reads workspace context and proposes actions with a preview before executing anything with side effects." },
      { id: "b3", type: "checklist", content: "Define tool schema for task creation", checked: true },
      { id: "b4", type: "checklist", content: "Wire permission-aware RAG retrieval", checked: false }
    ],
    updatedAt: iso(-1), authorId: "u1", favorite: true
  },
  {
    id: "d2", workspaceId: "w1", parentId: null, title: "Sprint 24 — Planning Notes", icon: "🗒️",
    blocks: [
      { id: "b1", type: "heading", content: "Goal" },
      { id: "b2", type: "paragraph", content: "Ship Kanban v2 with real drag & drop and finish RTL polish for the Persian locale." }
    ],
    updatedAt: iso(-3), authorId: "u6", favorite: false
  },
  {
    id: "d3", workspaceId: "w1", parentId: null, title: "Onboarding Runbook", icon: "🚀",
    blocks: [{ id: "b1", type: "paragraph", content: "Steps for onboarding a new engineer into HYPERION's monorepo." }],
    updatedAt: iso(-10), authorId: "u2", favorite: true
  }
];

export const CHANNELS: ChatChannel[] = [
  { id: "ch1", name: "general", isPrivate: false, memberIds: USERS.map(u => u.id), topic: "Company-wide announcements" },
  { id: "ch2", name: "hyperion-core", isPrivate: false, memberIds: ["u1", "u2", "u3", "u4"], topic: "Core platform team" },
  { id: "ch3", name: "ai-copilot", isPrivate: false, memberIds: ["u2", "u4", "u6"], topic: "AI Project Manager workstream" },
  { id: "ch4", name: "design", isPrivate: true, memberIds: ["u5", "u1"], topic: "Design reviews" }
];

export const MESSAGES: ChatMessage[] = [
  { id: "msg1", channelId: "ch2", authorId: "u2", body: "Kanban drag-and-drop is passing the perf budget now 🎉", createdAt: iso(0), reactions: { "🎉": ["u1", "u3"] }, threadCount: 2 },
  { id: "msg2", channelId: "ch2", authorId: "u3", body: "Nice! I'll wire the RTL fixes into the same PR.", createdAt: iso(0), reactions: {} },
  { id: "msg3", channelId: "ch3", authorId: "u6", body: "AI action-preview modal looks great in the demo.", createdAt: iso(-1), reactions: { "👍": ["u2"] } },
  { id: "msg4", channelId: "ch1", authorId: "u1", body: "Welcome to HYPERION — say hi in #general 👋", createdAt: iso(-5), reactions: {} }
];

export const NOTIFICATIONS: AppNotification[] = [
  { id: "n1", type: "ASSIGNMENT", title: "New task assigned", body: "HYP-142 · Design onboarding flow", createdAt: iso(0), read: false, link: "/projects/p1" },
  { id: "n2", type: "DEADLINE", title: "Due tomorrow", body: "AIC-151 · RAG index for documents", createdAt: iso(0), read: false },
  { id: "n3", type: "GIT", title: "Pull request merged", body: "#204 merged into main", createdAt: iso(-1), read: true },
  { id: "n4", type: "MENTION", title: "You were mentioned", body: "Liam mentioned you in #hyperion-core", createdAt: iso(-1), read: true },
  { id: "n5", type: "AI", title: "AI recommendation ready", body: "3 tasks are at risk of missing their deadline", createdAt: iso(-2), read: false }
];

export const REPOSITORIES: GitRepository[] = [
  { id: "repo1", provider: "GITHUB", fullName: "hyperion/core-platform", defaultBranch: "main", openPRs: 4, openIssues: 12, lastPush: iso(0) },
  { id: "repo2", provider: "GITHUB", fullName: "hyperion/ai-copilot", defaultBranch: "main", openPRs: 2, openIssues: 5, lastPush: iso(-1) },
  { id: "repo3", provider: "GITLAB", fullName: "hyperion/mobile-android", defaultBranch: "develop", openPRs: 1, openIssues: 3, lastPush: iso(-4) }
];

export const PULL_REQUESTS: PullRequest[] = [
  { id: "pr1", repoId: "repo1", number: 204, title: "Kanban v2: real drag & drop", status: "MERGED", authorId: "u3", linkedTaskKeys: ["HYP-142"], updatedAt: iso(0) },
  { id: "pr2", repoId: "repo1", number: 207, title: "RTL sidebar fixes", status: "OPEN", authorId: "u3", linkedTaskKeys: ["HYP-146"], updatedAt: iso(0) },
  { id: "pr3", repoId: "repo2", number: 58, title: "RAG document indexing MVP", status: "OPEN", authorId: "u4", linkedTaskKeys: ["AIC-144"], updatedAt: iso(-1) }
];

export const AUTOMATIONS: AutomationRule[] = [
  { id: "a1", name: "Close parent when subtasks done", enabled: true, trigger: "Task moved to Done", condition: "All sibling subtasks are Done", action: "Move parent task to Done", runsCount: 38 },
  { id: "a2", name: "Deadline reminder", enabled: true, trigger: "Due date is in 24h", condition: "Task is not Done", action: "Notify assignee", runsCount: 214 },
  { id: "a3", name: "PR merged → Review", enabled: true, trigger: "Pull request merged", condition: "PR is linked to a task", action: "Move task to Review", runsCount: 76 },
  { id: "a4", name: "Sprint close report", enabled: false, trigger: "Sprint completed", condition: "—", action: "Generate sprint report document", runsCount: 9 }
];

export const ACTIVITY: ActivityEntry[] = [
  { id: "ac1", actorId: "u3", verb: "moved", target: "HYP-142 to In Progress", createdAt: iso(0) },
  { id: "ac2", actorId: "u4", verb: "opened pull request for", target: "AIC-144", createdAt: iso(0) },
  { id: "ac3", actorId: "u6", verb: "started sprint", target: "Sprint 24", createdAt: iso(-1) },
  { id: "ac4", actorId: "u2", verb: "merged", target: "PR #204", createdAt: iso(-1) },
  { id: "ac5", actorId: "u5", verb: "commented on", target: "DSG-118", createdAt: iso(-2) }
];

export const CURRENT_USER = USERS[0];
