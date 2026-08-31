import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";
import { TenderDocument } from "@/types";

interface DocCardProps {
  document: TenderDocument;
  onPress: () => void;
}

export function DocCard({ document, onPress }: DocCardProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: document.downloaded ? colors.success : colors.border, borderLeftWidth: document.downloaded ? 0 : 1 }]}>
      <View style={[styles.icon, { backgroundColor: document.downloaded ? colors.successLight : colors.dangerLight }]}>
        {document.downloaded ? (
          <Ionicons name="checkmark" size={18} color={colors.success} />
        ) : (
          <Text style={{ fontSize: 10, fontWeight: "700", color: colors.danger }}>{document.fileType}</Text>
        )}
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{document.name}</Text>
        <Text style={[styles.meta, { color: colors.muted }]}>{document.size} · {document.fileType}</Text>
      </View>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.btn, { opacity: pressed ? 0.7 : 1 }]}
      >
        <Text style={{ fontSize: 13, fontWeight: "600", color: document.downloaded ? colors.primary : colors.text }}>
          {document.downloaded ? "Open" : "Download"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: radius.md, borderWidth: 1, padding: 12, marginBottom: 8 },
  icon: { width: 40, height: 40, borderRadius: radius.sm, justifyContent: "center", alignItems: "center" },
  info: { flex: 1 },
  name: { fontSize: 13, fontWeight: "600" },
  meta: { fontSize: 11, marginTop: 2 },
  btn: { paddingHorizontal: 12, paddingVertical: 8 },
});
