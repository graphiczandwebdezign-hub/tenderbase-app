import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { SearchBar } from "@/components/ui/SearchBar";
import { Chip } from "@/components/ui/Chip";

export default function Search() {
  const { colors } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const recentSearches = ["construction", "ICT", "security", "City of Cape Town"];
  const popularSearches = ["supply and delivery", "consulting services", "cleaning services", "construction", "security services"];
  const categories: { name: string; count: string; icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }[] = [
    { name: "ICT & Technology", count: "124 active tenders", icon: "hardware-chip-outline", color: colors.primary, bg: colors.primaryLight },
    { name: "Construction", count: "89 active tenders", icon: "business-outline", color: colors.warning, bg: colors.warningLight },
    { name: "Security", count: "56 active tenders", icon: "shield-outline", color: colors.info, bg: colors.infoLight },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Search" showBack backTo="/(tabs)/home" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <SearchBar placeholder="Search tenders, organisations or keywords" value={query} onChangeText={setQuery} autoFocus />
        <Text style={[styles.label, { color: colors.muted }]}>RECENT SEARCHES</Text>
        <View style={styles.chips}>
          {recentSearches.map((s) => (
            <Pressable key={s} onPress={() => setQuery(s)}><Chip label={s} /></Pressable>
          ))}
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 24 }]}>POPULAR SEARCHES</Text>
        <View style={styles.chips}>
          {popularSearches.map((s) => (
            <Pressable key={s} onPress={() => setQuery(s)}><Chip label={s} /></Pressable>
          ))}
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 24 }]}>SUGGESTED CATEGORIES</Text>
        <View style={{ backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border }}>
          {categories.map((cat, i) => (
            <Pressable key={cat.name} onPress={() => router.push("/(tabs)/discover")} style={({ pressed }) => [styles.listItem, { borderTopWidth: i > 0 ? 1 : 0, borderTopColor: colors.border, opacity: pressed ? 0.7 : 1 }]}>
              <View style={[styles.listIcon, { backgroundColor: cat.bg }]}><Ionicons name={cat.icon} size={18} color={cat.color} /></View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: "500", color: colors.text }}>{cat.name}</Text>
                <Text style={{ fontSize: 12, color: colors.muted }}>{cat.count}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 11, fontWeight: "600", marginBottom: 12 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  listItem: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  listIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
});
