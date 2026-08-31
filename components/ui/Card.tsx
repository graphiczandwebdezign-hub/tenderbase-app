import React from "react";
import { View, Pressable, StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";
import { shadows } from "@/constants/shadows";

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({ children, onPress, style }: CardProps) {
  const { colors } = useTheme();
  const content = (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
  if (onPress) {
    return <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.95 }}>{content}</Pressable>;
  }
  return content;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.base,
  },
});
