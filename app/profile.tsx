import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MetadataRow } from "@/components/ui/MetadataRow";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";

export default function Profile() {
  const { colors } = useTheme();
  const router = useRouter();
  const { showToast } = useToast();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Profile" showBack backTo="/(tabs)/home" rightActions={
        <Button label="Edit" variant="ghost" size="sm" onPress={() => showToast("Edit profile coming soon")} />
      } />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={[styles.profileHeader, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primaryLight }]}>
            <Text style={{ fontSize: 28, fontWeight: "700", color: colors.primary }}>LA</Text>
          </View>
          <Text style={{ fontSize: 18, fontWeight: "700", color: colors.text, marginTop: 12 }}>Lee Adkins Construction</Text>
          <Text style={{ fontSize: 13, color: colors.muted, marginTop: 4 }}>Construction & ICT Services</Text>
          <View style={{ flexDirection: "row", gap: 6, marginTop: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <Badge label="Construction" variant="primary" />
            <Badge label="ICT" variant="primary" />
            <Badge label="Free Plan" variant="neutral" />
          </View>
        </View>
        <View style={{ padding: 16 }}>
          <Text style={[styles.label, { color: colors.muted }]}>BUSINESS DETAILS</Text>
          <Card style={{ marginBottom: 16 }}>
            <MetadataRow label="Business name" value="Lee Adkins Construction" />
            <MetadataRow label="Industry" value="Construction & ICT" />
            <MetadataRow label="Province" value="Western Cape, Gauteng" />
            <MetadataRow label="Categories" value="Construction, ICT" />
            <MetadataRow label="Member since" value="August 2026" />
          </Card>
          <Text style={[styles.label, { color: colors.muted }]}>SUBSCRIPTION</Text>
          <View style={[styles.subCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary }]}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: "600", color: colors.primary }}>Free Plan</Text>
              <Text style={{ fontSize: 12, color: colors.muted, marginTop: 4 }}>Upgrade for advanced filters, match scores, and unlimited saves</Text>
            </View>
            <Button label="Upgrade" variant="primary" size="sm" onPress={() => showToast("Upgrade coming soon")} />
          </View>
          <View style={{ marginTop: 16 }}>
            <Button label="Settings" variant="secondary" size="full" onPress={() => router.push("/settings")} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  profileHeader: { padding: 24, alignItems: "center", borderBottomWidth: 1 },
  avatar: { width: 72, height: 72, borderRadius: 36, justifyContent: "center", alignItems: "center" },
  label: { fontSize: 11, fontWeight: "600", letterSpacing: 0.4, marginBottom: 12 },
  subCard: { borderWidth: 1, borderRadius: 14, padding: 16, flexDirection: "row", alignItems: "center", gap: 12 },
});
