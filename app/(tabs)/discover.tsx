import React, { useState } from "react";
import { View, Text, FlatList, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { TenderCard } from "@/components/cards/TenderCard";
import { FilterPill } from "@/components/ui/FilterPill";
import { Button } from "@/components/ui/Button";
import { BottomSheet } from "@/components/navigation/BottomSheet";
import { useToast } from "@/context/ToastContext";
import { mockTenders } from "@/data/tenders";
import { spacing } from "@/constants/spacing";

export default function Discover() {
  const { colors } = useTheme();
  const router = useRouter();
  const { showToast } = useToast();
  const [tenders, setTenders] = useState(mockTenders);
  const [activePill, setActivePill] = useState("All");
  const [filterSheet, setFilterSheet] = useState(false);
  const [sortSheet, setSortSheet] = useState(false);

  const pills = ["All", "For You", "Closing Soon", "New", "Saved"];
  const sortOptions = ["Most relevant", "Newest", "Closing soonest", "Recently updated", "A–Z"];

  const toggleSave = (id: string) => {
    setTenders((prev) => prev.map((t) => (t.id === id ? { ...t, saved: !t.saved } : t)));
    const t = tenders.find((x) => x.id === id);
    showToast(t?.saved ? "Tender removed" : "Tender saved");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Discover" showBack backTo="/(tabs)/home" rightActions={
        <Pressable onPress={() => router.push("/search" as any)} style={{ width: 40, height: 40, justifyContent: "center", alignItems: "center" }}>
          <Ionicons name="search-outline" size={22} color={colors.text} />
        </Pressable>
      } />
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 12, color: colors.muted }}><Text style={{ fontWeight: "700", color: colors.text }}>674</Text> opportunities</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Button label="Sort" variant="secondary" size="sm" icon="options-outline" onPress={() => setSortSheet(true)} />
            <Button label="Filters" variant="secondary" size="sm" icon="filter" onPress={() => setFilterSheet(true)} />
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {pills.map((p) => (
              <FilterPill key={p} label={p} active={activePill === p} onPress={() => setActivePill(p)} />
            ))}
          </View>
        </ScrollView>
      </View>
      <FlatList
        data={tenders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 16 }}>
            <TenderCard tender={item} onPress={() => router.push(`/detail/${item.id}` as any)} onSave={() => toggleSave(item.id)} urgent={item.daysLeft <= 5} />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 32 }}
      />
      <BottomSheet visible={filterSheet} onClose={() => setFilterSheet(false)} title="Filters">
        <Text style={{ fontSize: 11, fontWeight: "600", color: colors.muted, marginBottom: 8 }}>CATEGORY</Text>
        <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {["ICT", "Construction", "Security", "Engineering"].map((c) => (
            <FilterPill key={c} label={c} active={c === "ICT"} onPress={() => {}} />
          ))}
        </View>
        <Text style={{ fontSize: 11, fontWeight: "600", color: colors.muted, marginBottom: 8 }}>CLOSING DATE</Text>
        <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {["Any time", "Next 7 days", "Next 14 days", "Next 30 days", "Custom"].map((c) => (
            <FilterPill key={c} label={c} active={c === "Next 7 days"} onPress={() => {}} />
          ))}
        </View>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 8 }}>
          <Button label="Reset" variant="secondary" size="full" onPress={() => setFilterSheet(false)} />
          <Button label="Apply Filters (3)" variant="primary" size="full" onPress={() => { setFilterSheet(false); showToast("Filters applied"); }} />
        </View>
      </BottomSheet>
      <BottomSheet visible={sortSheet} onClose={() => setSortSheet(false)} title="Sort by">
        {sortOptions.map((opt, i) => (
          <Pressable key={opt} onPress={() => { setSortSheet(false); }} style={({ pressed }) => [styles.sortRow, pressed && { opacity: 0.7 }]}>
            <Text style={{ fontSize: 14, fontWeight: i === 0 ? "600" : "400", color: i === 0 ? colors.primary : colors.text }}>{opt}</Text>
            {i === 0 && <Ionicons name="checkmark" size={20} color={colors.primary} />}
          </Pressable>
        ))}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  sortRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 14 },
});
