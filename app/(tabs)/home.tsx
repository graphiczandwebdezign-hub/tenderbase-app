import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { SearchBar } from "@/components/ui/SearchBar";
import { StatCard } from "@/components/ui/StatCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TenderCard } from "@/components/cards/TenderCard";
import { Drawer } from "@/components/layout/Drawer";
import { AppHeader } from "@/components/layout/AppHeader";
import { useToast } from "@/context/ToastContext";
import { mockTenders, recommendedTenders, closingSoonTenders } from "@/data/tenders";
import { spacing } from "@/constants/spacing";

export default function Home() {
  const { colors } = useTheme();
  const router = useRouter();
  const { showToast } = useToast();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [tenders, setTenders] = useState(mockTenders);

  const toggleSave = (id: string) => {
    setTenders((prev) => prev.map((t) => (t.id === id ? { ...t, saved: !t.saved } : t)));
    const t = tenders.find((x) => x.id === id);
    showToast(t?.saved ? "Tender removed" : "Tender saved");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader
        title="TenderBase"
        showMenu
        onMenuPress={() => setDrawerVisible(true)}
        rightActions={
          <Pressable onPress={() => router.push("/(tabs)/notifications" as any)} style={{ width: 40, height: 40, justifyContent: "center", alignItems: "center" }}>
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
          </Pressable>
        }
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <View style={{ marginBottom: 4 }}>
          <Text style={{ fontSize: 12, color: colors.muted }}>Good morning,</Text>
          <Text style={{ fontSize: 16, fontWeight: "600", color: colors.text }}>Lee</Text>
        </View>
        <SearchBar placeholder="Search tenders, organisations or keywords" onPress={() => router.push("/search" as any)} />
        <View style={styles.statsRow}>
          <StatCard icon="add-circle" value={24} label="New" iconColor={colors.primary} iconBgColor={colors.primaryLight} />
          <StatCard icon="time" value={8} label="Closing soon" iconColor={colors.warning} iconBgColor={colors.warningLight} />
        </View>
        <View style={[styles.statsRow, { marginTop: -8 }]}>
          <StatCard icon="bookmark" value={17} label="Saved" iconColor={colors.info} iconBgColor={colors.infoLight} />
          <StatCard icon="checkmark-circle" value={32} label="Matches" iconColor={colors.success} iconBgColor={colors.successLight} />
        </View>
        <SectionHeader title="Recommended for you" linkText="View all" onLinkPress={() => router.push("/(tabs)/discover" as any)} />
        {recommendedTenders().map((t) => (
          <TenderCard key={t.id} tender={tenders.find((x) => x.id === t.id) ?? t} onPress={() => router.push(`/detail/${t.id}` as any)} onSave={() => toggleSave(t.id)} />
        ))}
        <View style={{ marginTop: 24 }}>
          <SectionHeader title="Closing soon" linkText="View all" onLinkPress={() => router.push("/(tabs)/discover" as any)} />
          {closingSoonTenders().map((t) => (
            <TenderCard key={t.id} tender={tenders.find((x) => x.id === t.id) ?? t} onPress={() => router.push(`/detail/${t.id}` as any)} onSave={() => toggleSave(t.id)} urgent />
          ))}
        </View>
        <View style={{ marginTop: 24 }}>
          <SectionHeader title="Recent activity" />
          <Pressable onPress={() => router.push("/detail/1" as any)} style={({ pressed }) => [styles.activityRow, { opacity: pressed ? 0.7 }]}>
            <View style={[styles.activityIcon, { backgroundColor: colors.primaryLight }]}><Ionicons name="eye-outline" size={18} color={colors.primary} /></View>
            <View><Text style={{ fontSize: 14, fontWeight: "500", color: colors.text }}>Recently viewed</Text><Text style={{ fontSize: 12, color: colors.muted }}>Supply and Delivery of ICT Hardware</Text></View>
          </Pressable>
          <Pressable onPress={() => router.push("/(tabs)/saved" as any)} style={({ pressed }) => [styles.activityRow, { opacity: pressed ? 0.7 }]}>
            <View style={[styles.activityIcon, { backgroundColor: colors.infoLight }]}><Ionicons name="bookmark-outline" size={18} color={colors.info} /></View>
            <View><Text style={{ fontSize: 14, fontWeight: "500", color: colors.text }}>Recently saved</Text><Text style={{ fontSize: 12, color: colors.muted }}>Construction of Municipal Office Building</Text></View>
          </Pressable>
          <Pressable onPress={() => router.push("/(tabs)/notifications" as any)} style={({ pressed }) => [styles.activityRow, { opacity: pressed ? 0.7 }]}>
            <View style={[styles.activityIcon, { backgroundColor: colors.successLight }]}><Ionicons name="trophy-outline" size={18} color={colors.success} /></View>
            <View><Text style={{ fontSize: 14, fontWeight: "500", color: colors.text }}>New matches</Text><Text style={{ fontSize: 12, color: colors.muted }}>3 new opportunities match your criteria</Text></View>
          </Pressable>
        </View>
      </ScrollView>
      <Drawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} activeRoute="/(tabs)/home" />
    </View>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 12 },
  activityRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "rgba(0,0,0,0.05)" },
  activityIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
});
