// services/taskService.js
// All Firestore CRUD operations for tasks.
// Collection: "tasks" — mirrors the SQLite table exactly.
// Fields: id, title, category, priority, deadline, isCompleted, createdAt

import {
  collection,
  doc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  writeBatch,
  where,
} from "firebase/firestore";
import { db } from "../config/firebase";

const COLLECTION = "tasks";
const tasksRef = () => collection(db, COLLECTION);

/**
 * Fetch all tasks ordered by createdAt descending.
 */
export async function getAllTasks() {
  const q = query(tasksRef(), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
    isCompleted: doc.data().isCompleted ?? false,
  }));
}

/**
 * Create a new task. Uses the task's own id as the Firestore document ID
 * so it stays consistent with the uuid generated in taskHelpers.
 */
export async function createTask(task) {
  const docRef = doc(db, COLLECTION, task.id);
  await setDoc(docRef, {
    id: task.id,
    title: task.title,
    category: task.category,
    priority: task.priority,
    deadline: task.deadline || null,
    isCompleted: task.isCompleted ?? false,
    createdAt: task.createdAt,
  });
  return task;
}

/**
 * Update specific fields of a task.
 */
export async function updateTask(id, updates) {
  const docRef = doc(db, COLLECTION, id);
  await updateDoc(docRef, {
    ...(updates.title     !== undefined && { title:       updates.title }),
    ...(updates.category  !== undefined && { category:    updates.category }),
    ...(updates.priority  !== undefined && { priority:    updates.priority }),
    ...(updates.deadline  !== undefined && { deadline:    updates.deadline || null }),
    ...(updates.isCompleted !== undefined && { isCompleted: updates.isCompleted }),
  });
}

/**
 * Delete a single task by ID.
 */
export async function deleteTask(id) {
  await deleteDoc(doc(db, COLLECTION, id));
}

/**
 * Delete all completed tasks in a single batch write.
 */
export async function clearCompletedTasks() {
  const q = query(tasksRef(), where("isCompleted", "==", true));
  const snapshot = await getDocs(q);
  const batch = writeBatch(db);
  snapshot.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
}
