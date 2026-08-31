import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";

interface ChipProps {
  label: string;
  color?: string;
  bgColor?: string;
  onClose?: () => void;
}

export function Chip({ label, color, bgColor, onClose }: ChipProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.chip, { backgroundColor: bgColor || colors.surface2 }]}>
      <Text style={{ fontSize: 11, fontWeight: "500", color: color || colors.muted }}>{label}</Text>
      {onClose && (
        <Pressable onPress={onClose}>
          <Ionicons name="close" size={12} color={color || colors.muted} style={{ marginLeft: 4 }} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
});
