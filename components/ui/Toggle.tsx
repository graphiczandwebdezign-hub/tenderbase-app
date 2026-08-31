import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";

interface ToggleProps {
  value: boolean;
  onPress: () => void;
}

export function Toggle({ value, onPress }: ToggleProps) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.toggle, { backgroundColor: value ? colors.primary : colors.border }]}>
      <View style={[styles.knob, { transform: [{ translateX: value ? 20 : 0 }] }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toggle: { width: 44, height: 24, borderRadius: 12, justifyContent: "center", paddingHorizontal: 2 },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#fff", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 2, elevation: 2 },
});
