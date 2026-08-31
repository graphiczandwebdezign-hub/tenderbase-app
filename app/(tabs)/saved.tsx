import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { TenderCard } from "@/components/cards/TenderCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Chip } from "@/components/ui/Chip";
import { useToast } from "@/context/ToastContext";
import { mockTenders } from "@/data/tenders";
import { spacing } from "@/constants/spacing";

export default function Saved() {
  const { colors } = useTheme();
  const router = useRouter();
  const { showToast } = useToast();
  const [tenders, setTenders] = useState(mockTenders);
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Closing Soon", "Recently Saved"];
  const saved = tenders.filter((t) => t.saved);
  const pipelineStages = ["Saved", "Reviewing", "Interested", "Bid", "Won", "Archived"];

  const toggleSave = (id: string) => {
    setTenders((prev) => prev.map((t) => (t.id === id ? { ...t, saved: !t.saved } : t)));
    showToast("Tender removed");
  };

  if (saved.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <AppHeader title="My Opportunities" showBack backTo="/(tabs)/home" />
        <View style={{ flex: 1, justifyContent: "center" }}>
          <EmptyState icon="bookmark-outline" title="No saved tenders" description="You haven't saved any opportunities yet. Tap the bookmark icon on any tender to save it here." actionText="Discover Tenders" onActionPress={() => router.push("/(tabs)/discover" as any)} />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="My Opportunities" showBack backTo="/(tabs)/home" />
      <View style={{ flexDirection: "row", paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.surface }}>
        {tabs.map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, { borderBottomColor: activeTab === tab ? colors.primary : "transparent" }]}>
            <Text style={{ fontSize: 13, fontWeight: activeTab === tab ? "600" : "400", color: activeTab === tab ? colors.primary : colors.muted }}>{tab}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 16 }}>
            <TenderCard tender={item} onPress={() => router.push(`/detail/${item.id}` as any)} onSave={() => toggleSave(item.id)} urgent={item.daysLeft <= 5} />
          </View>
        )}
        ListFooterComponent={
          <View style={{ padding: 16 }}>
            <Text style={{ fontSize: 11, fontWeight: "600", color: colors.muted, marginBottom: 8 }}>FUTURE PIPELINE</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {pipelineStages.map((s, i) => (
                <Chip key={s} label={s} color={i === 0 ? colors.primary : undefined} bgColor={i === 0 ? colors.primaryLight : undefined} />
              ))}
            </View>
            <Text style={{ fontSize: 11, color: colors.muted, marginTop: 12, lineHeight: 16 }}>Pipeline stages coming soon. TenderBase is designed to evolve into a full tender CRM.</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tab: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 2 },
});
