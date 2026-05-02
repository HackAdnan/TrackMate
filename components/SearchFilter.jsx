// components/SearchFilter.jsx
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { CATEGORIES, PRIORITIES } from "../utils/taskHelpers";

export default function SearchFilter({
  searchQuery,    setSearchQuery,
  filterCategory, setFilterCategory,
  filterPriority, setFilterPriority,
  showCompleted,  setShowCompleted,
}) {
  const hasActive = searchQuery || filterCategory || filterPriority || !showCompleted;

  const clearAll = () => {
    setSearchQuery("");
    setFilterCategory("");
    setFilterPriority("");
    setShowCompleted(true);
  };

  return (
    <View style={styles.container}>
      {/* Search */}
      <View style={styles.searchRow}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by title or category..."
          placeholderTextColor="#9ca3af"
          style={styles.searchInput}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Text style={styles.clearX}>✕</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Category filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillRow}>
        <TouchableOpacity
          onPress={() => setFilterCategory("")}
          style={[styles.pill, !filterCategory && styles.pillActive]}
        >
          <Text style={[styles.pillText, !filterCategory && styles.pillTextActive]}>All</Text>
        </TouchableOpacity>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setFilterCategory(filterCategory === c ? "" : c)}
            style={[styles.pill, filterCategory === c && styles.pillActive]}
          >
            <Text style={[styles.pillText, filterCategory === c && styles.pillTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Priority + Toggle row */}
      <View style={styles.bottomRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity
              key={p.value}
              onPress={() => setFilterPriority(filterPriority === p.value ? "" : p.value)}
              style={[
                styles.pill,
                filterPriority === p.value && { backgroundColor: p.bg, borderColor: p.border, borderWidth: 1 },
              ]}
            >
              <Text style={[
                styles.pillText,
                filterPriority === p.value && { color: p.color, fontWeight: "700" },
              ]}>
                {p.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          onPress={() => setShowCompleted(!showCompleted)}
          style={[styles.toggleBtn, showCompleted && styles.toggleBtnOn]}
        >
          <Text style={[styles.toggleText, showCompleted && styles.toggleTextOn]}>
            {showCompleted ? "✓ Done" : "Hide Done"}
          </Text>
        </TouchableOpacity>
      </View>

      {hasActive && (
        <TouchableOpacity onPress={clearAll} style={styles.clearBtn}>
          <Text style={styles.clearBtnText}>✕ Clear All Filters</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  searchIcon:  { fontSize: 13, marginRight: 6 },
  searchInput: { flex: 1, paddingVertical: 9, fontSize: 13, color: "#1f2937" },
  clearX:      { color: "#9ca3af", fontSize: 14, paddingLeft: 6 },

  pillRow: { flexDirection: "row", marginBottom: 8 },
  pill: {
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 6,
  },
  pillActive:    { backgroundColor: "#4f46e5" },
  pillText:      { fontSize: 12, color: "#374151" },
  pillTextActive: { color: "#fff", fontWeight: "700" },

  bottomRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  toggleBtn: {
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  toggleBtnOn:  { backgroundColor: "#dcfce7" },
  toggleText:   { fontSize: 12, color: "#374151" },
  toggleTextOn: { color: "#15803d", fontWeight: "700" },

  clearBtn: { alignSelf: "flex-end", marginTop: 8 },
  clearBtnText: { fontSize: 12, color: "#ef4444", fontWeight: "600" },
});
