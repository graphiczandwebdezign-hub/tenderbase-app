import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: number | string;
  label: string;
  iconColor: string;
  iconBgColor: string;
}

export function StatCard({ icon, value, label, iconColor, iconBgColor }: StatCardProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.iconBox, { backgroundColor: iconBgColor }]}>
        <Ionicons name={icon} size={18} color={iconColor} />
      </View>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: radius.md, borderWidth: 1, padding: 14 },
  iconBox: { width: 32, height: 32, borderRadius: radius.sm, justifyContent: "center", alignItems: "center", marginBottom: 8 },
  value: { fontSize: 22, fontWeight: "700" },
  label: { fontSize: 11, fontWeight: "500", marginTop: 2 },
});
