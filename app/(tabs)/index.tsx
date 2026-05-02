// import { Image } from 'expo-image';
// import { Platform, StyleSheet } from 'react-native';

// import { HelloWave } from '@/components/hello-wave';
// import ParallaxScrollView from '@/components/parallax-scroll-view';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { Link } from 'expo-router';

// export default function HomeScreen() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <Link href={"/modal" as any}>
//           <Link.Trigger>
//             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//           </Link.Trigger>
//           <Link.Preview />
//           <Link.Menu>
//             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//             <Link.MenuAction
//               title="Share"
//               icon="square.and.arrow.up"
//               onPress={() => alert('Share pressed')}
//             />
//             <Link.Menu title="More" icon="ellipsis">
//               <Link.MenuAction
//                 title="Delete"
//                 icon="trash"
//                 destructive
//                 onPress={() => alert('Delete pressed')}
//               />
//             </Link.Menu>
//           </Link.Menu>
//         </Link>

//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });
// app/(tabs)/index.tsx
import { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar,
} from "react-native";
import { useTasks }     from "../../hooks/useTasks";
import { useFilter }    from "../../hooks/useFilter";
import Navbar           from "../../components/Navbar";
import TaskForm         from "../../components/TaskForm";
import SearchFilter     from "../../components/SearchFilter";
import TaskList         from "../../components/TaskList";
import ExportButton     from "../../components/ExportButton";

export default function HomeScreen() {
  const { tasks, loading, addTask, editTask, deleteTask, toggleTask, clearDone } = useTasks();
  const {
    searchQuery,    setSearchQuery,
    filterCategory, setFilterCategory,
    filterPriority, setFilterPriority,
    showCompleted,  setShowCompleted,
    filteredTasks,
    stats,
  } = useFilter(tasks);

  const [editingTask, setEditingTask] = useState(null);

  const progressPct = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#4f46e5" />
      <Navbar stats={stats} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

        {stats.total > 0 && (
          <View style={styles.progressWrap}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabel}>Progress</Text>
              <Text style={styles.progressLabel}>{progressPct}% complete</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
            </View>
          </View>
        )}

        <TaskForm
          onAdd={addTask}
          editingTask={editingTask}
          onEdit={editTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <SearchFilter
          searchQuery={searchQuery}       setSearchQuery={setSearchQuery}
          filterCategory={filterCategory} setFilterCategory={setFilterCategory}
          filterPriority={filterPriority} setFilterPriority={setFilterPriority}
          showCompleted={showCompleted}   setShowCompleted={setShowCompleted}
        />

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardTitleRow}>
              <Text style={styles.cardTitle}>Tasks</Text>
              {filteredTasks.length !== stats.total && (
                <Text style={styles.cardCount}> ({filteredTasks.length} shown)</Text>
              )}
            </View>
            <View style={styles.cardActions}>
              <ExportButton tasks={filteredTasks} />
              {stats.completed > 0 && (
                <TouchableOpacity onPress={clearDone} style={styles.clearBtn}>
                  <Text style={styles.clearBtnText}>🗑 Clear Done</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {loading ? (
            <View style={styles.loadingWrap}>
              <Text style={styles.loadingText}>Loading tasks from Firebase…</Text>
            </View>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onEdit={setEditingTask}
              onDelete={deleteTask}
            />
          )}
        </View>

        <Text style={styles.footer}>TodoPro · Powered by Firebase</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:    { flex: 1, backgroundColor: "#f5f3ff" },
  scroll:  { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  progressWrap: { marginBottom: 14 },
  progressLabels: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  progressLabel: { fontSize: 11, color: "#6b7280" },
  progressTrack: { height: 8, backgroundColor: "#e5e7eb", borderRadius: 4, overflow: "hidden" },
  progressFill:  { height: "100%", backgroundColor: "#4f46e5", borderRadius: 4 },
  card: { backgroundColor: "#fff", borderRadius: 14, padding: 14, borderWidth: 1, borderColor: "#ede9fe" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  cardTitleRow: { flexDirection: "row", alignItems: "center" },
  cardTitle:    { fontSize: 13, fontWeight: "700", color: "#374151" },
  cardCount:    { fontSize: 13, color: "#7c3aed" },
  cardActions:  { flexDirection: "row", gap: 8, alignItems: "center" },
  clearBtn:     { backgroundColor: "#fee2e2", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  clearBtnText: { fontSize: 11, color: "#dc2626", fontWeight: "700" },
  loadingWrap:  { paddingVertical: 40, alignItems: "center" },
  loadingText:  { fontSize: 13, color: "#9ca3af" },
  footer:       { textAlign: "center", marginTop: 24, fontSize: 11, color: "#9ca3af" },
});