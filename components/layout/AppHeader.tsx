import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { spacing } from "@/constants/spacing";

interface AppHeaderProps {
  title: string;
  showBack?: boolean;
  backTo?: Href;
  showMenu?: boolean;
  onMenuPress?: () => void;
  rightActions?: React.ReactNode;
}

export function AppHeader({ title, showBack, backTo, showMenu, onMenuPress, rightActions }: AppHeaderProps) {
  const { colors } = useTheme();
  const router = useRouter();
  const handleBack = () => { if (backTo) router.push(backTo); else router.back(); };
  return (
    <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        {showBack && (
          <Pressable onPress={handleBack} style={styles.iconBtn} accessibilityRole="button" accessibilityLabel="Go back">
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </Pressable>
        )}
        {showMenu && (
          <Pressable onPress={onMenuPress} style={styles.iconBtn} accessibilityRole="button" accessibilityLabel="Open menu">
            <Ionicons name="menu" size={22} color={colors.text} />
          </Pressable>
        )}
        <Text style={{ fontSize: 18, fontWeight: "700", color: colors.text }}>{title}</Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>{rightActions}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  iconBtn: { width: 40, height: 40, justifyContent: "center", alignItems: "center" },
});
