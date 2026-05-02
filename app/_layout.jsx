// app/_layout.jsx
import { SafeAreaProvider } from "react-native-safe-area-context";
import { TaskProvider } from "../context/TaskContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <TaskProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </TaskProvider>
    </SafeAreaProvider>
  );
}
