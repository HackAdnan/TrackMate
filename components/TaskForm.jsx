// components/TaskForm.jsx
import { useState, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Platform, ScrollView,
} from "react-native";
import { CATEGORIES, PRIORITIES } from "../utils/taskHelpers";

const EMPTY_FORM = { title: "", category: "General", priority: "medium", deadline: "" };

export default function TaskForm({ onAdd, editingTask, onEdit, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title:    editingTask.title,
        category: editingTask.category,
        priority: editingTask.priority,
        deadline: editingTask.deadline || "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingTask]);

  const isEditing = Boolean(editingTask);
  const canSubmit = form.title.trim().length >= 3;

  const handleSubmit = () => {
    if (!canSubmit) return;
    if (isEditing) {
      onEdit(editingTask.id, form);
      onCancelEdit();
    } else {
      onAdd(form);
    }
    setForm(EMPTY_FORM);
  };

  return (
    <View style={[styles.card, isEditing ? styles.cardEdit : styles.cardAdd]}>
      <Text style={styles.heading}>
        {isEditing ? "✏️  Edit Task" : "➕  Add New Task"}
      </Text>

      {/* Title */}
      <TextInput
        value={form.title}
        onChangeText={(v) => setForm({ ...form, title: v })}
        placeholder="What needs to be done?"
        placeholderTextColor="#9ca3af"
        style={styles.input}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />

      {/* Category pills */}
      <Text style={styles.label}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillRow}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setForm({ ...form, category: c })}
            style={[styles.pill, form.category === c && styles.pillActive]}
          >
            <Text style={[styles.pillText, form.category === c && styles.pillTextActive]}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Priority pills */}
      <Text style={styles.label}>Priority</Text>
      <View style={styles.pillRowStatic}>
        {PRIORITIES.map((p) => (
          <TouchableOpacity
            key={p.value}
            onPress={() => setForm({ ...form, priority: p.value })}
            style={[
              styles.pill,
              form.priority === p.value && { backgroundColor: p.bg, borderColor: p.border, borderWidth: 1 },
            ]}
          >
            <Text style={[
              styles.pillText,
              form.priority === p.value && { color: p.color, fontWeight: "700" },
            ]}>
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Deadline */}
      <Text style={styles.label}>Deadline (YYYY-MM-DD)</Text>
      <TextInput
        value={form.deadline}
        onChangeText={(v) => setForm({ ...form, deadline: v })}
        placeholder="e.g. 2025-12-31"
        placeholderTextColor="#9ca3af"
        style={styles.input}
        keyboardType={Platform.OS === "ios" ? "numbers-and-punctuation" : "default"}
      />

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={!canSubmit}
          style={[
            styles.btn,
            isEditing ? styles.btnEdit : styles.btnAdd,
            !canSubmit && styles.btnDisabled,
          ]}
        >
          <Text style={styles.btnText}>
            {isEditing ? "💾  Save Changes" : "➕  Add Task"}
          </Text>
        </TouchableOpacity>

        {isEditing && (
          <TouchableOpacity onPress={onCancelEdit} style={styles.btnCancel}>
            <Text style={styles.btnCancelText}>✕ Cancel</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
  },
  cardAdd: { borderColor: "#c4b5fd", backgroundColor: "#f5f3ff" },
  cardEdit: { borderColor: "#fbbf24", backgroundColor: "#fffbeb" },
  heading: { fontSize: 14, fontWeight: "700", color: "#4c1d95", marginBottom: 10 },
  label: { fontSize: 12, color: "#6b7280", marginBottom: 6, marginTop: 10 },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#c4b5fd",
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#1f2937",
  },
  pillRow: { flexDirection: "row" },
  pillRowStatic: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  pill: {
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  pillActive: { backgroundColor: "#4f46e5" },
  pillText: { fontSize: 12, color: "#374151" },
  pillTextActive: { color: "#fff", fontWeight: "700" },
  actions: { flexDirection: "row", gap: 10, marginTop: 14 },
  btn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },
  btnAdd:      { backgroundColor: "#4f46e5" },
  btnEdit:     { backgroundColor: "#d97706" },
  btnDisabled: { opacity: 0.45 },
  btnText:     { color: "#fff", fontWeight: "700", fontSize: 13 },
  btnCancel: {
    backgroundColor: "#e5e7eb",
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  btnCancelText: { color: "#374151", fontWeight: "600", fontSize: 13 },
});
