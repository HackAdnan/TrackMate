// components/TaskList.jsx
import { View, Text, StyleSheet } from "react-native";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>📋</Text>
        <Text style={styles.emptyTitle}>No tasks found</Text>
        <Text style={styles.emptySubtitle}>Add a task above or adjust your filters</Text>
      </View>
    );
  }

  return (
    <View>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
  },
  emptyIcon:     { fontSize: 48, marginBottom: 10 },
  emptyTitle:    { fontSize: 15, fontWeight: "600", color: "#6b7280" },
  emptySubtitle: { fontSize: 12, color: "#9ca3af", marginTop: 4 },
});
