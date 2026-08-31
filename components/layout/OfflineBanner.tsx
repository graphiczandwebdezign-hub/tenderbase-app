import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { spacing } from "@/constants/spacing";

export function OfflineBanner() {
  const { colors } = useTheme();
  return (
    <View style={[styles.banner, { backgroundColor: colors.warningLight }]}>
      <Ionicons name="cloud-offline" size={18} color={colors.warning} />
      <Text style={{ fontSize: 12, fontWeight: "500", color: colors.warning, flex: 1 }}>
        You are offline. Showing your latest cached opportunities.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingVertical: 10 },
});
