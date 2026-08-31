import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "./Button";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionText?: string;
  onActionPress?: () => void;
}

export function EmptyState({ icon, title, description, actionText, onActionPress }: EmptyStateProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <View style={[styles.iconBox, { backgroundColor: colors.surface2 }]}>
        <Ionicons name={icon} size={28} color={colors.muted} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.desc, { color: colors.muted }]}>{description}</Text>
      {actionText && onActionPress && (
        <View style={{ marginTop: 16 }}>
          <Button label={actionText} onPress={onActionPress} size="sm" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", paddingVertical: 48, paddingHorizontal: 24 },
  iconBox: { width: 64, height: 64, borderRadius: radius.lg, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 17, fontWeight: "600" },
  desc: { fontSize: 13, marginTop: 6, textAlign: "center", maxWidth: 240, lineHeight: 20 },
});
