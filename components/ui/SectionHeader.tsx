import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { typography } from "@/constants/typography";
import { spacing } from "@/constants/spacing";

interface SectionHeaderProps {
  title: string;
  linkText?: string;
  onLinkPress?: () => void;
}

export function SectionHeader({ title, linkText, onLinkPress }: SectionHeaderProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {linkText && onLinkPress && (
        <Pressable onPress={onLinkPress}>
          <Text style={[styles.link, { color: colors.primary }]}>{linkText}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.md },
  title: { ...typography.section, fontSize: 15 },
  link: { fontSize: 13, fontWeight: "500" },
});
