// components/Navbar.jsx
import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Navbar({ stats }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.nav, { paddingTop: insets.top + 10 }]}>
      <View style={styles.brand}>
        <Text style={styles.icon}>📋</Text>
        <Text style={styles.title}>TrackMate</Text>
        <Text style={styles.subtitle}>Smart Task Manager</Text>
      </View>

      {stats && (
        <View style={styles.statsRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeNum}>{stats.total}</Text>
            <Text style={styles.badgeLabel}>Total</Text>
          </View>
          <View style={[styles.badge, styles.badgeDone]}>
            <Text style={styles.badgeNum}>{stats.completed}</Text>
            <Text style={styles.badgeLabel}>Done</Text>
          </View>
          <View style={[styles.badge, styles.badgePending]}>
            <Text style={styles.badgeNum}>{stats.pending}</Text>
            <Text style={styles.badgeLabel}>Pending</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    backgroundColor: "#4f46e5",
    paddingHorizontal: 16,
    paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  icon: { fontSize: 22 },
  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
  subtitle: {
    color: "#c7d2fe",
    fontSize: 11,
    display: "none",
  },
  statsRow: {
    flexDirection: "row",
    gap: 6,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: "center",
  },
  badgeDone:    { backgroundColor: "rgba(34,197,94,0.35)" },
  badgePending: { backgroundColor: "rgba(234,179,8,0.35)" },
  badgeNum: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  badgeLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 9,
  },
});
