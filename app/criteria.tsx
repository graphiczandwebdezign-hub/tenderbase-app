import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Toggle } from "@/components/ui/Toggle";
import { MetadataRow } from "@/components/ui/MetadataRow";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";

export default function Criteria() {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [pushOn, setPushOn] = React.useState(true);
  const [closingOn, setClosingOn] = React.useState(true);
  const [emailOn, setEmailOn] = React.useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="My Criteria" showBack backTo="/(tabs)/home" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <View style={[styles.infoCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary }]}>
          <Text style={{ fontSize: 13, color: colors.primary }}>These criteria help TenderBase identify relevant opportunities for your business.</Text>
        </View>
        <Text style={[styles.label, { color: colors.muted }]}>BUSINESS CATEGORIES</Text>
        <View style={styles.chips}>
          <Chip label="Construction ×" color={colors.primary} bgColor={colors.primaryLight} />
          <Chip label="ICT & Technology ×" color={colors.primary} bgColor={colors.primaryLight} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 16 }]}>PROVINCES</Text>
        <View style={styles.chips}>
          <Chip label="Western Cape ×" color={colors.primary} bgColor={colors.primaryLight} />
          <Chip label="Gauteng ×" color={colors.primary} bgColor={colors.primaryLight} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 16 }]}>KEYWORDS</Text>
        <View style={styles.chips}>
          <Chip label="supply ×" color={colors.info} bgColor={colors.infoLight} />
          <Chip label="delivery ×" color={colors.info} bgColor={colors.infoLight} />
          <Chip label="construction ×" color={colors.info} bgColor={colors.infoLight} />
        </View>
        <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 16 }} />
        <Text style={[styles.label, { color: colors.muted }]}>TENDER TYPES</Text>
        <View style={styles.chips}>
          <Chip label="Supply & Delivery ×" color={colors.primary} bgColor={colors.primaryLight} />
          <Chip label="Services ×" color={colors.primary} bgColor={colors.primaryLight} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 16 }]}>CLOSING WINDOW</Text>
        <Card style={{ marginBottom: 16 }}>
          <MetadataRow label="Show tenders closing within" value="Next 30 days" valueColor={colors.primary} />
        </Card>
        <Text style={[styles.label, { color: colors.muted }]}>NOTIFICATION PREFERENCES</Text>
        <Card style={{ marginBottom: 16 }}>
          <View style={styles.toggleRow}><Text style={{ fontSize: 14, color: colors.text }}>New tender matches</Text><Toggle value={pushOn} onPress={() => setPushOn(!pushOn)} /></View>
          <View style={styles.toggleRow}><Text style={{ fontSize: 14, color: colors.text }}>Closing soon alerts</Text><Toggle value={closingOn} onPress={() => setClosingOn(!closingOn)} /></View>
          <View style={styles.toggleRow}><Text style={{ fontSize: 14, color: colors.text }}>Email notifications</Text><Toggle value={emailOn} onPress={() => setEmailOn(!emailOn)} /></View>
        </Card>
        <Button label="Save Criteria" onPress={() => showToast("Criteria saved")} variant="primary" size="full" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  infoCard: { borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 16 },
  label: { fontSize: 11, fontWeight: "600", letterSpacing: 0.4, marginBottom: 12 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  toggleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
});
