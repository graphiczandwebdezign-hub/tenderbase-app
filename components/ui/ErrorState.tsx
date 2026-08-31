import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "./Button";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";

interface ErrorStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionText?: string;
  onActionPress?: () => void;
}

export function ErrorState({ icon, title, description, actionText, onActionPress }: ErrorStateProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <View style={[styles.iconBox, { backgroundColor: colors.dangerLight }]}>
        <Ionicons name={icon} size={24} color={colors.danger} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.desc, { color: colors.muted }]}>{description}</Text>
      {actionText && onActionPress && (
        <View style={{ marginTop: 16 }}>
          <Button label={actionText} onPress={onActionPress} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", paddingVertical: 40, paddingHorizontal: 24 },
  iconBox: { width: 56, height: 56, borderRadius: radius.lg, justifyContent: "center", alignItems: "center", marginBottom: 14 },
  title: { fontSize: 17, fontWeight: "600" },
  desc: { fontSize: 13, marginTop: 6, textAlign: "center", maxWidth: 240, lineHeight: 20 },
});
