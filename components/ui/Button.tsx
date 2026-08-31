import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";
import { typography } from "@/constants/typography";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "default" | "sm" | "full";

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
}

export function Button({ label, onPress, variant = "primary", size = "default", icon, disabled, loading }: ButtonProps) {
  const { colors } = useTheme();
  const isFull = size === "full";
  const isSm = size === "sm";

  const bgColor = {
    primary: colors.primary,
    secondary: colors.surface,
    ghost: "transparent",
    danger: colors.dangerLight,
  }[variant];

  const textColor = {
    primary: "#fff",
    secondary: colors.text,
    ghost: colors.primary,
    danger: colors.danger,
  }[variant];

  const borderColor = variant === "secondary" ? colors.border : "transparent";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bgColor, borderColor, opacity: (disabled || loading) ? 0.5 : pressed ? 0.85 : 1 },
        isFull && styles.full,
        isSm && styles.sm,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <>
          {icon && <Ionicons name={icon} size={isSm ? 14 : 18} color={textColor} style={{ marginRight: 6 }} />}
          <Text style={[styles.label, { color: textColor }, isSm && styles.labelSm]}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: radius.md,
    borderWidth: 1,
    minHeight: 44,
  },
  full: { width: "100%" },
  sm: { paddingVertical: 8, paddingHorizontal: 14, minHeight: 36 },
  label: { ...typography.button },
  labelSm: { fontSize: 13 },
});
