import type { ExternalLink } from "@/types/external-link";
import type { ProjectWithTasks } from "@/types/project";
import type Task from "@/types/task";

// Extended task type – same base Task but with embedded labels and
// optional external links (just like the real API returns them).
export type TaskWithExtras = Task & {
  labels?: Array<{ id: string; name: string; color: string }>;
  externalLinks?: Array<ExternalLink>;
};

// ------------------------------------------------------------------
// Mock workspace
// ------------------------------------------------------------------
export const MOCK_WORKSPACE = {
  id: "ws-preview",
  name: "HyperFix Product Studio",
  slug: "hyperfix",
};

// ------------------------------------------------------------------
// Mock workspace labels
// ------------------------------------------------------------------
export const MOCK_WORKSPACE_LABELS = [
  { id: "lbl-1", name: "urgent", color: "#ef4444" },
  { id: "lbl-2", name: "frontend", color: "#6366f1" },
  { id: "lbl-3", name: "backend", color: "#10b981" },
  { id: "lbl-4", name: "growth", color: "#f59e0b" },
  { id: "lbl-5", name: "docs", color: "#8b5cf6" },
];

// ------------------------------------------------------------------
// Mock users
// ------------------------------------------------------------------
export const MOCK_USERS = {
  members: [
    { userId: "u-1", user: { name: "Product Lead", image: null } },
    { userId: "u-2", user: { name: "Backend Owner", image: null } },
    { userId: "u-3", user: { name: "Frontend Owner", image: null } },
    { userId: "u-4", user: { name: "Design Owner", image: null } },
  ],
};

// ------------------------------------------------------------------
// Helper timestamps / dates
// ------------------------------------------------------------------
const CREATED_AT = "2024-01-01T00:00:00.000Z";
const UPDATED_AT = "2024-07-01T00:00:00.000Z";

const d = (offset: number): string => {
  const dt = new Date();
  dt.setDate(dt.getDate() + offset);
  return dt.toISOString();
};

// ------------------------------------------------------------------
// Project 1: Platform Core
// ------------------------------------------------------------------
const SCR_ID = "p-1";
const WS_ID = "ws-preview";

const scrTasks: TaskWithExtras[] = [
  {
    id: "t-101",
    number: 1,
    title: "Plan Q2 roadmap and release milestones",
    description:
      "Define the next delivery cycle, confirm owners, and decide which backlog items move into active scope.",
    priority: "high",
    status: "in-progress",
    position: 1,
    dueDate: d(2),
    userId: "u-1",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Product Lead",
    assigneeImage: null,
    labels: [{ id: "lbl-4", name: "growth", color: "#f59e0b" }],
  },
  {
    id: "t-102",
    number: 2,
    title: "Fix realtime sync disconnected edge case",
    description:
      "Make board updates recover cleanly when a browser tab reconnects after being offline.",
    priority: "medium",
    status: "in-progress",
    position: 2,
    dueDate: d(5),
    userId: "u-3",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Frontend Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-3", name: "backend", color: "#10b981" }],
  },
  {
    id: "t-103",
    number: 3,
    title: "Triage importer bugs before release",
    description:
      "Review reports from the CSV importer and move confirmed bugs into the active release project.",
    priority: "urgent",
    status: "to-do",
    position: 1,
    dueDate: d(-1),
    userId: "u-4",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Design Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-1", name: "urgent", color: "#ef4444" }],
  },
  {
    id: "t-104",
    number: 4,
    title: "Draft onboarding checklist for new teams",
    description:
      "Create the first-run checklist that helps teams set up workspace, project, labels, and workflow columns.",
    priority: "low",
    status: "to-do",
    position: 2,
    dueDate: d(14),
    userId: "u-2",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Backend Owner",
    assigneeImage: null,
    labels: [],
  },
  {
    id: "t-105",
    number: 5,
    title: "Review migration guide for v2",
    description:
      "Check docs for environment variables, Docker startup, database migration, and rollback instructions.",
    priority: "high",
    status: "in-review",
    position: 1,
    dueDate: d(3),
    userId: "u-3",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Frontend Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-5", name: "docs", color: "#8b5cf6" }],
  },
  {
    id: "t-106",
    number: 6,
    title: "Publish lightweight permissions pass",
    description:
      "Ship role visibility cleanup for project members, invited users, and public roadmap viewers.",
    priority: "medium",
    status: "done",
    position: 1,
    dueDate: null,
    userId: "u-4",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Design Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-3", name: "backend", color: "#10b981" }],
  },
  {
    id: "t-107",
    number: 7,
    title: "Connect GitHub issue references",
    description:
      "Render linked GitHub issues inside task descriptions and keep external references easy to scan.",
    priority: "medium",
    status: "done",
    position: 2,
    dueDate: null,
    userId: "u-2",
    projectId: SCR_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Backend Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-2", name: "frontend", color: "#6366f1" }],
  },
];

export const WEB_PROJECT: ProjectWithTasks = {
  id: SCR_ID,
  name: "Platform Core",
  slug: "CORE",
  description: "Core project-management workflows for HyperFix.",
  icon: null,
  workspaceId: WS_ID,
  isPublic: false,
  createdAt: CREATED_AT,
  updatedAt: UPDATED_AT,
  columns: [
    {
      id: "to-do",
      name: "To Do",
      order: 0,
      isFinal: false,
      projectId: SCR_ID,
      tasks: scrTasks.filter((t) => t.status === "to-do"),
    },
    {
      id: "in-progress",
      name: "In Progress",
      order: 1,
      isFinal: false,
      projectId: SCR_ID,
      tasks: scrTasks.filter((t) => t.status === "in-progress"),
    },
    {
      id: "in-review",
      name: "In Review",
      order: 2,
      isFinal: false,
      projectId: SCR_ID,
      tasks: scrTasks.filter((t) => t.status === "in-review"),
    },
    {
      id: "done",
      name: "Done",
      order: 3,
      isFinal: true,
      projectId: SCR_ID,
      tasks: scrTasks.filter((t) => t.status === "done"),
    },
  ],
};

// ------------------------------------------------------------------
// Project 2: Public Roadmap
// ------------------------------------------------------------------
const TLM_ID = "p-2";

const tlmTasks: TaskWithExtras[] = [
  {
    id: "t-201",
    number: 1,
    title: "Add public project sharing controls",
    description:
      "Let teams publish selected project boards as read-only public roadmaps.",
    priority: "high",
    status: "in-progress",
    position: 1,
    dueDate: d(7),
    userId: "u-1",
    projectId: TLM_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Product Lead",
    assigneeImage: null,
    labels: [{ id: "lbl-4", name: "growth", color: "#f59e0b" }],
  },
  {
    id: "t-202",
    number: 2,
    title: "Design empty states for first project",
    description:
      "Make the first workspace feel useful before a team has created its first backlog item.",
    priority: "high",
    status: "to-do",
    position: 1,
    dueDate: d(10),
    userId: "u-4",
    projectId: TLM_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Design Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-2", name: "frontend", color: "#6366f1" }],
  },
  {
    id: "t-203",
    number: 3,
    title: "Review API keys permission model",
    description:
      "Confirm token scopes before exposing automation and integration endpoints.",
    priority: "urgent",
    status: "in-review",
    position: 1,
    dueDate: d(1),
    userId: "u-3",
    projectId: TLM_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Frontend Owner",
    assigneeImage: null,
    labels: [
      { id: "lbl-1", name: "urgent", color: "#ef4444" },
      { id: "lbl-3", name: "backend", color: "#10b981" },
    ],
  },
  {
    id: "t-204",
    number: 4,
    title: "Prepare Docker deploy notes",
    description:
      "Document the simplest production path for teams running HyperFix on their own server.",
    priority: "medium",
    status: "to-do",
    position: 2,
    dueDate: d(21),
    userId: null,
    projectId: TLM_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    labels: [],
  },
  {
    id: "t-205",
    number: 5,
    title: "Ship backlog keyboard shortcuts",
    description:
      "Add fast movement between backlog and board for users who live in the task list.",
    priority: "medium",
    status: "done",
    position: 1,
    dueDate: null,
    userId: "u-3",
    projectId: TLM_ID,
    workspaceId: WS_ID,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    assigneeName: "Frontend Owner",
    assigneeImage: null,
    labels: [{ id: "lbl-2", name: "frontend", color: "#6366f1" }],
  },
];

export const MOB_PROJECT: ProjectWithTasks = {
  id: TLM_ID,
  name: "Public Roadmap",
  slug: "ROADMAP",
  description: "Public visibility and roadmap workflows.",
  icon: null,
  workspaceId: WS_ID,
  isPublic: false,
  createdAt: CREATED_AT,
  updatedAt: UPDATED_AT,
  columns: [
    {
      id: "to-do",
      name: "To Do",
      order: 0,
      isFinal: false,
      projectId: TLM_ID,
      tasks: tlmTasks.filter((t) => t.status === "to-do"),
    },
    {
      id: "in-progress",
      name: "In Progress",
      order: 1,
      isFinal: false,
      projectId: TLM_ID,
      tasks: tlmTasks.filter((t) => t.status === "in-progress"),
    },
    {
      id: "in-review",
      name: "In Review",
      order: 2,
      isFinal: false,
      projectId: TLM_ID,
      tasks: tlmTasks.filter((t) => t.status === "in-review"),
    },
    {
      id: "done",
      name: "Done",
      order: 3,
      isFinal: true,
      projectId: TLM_ID,
      tasks: tlmTasks.filter((t) => t.status === "done"),
    },
  ],
};

export const MOCK_PROJECTS: ProjectWithTasks[] = [WEB_PROJECT, MOB_PROJECT];
