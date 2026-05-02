// hooks/useFilter.js
import { useState, useMemo } from "react";
import { taskMatchesSearch, taskMatchesFilters } from "../utils/taskHelpers";

export function useFilter(tasks) {
  const [searchQuery, setSearchQuery]       = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [showCompleted, setShowCompleted]   = useState(true);

  const filteredTasks = useMemo(() => {
    return tasks.filter(
      (task) =>
        taskMatchesSearch(task, searchQuery) &&
        taskMatchesFilters(task, { category: filterCategory, priority: filterPriority, showCompleted })
    );
  }, [tasks, searchQuery, filterCategory, filterPriority, showCompleted]);

  const stats = useMemo(() => ({
    total:     tasks.length,
    completed: tasks.filter((t) => t.isCompleted).length,
    pending:   tasks.filter((t) => !t.isCompleted).length,
  }), [tasks]);

  return {
    searchQuery,    setSearchQuery,
    filterCategory, setFilterCategory,
    filterPriority, setFilterPriority,
    showCompleted,  setShowCompleted,
    filteredTasks,
    stats,
  };
}
