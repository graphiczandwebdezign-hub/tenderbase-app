import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { SearchBar } from "@/components/ui/SearchBar";
import { CheckItem } from "@/components/ui/CheckItem";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";

const allCategories = ["Construction", "ICT & Technology", "Security", "Transport", "Cleaning", "Professional Services", "Engineering", "Supply & Delivery"];

export default function Categories() {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [selected, setSelected] = useState<string[]>(["Construction", "ICT & Technology"]);

  const toggle = (cat: string) => {
    setSelected((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Categories" showBack backTo="/(tabs)/home" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <SearchBar placeholder="Search categories" />
        <View style={{ marginTop: 16 }}>
          {allCategories.map((cat) => (
            <CheckItem key={cat} label={cat} checked={selected.includes(cat)} onPress={() => toggle(cat)} />
          ))}
        </View>
        <View style={{ marginTop: 24 }}>
          <Button label="Save Preferences" onPress={() => showToast("Categories saved")} variant="primary" size="full" />
        </View>
      </ScrollView>
    </View>
  );
}
