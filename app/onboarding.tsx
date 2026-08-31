import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/Button";
import { spacing } from "@/constants/spacing";

const categories = ["Construction", "ICT & Technology", "Security", "Transport", "Cleaning", "Professional Services", "Engineering", "Supply & Delivery"];
const provinces = ["Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "Northern Cape", "North West", "Western Cape"];
const priorities = ["Closing soon", "Best match for my business", "New opportunities", "High-value opportunities"];

export default function Onboarding() {
  const { colors } = useTheme();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedCats, setSelectedCats] = useState<string[]>(["Construction", "ICT & Technology"]);
  const [selectedProvs, setSelectedProvs] = useState<string[]>(["Western Cape", "Gauteng"]);
  const [selectedPrio, setSelectedPrio] = useState<string>("Closing soon");

  const toggle = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const next = () => { if (step < 4) setStep(step + 1); else router.replace("/(tabs)/home"); };
  const back = () => { if (step > 1) setStep(step - 1); };

  const Option = ({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) => (
    <Pressable
      onPress={onPress}
      style={[styles.option, { borderColor: selected ? colors.primary : colors.border, backgroundColor: selected ? colors.primaryLight : "transparent" }]}
    >
      <View style={[styles.optionIcon, { backgroundColor: selected ? colors.primary : colors.surface2 }]}>
        <Text style={{ fontSize: 12, fontWeight: "600", color: selected ? "#fff" : colors.muted }}>{label.charAt(0)}</Text>
      </View>
      <Text style={{ fontSize: 14, fontWeight: "600", color: colors.text, flex: 1 }}>{label}</Text>
      {selected && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={styles.dots}>
        {[1, 2, 3, 4].map((d) => (
          <View key={d} style={[styles.dot, { width: d === step ? 24 : 8, backgroundColor: d === step ? colors.primary : colors.border }]} />
        ))}
      </View>
      <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} contentContainerStyle={{ flexGrow: 1 }}>
        {step === 1 && (
          <View style={{ paddingTop: 40 }}>
            <Text style={[styles.h1, { color: colors.text }]}>What type of opportunities are you looking for?</Text>
            <Text style={[styles.sub, { color: colors.muted }]}>Select all that apply to your business.</Text>
            {categories.map((c) => (
              <Option key={c} label={c} selected={selectedCats.includes(c)} onPress={() => toggle(selectedCats, c, setSelectedCats)} />
            ))}
          </View>
        )}
        {step === 2 && (
          <View style={{ paddingTop: 40 }}>
            <Text style={[styles.h1, { color: colors.text }]}>Where do you operate?</Text>
            <Text style={[styles.sub, { color: colors.muted }]}>Select the provinces you service.</Text>
            {provinces.map((p) => (
              <Option key={p} label={p} selected={selectedProvs.includes(p)} onPress={() => toggle(selectedProvs, p, setSelectedProvs)} />
            ))}
          </View>
        )}
        {step === 3 && (
          <View style={{ paddingTop: 40 }}>
            <Text style={[styles.h1, { color: colors.text }]}>What matters most?</Text>
            <Text style={[styles.sub, { color: colors.muted }]}>We'll prioritize opportunities accordingly.</Text>
            {priorities.map((p) => (
              <Option key={p} label={p} selected={selectedPrio === p} onPress={() => setSelectedPrio(p)} />
            ))}
          </View>
        )}
        {step === 4 && (
          <View style={{ paddingTop: 80, alignItems: "center" }}>
            <View style={[styles.successIcon, { backgroundColor: colors.successLight }]}>
              <Ionicons name="checkmark" size={36} color={colors.success} />
            </View>
            <Text style={[styles.h1, { color: colors.text, marginTop: 24 }]}>You're ready.</Text>
            <Text style={[styles.sub, { color: colors.muted, textAlign: "center" }]}>Your TenderBase feed is now personalized based on your preferences.</Text>
          </View>
        )}
      </ScrollView>
      <View style={{ flexDirection: "row", gap: 12, paddingHorizontal: 20, paddingBottom: 24, paddingTop: 16 }}>
        {step > 1 && <Button label="Back" onPress={back} variant="secondary" size="full" />}
        <Button label={step === 4 ? "Explore Opportunities" : "Continue"} onPress={next} variant="primary" size="full" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dots: { flexDirection: "row", gap: 8, justifyContent: "center", paddingTop: 60 },
  dot: { height: 8, borderRadius: 4 },
  option: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderWidth: 2, borderRadius: 10, marginBottom: 10 },
  optionIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  h1: { fontSize: 24, fontWeight: "700", lineHeight: 30 },
  sub: { fontSize: 14, marginTop: 8, marginBottom: 24, lineHeight: 22 },
  successIcon: { width: 80, height: 80, borderRadius: 14, justifyContent: "center", alignItems: "center" },
});
