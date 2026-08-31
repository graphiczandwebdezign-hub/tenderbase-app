import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";

interface StatusBadgeProps {
  status: "Active" | "Closing Soon" | "Closed";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { colors } = useTheme();
  const config = {
    Active: { bg: colors.successLight, fg: colors.success },
    "Closing Soon": { bg: colors.warningLight, fg: colors.warning },
    Closed: { bg: colors.surface2, fg: colors.muted },
  };
  const { bg, fg } = config[status];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <View style={[styles.dot, { backgroundColor: fg }]} />
      <Text style={{ fontSize: 12, fontWeight: "600", color: fg }}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
