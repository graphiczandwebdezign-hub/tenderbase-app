import React from "react";
import { View, Text, Pressable, ScrollView, StyleSheet, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";
import { shadows } from "@/constants/shadows";

interface DrawerProps {
  visible: boolean;
  onClose: () => void;
  activeRoute: string;
}

interface NavItem { label: string; icon: keyof typeof Ionicons.glyphMap; route: string; }
interface NavSection { title: string; items: NavItem[]; }

const navSections: NavSection[] = [
  { title: "OVERVIEW", items: [
    { label: "Home", icon: "home-outline", route: "/(tabs)/home" },
    { label: "Discover Tenders", icon: "search-outline", route: "/(tabs)/discover" },
    { label: "My Opportunities", icon: "briefcase-outline", route: "/(tabs)/saved" },
    { label: "Saved", icon: "bookmark-outline", route: "/(tabs)/saved" },
    { label: "Notifications", icon: "notifications-outline", route: "/(tabs)/notifications" },
    { label: "Downloads", icon: "download-outline", route: "/downloads" },
  ]},
  { title: "WORKSPACE", items: [
    { label: "Categories", icon: "list-outline", route: "/categories" },
    { label: "Provinces", icon: "location-outline", route: "/provinces" },
    { label: "My Criteria", icon: "checkbox-outline", route: "/criteria" },
  ]},
  { title: "ACCOUNT", items: [
    { label: "Settings", icon: "settings-outline", route: "/settings" },
    { label: "Help", icon: "help-circle-outline", route: "/settings" },
    { label: "About", icon: "information-circle-outline", route: "/settings" },
  ]},
];

export function Drawer({ visible, onClose, activeRoute }: DrawerProps) {
  const { colors } = useTheme();
  const router = useRouter();

  const handleNav = (route: string) => {
    router.push(route as any);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, flexDirection: "row" }}>
        <Pressable style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }} onPress={onClose} />
        <View style={[styles.drawer, { backgroundColor: colors.surface, borderLeftColor: colors.border }, shadows.lg]}>
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <View style={[styles.monogram, { backgroundColor: colors.primary }]}>
                <Text style={{ color: "#fff", fontWeight: "800", fontSize: 18 }}>T</Text>
              </View>
              <View>
                <Text style={{ fontSize: 18, fontWeight: "700", color: colors.text }}>TenderBase</Text>
                <Text style={{ fontSize: 12, color: colors.muted }}>Procurement Intelligence</Text>
              </View>
            </View>
          </View>
          <ScrollView style={{ flex: 1, paddingVertical: 12 }}>
            {navSections.map((section) => (
              <View key={section.title}>
                <Text style={[styles.sectionLabel, { color: colors.muted }]}>{section.title}</Text>
                {section.items.map((item) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <Pressable
                      key={item.label}
                      onPress={() => handleNav(item.route)}
                      style={({ pressed }) => [
                        styles.item,
                        {
                          backgroundColor: isActive ? colors.primaryLight : pressed ? colors.surface2 : "transparent",
                          borderLeftColor: isActive ? colors.primary : "transparent",
                        },
                      ]}
                    >
                      <Ionicons name={item.icon} size={20} color={isActive ? colors.primary : colors.text} />
                      <Text style={{ fontSize: 14, fontWeight: "500", color: isActive ? colors.primary : colors.text }}>{item.label}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  drawer: { width: 300, height: "100%", borderLeftWidth: 1 },
  header: { padding: 20, borderBottomWidth: 1 },
  monogram: { width: 40, height: 40, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  sectionLabel: { fontSize: 11, fontWeight: "600", letterSpacing: 0.5, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  item: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 11, paddingHorizontal: 20, borderLeftWidth: 3 },
});
