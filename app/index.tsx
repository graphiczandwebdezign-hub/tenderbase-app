import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";

export default function Splash() {
  const { colors } = useTheme();
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
    const timer = setTimeout(() => router.replace("/onboarding"), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Animated.View
        style={[styles.logo, { backgroundColor: colors.primary, opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        <Text style={styles.logoText}>T</Text>
      </Animated.View>
      <Animated.Text style={[styles.name, { color: colors.text, opacity: fadeAnim }]}>TenderBase</Animated.Text>
      <Animated.Text style={[styles.tagline, { color: colors.muted, opacity: fadeAnim }]}>Procurement Intelligence</Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 20 },
  logo: { width: 80, height: 80, borderRadius: radius.lg, justifyContent: "center", alignItems: "center" },
  logoText: { color: "#fff", fontWeight: "800", fontSize: 36 },
  name: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
  tagline: { fontSize: 14 },
});
