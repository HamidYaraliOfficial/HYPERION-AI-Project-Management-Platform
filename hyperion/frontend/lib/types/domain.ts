// HYPERION domain model — mirrors the backend DTOs 1:1 so the mock API layer
// in lib/api/* can be swapped for real `fetch` calls without touching the UI.

export type Role = "OWNER" | "ADMIN" | "MANAGER" | "DEVELOPER" | "DESIGNER" | "MEMBER" | "VIEWER";

export type TaskStatus = "BACKLOG" | "TODO" | "IN_PROGRESS" | "REVIEW" | "TESTING" | "DONE";
export type TaskPriority = "URGENT" | "HIGH" | "MEDIUM" | "LOW";

export interface HyperionUser {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  initials: string;
  role: Role;
  title?: string;
  skills: string[];
  capacityHoursPerWeek: number;
  online: boolean;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: "FREE" | "TEAM" | "BUSINESS" | "ENTERPRISE";
}

export interface Workspace {
  id: string;
  orgId: string;
  name: string;
  icon: string;
}

export interface Team {
  id: string;
  workspaceId: string;
  name: string;
  memberIds: string[];
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface Comment {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface GitReference {
  type: "COMMIT" | "PULL_REQUEST" | "BRANCH";
  label: string;
  url: string;
  status?: "OPEN" | "MERGED" | "CLOSED" | "DRAFT";
}

export interface Task {
  id: string;
  key: string; // e.g. HYP-142
  projectId: string;
  sprintId?: string | null;
  parentId?: string | null;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string | null;
  reporterId: string;
  startDate?: string | null;
  dueDate?: string | null;
  estimatePoints?: number | null;
  actualHours?: number | null;
  labels: Label[];
  milestoneId?: string | null;
  dependsOn: string[];
  attachments: number;
  checklist: ChecklistItem[];
  comments: Comment[];
  gitRefs: GitReference[];
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  version: string;
  dueDate: string;
  status: "PLANNED" | "IN_PROGRESS" | "RELEASED";
}

export interface Sprint {
  id: string;
  projectId: string;
  name: string;
  goal: string;
  startDate: string;
  endDate: string;
  status: "PLANNED" | "ACTIVE" | "COMPLETED";
  taskIds: string[];
}

export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  key: string;
  description: string;
  icon: string;
  color: string;
  status: "ACTIVE" | "PLANNING" | "ON_HOLD" | "ARCHIVED";
  priority: TaskPriority;
  startDate: string;
  dueDate: string;
  memberIds: string[];
  tags: string[];
}

export interface RoadmapItem {
  id: string;
  title: string;
  projectId: string;
  start: string;
  end: string;
  progress: number;
  status: "PLANNED" | "IN_PROGRESS" | "AT_RISK" | "DONE";
}

export interface DocBlock {
  id: string;
  type: "heading" | "paragraph" | "checklist" | "code" | "quote" | "callout" | "image" | "table";
  content: string;
  checked?: boolean;
}

export interface DocPage {
  id: string;
  workspaceId: string;
  parentId?: string | null;
  title: string;
  icon: string;
  blocks: DocBlock[];
  updatedAt: string;
  authorId: string;
  favorite: boolean;
}

export interface ChatChannel {
  id: string;
  name: string;
  isPrivate: boolean;
  memberIds: string[];
  topic: string;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  authorId: string;
  body: string;
  createdAt: string;
  reactions: Record<string, string[]>;
  threadCount?: number;
}

export type NotificationType =
  | "ASSIGNMENT" | "MENTION" | "COMMENT" | "DEADLINE" | "SPRINT" | "GIT" | "AI";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  link?: string;
}

export interface GitRepository {
  id: string;
  provider: "GITHUB" | "GITLAB" | "BITBUCKET";
  fullName: string;
  defaultBranch: string;
  openPRs: number;
  openIssues: number;
  lastPush: string;
}

export interface PullRequest {
  id: string;
  repoId: string;
  number: number;
  title: string;
  status: "OPEN" | "MERGED" | "DRAFT" | "CLOSED";
  authorId: string;
  linkedTaskKeys: string[];
  updatedAt: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  enabled: boolean;
  trigger: string;
  condition: string;
  action: string;
  runsCount: number;
}

export interface ActivityEntry {
  id: string;
  actorId: string;
  verb: string;
  target: string;
  createdAt: string;
}

export interface AIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  actionPreview?: {
    label: string;
    description: string;
    confirmed?: boolean;
  } | null;
  createdAt: string;
}

export interface DayHours {
  enabled: boolean;
  open: string; // "09:00"
  close: string; // "18:00"
}

export interface WorkingHoursConfig {
  timezone: string;
  days: Record<"mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun", DayHours>;
}
