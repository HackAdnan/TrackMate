// components/TaskItem.jsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { PRIORITIES, CATEGORY_COLORS, isOverdue, formatDeadline } from "../utils/taskHelpers";

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const priorityInfo = PRIORITIES.find((p) => p.value === task.priority);
  const overdue = isOverdue(task.deadline) && !task.isCompleted;
  const deadlineLabel = formatDeadline(task.deadline);
  const catColor = CATEGORY_COLORS[task.category] || CATEGORY_COLORS.General;

  return (
    <View style={[
      styles.card,
      task.isCompleted ? styles.cardDone : overdue ? styles.cardOverdue : styles.cardNormal,
    ]}>
      {/* Checkbox + Content */}
      <TouchableOpacity
        onPress={() => onToggle(task.id)}
        style={styles.checkbox}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <View style={[styles.checkCircle, task.isCompleted && styles.checkCircleDone]}>
          {task.isCompleted && <Text style={styles.checkMark}>✓</Text>}
        </View>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, task.isCompleted && styles.titleDone]}>
          {task.title}
        </Text>

        {/* Badges */}
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: catColor.bg }]}>
            <Text style={[styles.badgeText, { color: catColor.text }]}>{task.category}</Text>
          </View>

          {priorityInfo && (
            <View style={[styles.badge, { backgroundColor: priorityInfo.bg, borderWidth: 1, borderColor: priorityInfo.border }]}>
              <Text style={[styles.badgeText, { color: priorityInfo.color }]}>{priorityInfo.label}</Text>
            </View>
          )}

          {deadlineLabel && (
            <View style={[styles.badge, overdue ? styles.badgeOverdue : styles.badgeDeadline]}>
              <Text style={[styles.badgeText, overdue ? styles.badgeOverdueText : styles.badgeDeadlineText]}>
                {overdue ? "⚠ " : "🕐 "}{deadlineLabel}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => onEdit(task)}
          style={styles.actionBtn}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(task.id)}
          style={styles.actionBtn}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    gap: 10,
  },
  cardNormal:  { backgroundColor: "#fff",     borderColor: "#ede9fe" },
  cardDone:    { backgroundColor: "#f9fafb",  borderColor: "#e5e7eb", opacity: 0.75 },
  cardOverdue: { backgroundColor: "#fef2f2",  borderColor: "#fecaca" },

  checkbox: { paddingTop: 2 },
  checkCircle: {
    width: 22, height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#a78bfa",
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircleDone: { backgroundColor: "#4f46e5", borderColor: "#4f46e5" },
  checkMark: { color: "#fff", fontSize: 12, fontWeight: "700" },

  content: { flex: 1 },
  title: { fontSize: 14, fontWeight: "600", color: "#1f2937", flexWrap: "wrap" },
  titleDone: { textDecorationLine: "line-through", color: "#9ca3af" },

  badges: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
  badge: {
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: { fontSize: 11, fontWeight: "600" },
  badgeDeadline: { backgroundColor: "#e0f2fe" },
  badgeDeadlineText: { color: "#0369a1" },
  badgeOverdue: { backgroundColor: "#fee2e2" },
  badgeOverdueText: { color: "#dc2626" },

  actions: { flexDirection: "column", gap: 6, paddingTop: 2 },
  actionBtn: { padding: 4 },
  editIcon:   { fontSize: 14 },
  deleteIcon: { fontSize: 14 },
});
