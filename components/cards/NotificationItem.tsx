import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";
import { ColorScheme } from "@/constants/colors";
import { NotificationItem as NotificationItemType } from "@/types";

const iconMap: Record<
  NotificationItemType["type"],
  { name: keyof typeof Ionicons.glyphMap; bgKey: keyof ColorScheme; fgKey: keyof ColorScheme }
> = {
  match: { name: "trophy-outline", bgKey: "primaryLight", fgKey: "primary" },
  closing: { name: "time-outline", bgKey: "warningLight", fgKey: "warning" },
  update: { name: "document-text-outline", bgKey: "infoLight", fgKey: "info" },
  system: { name: "information-circle-outline", bgKey: "surface2", fgKey: "muted" },
};

interface Props {
  item: NotificationItemType;
  onPress: () => void;
}

export function NotificationItem({ item, onPress }: Props) {
  const { colors } = useTheme();
  const cfg = iconMap[item.type];
  const iconBg = colors[cfg.bgKey];
  const iconFg = colors[cfg.fgKey];

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.container, pressed && { opacity: 0.7 }]}>
      {item.read && <View style={{ width: 6 }} />}
      <View style={[styles.icon, { backgroundColor: iconBg }]}>
        <Ionicons name={cfg.name} size={18} color={iconFg} />
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          {!item.read && <View style={[styles.dot, { backgroundColor: colors.primary }]} />}
          <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
        </View>
        <Text style={[styles.desc, { color: colors.muted }]}>{item.description}</Text>
        <Text style={[styles.time, { color: colors.muted }]}>{item.time}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "rgba(0,0,0,0.05)" },
  icon: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: 3 },
  title: { fontSize: 13, fontWeight: "600", flex: 1 },
  desc: { fontSize: 12, marginTop: 2 },
  time: { fontSize: 11, marginTop: 4 },
});
