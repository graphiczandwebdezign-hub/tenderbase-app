import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { typography } from "@/constants/typography";

type Variant = "primary" | "success" | "warning" | "danger" | "info" | "neutral";

interface BadgeProps {
  label: string;
  variant?: Variant;
}

export function Badge({ label, variant = "neutral" }: BadgeProps) {
  const { colors } = useTheme();
  const colorMap = {
    primary: { bg: colors.primaryLight, fg: colors.primary },
    success: { bg: colors.successLight, fg: colors.success },
    warning: { bg: colors.warningLight, fg: colors.warning },
    danger: { bg: colors.dangerLight, fg: colors.danger },
    info: { bg: colors.infoLight, fg: colors.info },
    neutral: { bg: colors.surface2, fg: colors.muted },
  };
  const { bg, fg } = colorMap[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.sm },
  label: { ...typography.label, fontSize: 10 },
});
