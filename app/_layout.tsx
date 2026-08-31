import { Stack } from "expo-router";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="search" />
          <Stack.Screen name="detail/[id]" />
          <Stack.Screen name="downloads" />
          <Stack.Screen name="categories" />
          <Stack.Screen name="provinces" />
          <Stack.Screen name="criteria" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="profile" />
        </Stack>
      </ToastProvider>
    </ThemeProvider>
  );
}
