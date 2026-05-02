// utils/taskHelpers.js
// Identical business logic to the web version.
// Uses expo-crypto for UUID generation (works on mobile + web).

import * as Crypto from "expo-crypto";

export const CATEGORIES = ["General", "Work", "Personal", "Shopping", "Health", "Study"];

export const PRIORITIES = [
  { label: "Low",    value: "low",    color: "#16a34a", bg: "#dcfce7", border: "#86efac" },
  { label: "Medium", value: "medium", color: "#d97706", bg: "#fef9c3", border: "#fde047" },
  { label: "High",   value: "high",   color: "#dc2626", bg: "#fee2e2", border: "#fca5a5" },
];

export const CATEGORY_COLORS = {
  General:  { bg: "#f3f4f6", text: "#4b5563" },
  Work:     { bg: "#dbeafe", text: "#1d4ed8" },
  Personal: { bg: "#fce7f3", text: "#be185d" },
  Shopping: { bg: "#ffedd5", text: "#c2410c" },
  Health:   { bg: "#dcfce7", text: "#15803d" },
  Study:    { bg: "#ede9fe", text: "#7c3aed" },
};

/**
 * Factory: creates a new task object with sensible defaults.
 */
export function createTask({ title, category = "General", priority = "medium", deadline = "" }) {
  return {
    id: Crypto.randomUUID(),
    title: title.trim(),
    category,
    priority,
    deadline: deadline || null,
    isCompleted: false,
    createdAt: new Date().toISOString(),
  };
}

export function taskMatchesSearch(task, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    task.title.toLowerCase().includes(q) ||
    task.category.toLowerCase().includes(q)
  );
}

export function taskMatchesFilters(task, { category, priority, showCompleted }) {
  if (!showCompleted && task.isCompleted) return false;
  if (category && task.category !== category) return false;
  if (priority && task.priority !== priority) return false;
  return true;
}

export function isOverdue(deadline) {
  if (!deadline) return false;
  return new Date(deadline) < new Date();
}

export function formatDeadline(deadline) {
  if (!deadline) return null;
  const d = new Date(deadline);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function sortTasks(tasks) {
  const priorityWeight = { high: 0, medium: 1, low: 2 };
  return [...tasks].sort((a, b) => {
    if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
    if (priorityWeight[a.priority] !== priorityWeight[b.priority])
      return priorityWeight[a.priority] - priorityWeight[b.priority];
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
}
