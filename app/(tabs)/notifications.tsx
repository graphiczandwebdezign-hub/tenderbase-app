import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { NotificationItem } from "@/components/cards/NotificationItem";
import { useToast } from "@/context/ToastContext";
import { mockNotifications } from "@/data/notifications";
import { NotificationItem as NotificationItemType } from "@/types";

export default function Notifications() {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All marked as read");
  };

  const sections = [
    { label: "Today", filter: (n: NotificationItemType) => n.time.includes("minutes") || n.time.includes("hours") },
    { label: "Yesterday", filter: (n: NotificationItemType) => n.time === "Yesterday" },
    { label: "Earlier", filter: (n: NotificationItemType) => !n.time.includes("minutes") && !n.time.includes("hours") && n.time !== "Yesterday" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Notifications" showBack backTo="/(tabs)/home" rightActions={
        <Pressable onPress={markAllRead} style={{ paddingHorizontal: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: "500", color: colors.primary }}>Mark all read</Text>
        </Pressable>
      } />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        {sections.map((section) => {
          const items = notifications.filter(section.filter);
          if (items.length === 0) return null;
          return (
            <View key={section.label} style={{ marginBottom: 16 }}>
              <Text style={{ fontSize: 11, fontWeight: "600", color: colors.muted, marginBottom: 8 }}>{section.label.toUpperCase()}</Text>
              <View style={{ backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14 }}>
                {items.map((item) => (
                  <NotificationItem key={item.id} item={item} onPress={() => { setNotifications((prev) => prev.map((n) => n.id === item.id ? { ...n, read: true } : n)); }} />
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
