import React from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";

interface SearchBarProps {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
  autoFocus?: boolean;
}

export function SearchBar({ placeholder, value, onChangeText, onPress, autoFocus }: SearchBarProps) {
  const { colors } = useTheme();
  const content = (
    <>
      <Ionicons name="search" size={18} color={colors.muted} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        autoFocus={autoFocus}
        style={[styles.input, { color: colors.text }]}
      />
    </>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {content}
      </Pressable>
    );
  }
  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  input: { flex: 1, fontSize: 14, padding: 0 },
});
