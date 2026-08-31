import React from "react";
import { Pressable, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";

interface CheckItemProps {
  label: string;
  checked: boolean;
  onPress: () => void;
}

export function CheckItem({ label, checked, onPress }: CheckItemProps) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={[styles.box, { backgroundColor: checked ? colors.primary : "transparent", borderColor: checked ? colors.primary : colors.border }]}>
        {checked && <Ionicons name="checkmark" size={14} color="#fff" />}
      </View>
      <Text style={{ fontSize: 14, fontWeight: "500", color: colors.text, flex: 1 }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "rgba(0,0,0,0.05)" },
  box: { width: 22, height: 22, borderRadius: radius.sm, borderWidth: 2, justifyContent: "center", alignItems: "center" },
});
