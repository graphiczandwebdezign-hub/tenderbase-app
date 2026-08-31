import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";
import { MatchScore } from "@/components/ui/MatchScore";
import { Badge } from "@/components/ui/Badge";
import { Tender } from "@/types";

interface TenderCardProps {
  tender: Tender;
  onPress: () => void;
  onSave?: () => void;
  urgent?: boolean;
}

export function TenderCard({ tender, onPress, onSave, urgent }: TenderCardProps) {
  const { colors } = useTheme();
  const isUrgent = tender.daysLeft <= 5;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border, borderLeftColor: urgent ? (tender.daysLeft <= 3 ? colors.danger : colors.warning) : colors.border, borderLeftWidth: urgent ? 3 : 1, opacity: pressed ? 0.95 : 1 },
      ]}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={styles.category}>{tender.category.toUpperCase()}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          {isUrgent && <Badge label={`${tender.daysLeft} DAYS LEFT`} variant={tender.daysLeft <= 3 ? "danger" : "warning"} />}
          <Pressable onPress={(e) => { e.stopPropagation(); onSave?.(); }} style={styles.saveBtn}>
            <Ionicons name={tender.saved ? "bookmark" : "bookmark-outline"} size={20} color={tender.saved ? colors.primary : colors.muted} />
          </Pressable>
        </View>
      </View>
      <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{tender.title}</Text>
      <Text style={[styles.org, { color: colors.muted }]}>{tender.organisation}</Text>
      <View style={styles.meta}>
        <View style={styles.metaItem}>
          <Ionicons name="location-outline" size={13} color={colors.muted} />
          <Text style={[styles.metaText, { color: colors.muted }]}>{tender.province}</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={13} color={colors.muted} />
          <Text style={[styles.metaText, { color: colors.muted }]}>{tender.daysLeft} days left</Text>
        </View>
      </View>
      {tender.matchScore && (
        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <MatchScore score={tender.matchScore} label={tender.matchLabel} />
          <Text style={{ fontSize: 13, fontWeight: "600", color: colors.primary }}>View →</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.base, marginBottom: 12 },
  category: { fontSize: 11, fontWeight: "600", letterSpacing: 0.5, color: "#2563EB" },
  title: { fontSize: 15, fontWeight: "600", marginTop: 6, lineHeight: 21 },
  org: { fontSize: 13, marginTop: 4 },
  meta: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10, flexWrap: "wrap" },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 12 },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12, paddingTop: 12, borderTopWidth: 1 },
  saveBtn: { width: 36, height: 36, justifyContent: "center", alignItems: "center" },
});
