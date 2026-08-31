import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";

interface MatchScoreProps {
  score: number;
  label?: string;
  size?: "sm" | "md";
}

export function MatchScore({ score, label, size = "sm" }: MatchScoreProps) {
  const { colors } = useTheme();
  const dim = size === "md" ? 56 : 36;
  const fontSize = size === "md" ? 16 : 11;
  const isExcellent = score >= 85;
  const isGood = score >= 65 && score < 85;
  const ringColor = isExcellent ? colors.success : isGood ? colors.primary : colors.warning;

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <View
        style={{
          width: dim,
          height: dim,
          borderRadius: dim / 2,
          borderWidth: 3,
          borderColor: colors.border,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.surface,
        }}
      >
        <View style={{ position: "absolute", width: dim, height: dim, borderRadius: dim / 2, borderTopColor: ringColor, borderLeftColor: ringColor, borderBottomColor: "transparent", borderRightColor: "transparent", borderWidth: 3, transform: [{ rotate: `${score * 3.6}deg` }] }} />
        <Text style={{ fontSize, fontWeight: "700", color: ringColor, zIndex: 1 }}>{score}%</Text>
      </View>
      {label && <Text style={{ fontSize: 11, fontWeight: "600", color: ringColor }}>{label}</Text>}
    </View>
  );
}
