// context/TaskContext.js
// Same reducer logic as the web version.
// API calls replaced with Firebase service calls.

import { createContext, useReducer, useEffect, useCallback, useState, useRef } from "react";
import { createTask as buildTask, sortTasks } from "../utils/taskHelpers";
import * as taskService from "../services/taskService";

const SET_TASKS   = "SET_TASKS";
const ADD_TASK    = "ADD_TASK";
const EDIT_TASK   = "EDIT_TASK";
const DELETE_TASK = "DELETE_TASK";
const TOGGLE_TASK = "TOGGLE_TASK";
const CLEAR_DONE  = "CLEAR_DONE";

function taskReducer(state, action) {
  switch (action.type) {
    case SET_TASKS:   return action.payload;
    case ADD_TASK:    return [...state, action.payload];
    case EDIT_TASK:   return state.map((t) => t.id === action.payload.id ? { ...t, ...action.payload.updates } : t);
    case DELETE_TASK: return state.filter((t) => t.id !== action.payload.id);
    case TOGGLE_TASK: return state.map((t) => t.id === action.payload.id ? { ...t, isCompleted: !t.isCompleted } : t);
    case CLEAR_DONE:  return state.filter((t) => !t.isCompleted);
    default:          return state;
  }
}

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [loading, setLoading] = useState(true);
  const fetched = useRef(false);

  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;

    taskService.getAllTasks()
      .then((data) => dispatch({ type: SET_TASKS, payload: data }))
      .catch((err) => console.error("Failed to load tasks:", err))
      .finally(() => setLoading(false));
  }, []);

  const addTask = useCallback(async (payload) => {
    const task = buildTask(payload);
    dispatch({ type: ADD_TASK, payload: task });
    try {
      await taskService.createTask(task);
    } catch (err) {
      console.error("addTask failed:", err);
    }
  }, []);

  const editTask = useCallback(async (id, updates) => {
    dispatch({ type: EDIT_TASK, payload: { id, updates } });
    try {
      await taskService.updateTask(id, updates);
    } catch (err) {
      console.error("editTask failed:", err);
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    dispatch({ type: DELETE_TASK, payload: { id } });
    try {
      await taskService.deleteTask(id);
    } catch (err) {
      console.error("deleteTask failed:", err);
    }
  }, []);

  const toggleTask = useCallback(async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    dispatch({ type: TOGGLE_TASK, payload: { id } });
    try {
      await taskService.updateTask(id, { isCompleted: !task.isCompleted });
    } catch (err) {
      console.error("toggleTask failed:", err);
    }
  }, [tasks]);

  const clearDone = useCallback(async () => {
    dispatch({ type: CLEAR_DONE });
    try {
      await taskService.clearCompletedTasks();
    } catch (err) {
      console.error("clearDone failed:", err);
    }
  }, []);

  return (
    <TaskContext.Provider value={{
      tasks: sortTasks(tasks),
      loading,
      addTask, editTask, deleteTask, toggleTask, clearDone,
    }}>
      {children}
    </TaskContext.Provider>
  );
}
