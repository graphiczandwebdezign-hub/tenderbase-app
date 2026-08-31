import React, { useState } from "react";
import { View, ScrollView } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { SearchBar } from "@/components/ui/SearchBar";
import { CheckItem } from "@/components/ui/CheckItem";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";

const allProvinces = ["Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "Northern Cape", "North West", "Western Cape"];

export default function Provinces() {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [selected, setSelected] = useState<string[]>(["Western Cape", "Gauteng"]);

  const toggle = (prov: string) => {
    setSelected((prev) => prev.includes(prov) ? prev.filter((p) => p !== prov) : [...prev, prov]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Provinces" showBack backTo="/(tabs)/home" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <SearchBar placeholder="Search provinces" />
        <View style={{ marginTop: 16 }}>
          {allProvinces.map((prov) => (
            <CheckItem key={prov} label={prov} checked={selected.includes(prov)} onPress={() => toggle(prov)} />
          ))}
        </View>
        <View style={{ marginTop: 24 }}>
          <Button label="Save Preferences" onPress={() => showToast("Provinces saved")} variant="primary" size="full" />
        </View>
      </ScrollView>
    </View>
  );
}
