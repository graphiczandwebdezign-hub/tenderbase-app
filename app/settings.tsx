import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";

export default function Settings() {
  const { colors, mode, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const router = useRouter();
  const [pushOn, setPushOn] = useState(true);
  const [emailOn, setEmailOn] = useState(false);

  const Row = ({ icon, title, sub, onPress, right }: { icon: keyof typeof Ionicons.glyphMap; title: string; sub?: string; onPress?: () => void; right?: React.ReactNode }) => (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, { backgroundColor: pressed ? colors.surface2 : "transparent" }]}>
      <View style={[styles.rowIcon, { backgroundColor: colors.surface2 }]}><Ionicons name={icon} size={18} color={colors.text} /></View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: "500", color: colors.text }}>{title}</Text>
        {sub && <Text style={{ fontSize: 12, color: colors.muted, marginTop: 1 }}>{sub}</Text>}
      </View>
      {right ?? (onPress && <Ionicons name="chevron-forward" size={18} color={colors.muted} />)}
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Settings" showBack backTo="/(tabs)/home" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <Text style={[styles.label, { color: colors.muted }]}>ACCOUNT</Text>
        <View style={styles.group}>
          <Row icon="person-outline" title="Profile" sub="Business information" onPress={() => router.push("/profile" as any)} />
          <Row icon="card-outline" title="Subscription" sub="Free plan" onPress={() => showToast("Subscription info")} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 24 }]}>NOTIFICATIONS</Text>
        <View style={styles.group}>
          <Row icon="notifications-outline" title="Push notifications" sub="Tender alerts and updates" right={<Toggle value={pushOn} onPress={() => setPushOn(!pushOn)} />} />
          <Row icon="mail-outline" title="Email preferences" sub="Daily digest, alerts" right={<Toggle value={emailOn} onPress={() => setEmailOn(!emailOn)} />} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 24 }]}>APPEARANCE</Text>
        <View style={styles.group}>
          <Row icon="moon-outline" title={mode === "dark" ? "Light mode" : "Dark mode"} sub="Toggle appearance" right={<Toggle value={mode === "dark"} onPress={toggleTheme} />} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 24 }]}>DATA & PRIVACY</Text>
        <View style={styles.group}>
          <Row icon="trash-outline" title="Clear cache" sub="Free up storage space" onPress={() => showToast("Cache cleared")} />
          <Row icon="shield-outline" title="Privacy" sub="Data and privacy settings" onPress={() => showToast("Privacy settings")} />
        </View>
        <Text style={[styles.label, { color: colors.muted, marginTop: 24 }]}>SUPPORT</Text>
        <View style={styles.group}>
          <Row icon="help-circle-outline" title="Help & Support" onPress={() => showToast("Help")} />
          <Row icon="information-circle-outline" title="About TenderBase" sub="Version 1.0.0" onPress={() => showToast("About")} />
        </View>
        <View style={{ marginTop: 24 }}>
          <Button label="Sign Out" onPress={() => showToast("Signed out")} variant="danger" size="full" />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 11, fontWeight: "600", letterSpacing: 0.4, marginBottom: 12 },
  group: { backgroundColor: "#fff", borderRadius: 14, borderWidth: 1, borderColor: "rgba(0,0,0,0.06)", overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "rgba(0,0,0,0.04)" },
  rowIcon: { width: 32, height: 32, borderRadius: 8, justifyContent: "center", alignItems: "center" },
});
