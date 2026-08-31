import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { MatchScore } from "@/components/ui/MatchScore";
import { MetadataRow } from "@/components/ui/MetadataRow";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DocCard } from "@/components/cards/DocCard";
import { Button } from "@/components/ui/Button";
import { StickyCTA } from "@/components/layout/StickyCTA";
import { useToast } from "@/context/ToastContext";
import { getTenderById } from "@/data/tenders";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";

export default function TenderDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const router = useRouter();
  const { showToast } = useToast();
  const tender = getTenderById(id || "1");
  const [saved, setSaved] = useState(tender?.saved ?? false);

  if (!tender) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: colors.text }}>Tender not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader
        title=""
        showBack
        rightActions={
          <>
            <Pressable onPress={() => { setSaved(!saved); showToast(saved ? "Tender removed" : "Tender saved"); }} style={{ width: 40, height: 40, justifyContent: "center", alignItems: "center" }}>
              <Ionicons name={saved ? "bookmark" : "bookmark-outline"} size={22} color={colors.text} />
            </Pressable>
            <Pressable onPress={() => showToast("Share link copied")} style={{ width: 40, height: 40, justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="share-outline" size={22} color={colors.text} />
            </Pressable>
          </>
        }
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <Text style={styles.category}>{tender.category.toUpperCase()}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{tender.title}</Text>
        <Text style={[styles.org, { color: colors.muted }]}>{tender.organisation}</Text>
        <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap", marginTop: 12, marginBottom: 16 }}>
          <StatusBadge status={tender.status} />
          <Badge label={`${tender.daysLeft} DAYS LEFT`} variant={tender.daysLeft <= 3 ? "danger" : "warning"} />
          <Chip label={tender.closingDate} />
        </View>
        {tender.matchScore && (
          <Card style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
              <MatchScore score={tender.matchScore} label={tender.matchLabel} size="md" />
              <View>
                <Text style={{ fontSize: 15, fontWeight: "600", color: colors.text }}>Opportunity Match</Text>
                <Text style={{ fontSize: 12, fontWeight: "600", color: colors.primary }}>{tender.matchLabel}</Text>
              </View>
            </View>
            {tender.matchReasons && (
              <>
                <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 12 }} />
                <Text style={{ fontSize: 12, color: colors.muted, marginBottom: 8 }}>Potential reasons</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  {tender.matchReasons.map((r) => (
                    <Chip key={r} label={r} color={colors.primary} bgColor={colors.primaryLight} />
                  ))}
                </View>
              </>
            )}
          </Card>
        )}
        <Text style={[styles.label, { color: colors.muted }]}>KEY INFORMATION</Text>
        <Card style={{ marginBottom: 16 }}>
          <MetadataRow label="Organisation" value={tender.organisation} />
          <MetadataRow label="Province" value={tender.province} />
          <MetadataRow label="Tender type" value={tender.tenderType} />
          <MetadataRow label="Status" value={tender.status} valueColor={colors.success} />
          <MetadataRow label="Closing date" value={tender.closingDate} />
          <MetadataRow label="Reference" value={tender.reference} />
          <MetadataRow label="Published" value={tender.publishedDate} />
        </Card>
        <Text style={[styles.label, { color: colors.muted }]}>DESCRIPTION</Text>
        <Card style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 14, lineHeight: 22, color: colors.text }}>{tender.description}</Text>
        </Card>
        <Text style={[styles.label, { color: colors.muted }]}>CATEGORIES</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          <Chip label="ICT Hardware" />
          <Chip label="Supply & Delivery" />
          <Chip label="Government" />
        </View>
        {tender.documents.length > 0 && (
          <>
            <Text style={[styles.label, { color: colors.muted }]}>DOCUMENTS</Text>
            {tender.documents.map((doc) => (
              <DocCard key={doc.id} document={doc} onPress={() => showToast(doc.downloaded ? "Opening document..." : "Downloading...")} />
            ))}
          </>
        )}
      </ScrollView>
      <StickyCTA>
        <Button
          label={saved ? "Saved" : "Save"}
          onPress={() => { setSaved(!saved); showToast(saved ? "Tender removed" : "Tender saved"); }}
          variant="secondary"
          icon={saved ? "bookmark" : "bookmark-outline"}
        />
        <View style={{ flex: 1 }}>
          <Button label="Open Original Tender" onPress={() => showToast("Opening original tender...")} variant="primary" size="full" icon="open-outline" />
        </View>
      </StickyCTA>
    </View>
  );
}

const styles = StyleSheet.create({
  category: { fontSize: 11, fontWeight: "600", letterSpacing: 0.5, color: "#2563EB" },
  title: { fontSize: 24, fontWeight: "700", marginTop: 8, lineHeight: 30 },
  org: { fontSize: 14, marginTop: 4 },
  label: { fontSize: 11, fontWeight: "600", letterSpacing: 0.4, marginBottom: 12 },
});
