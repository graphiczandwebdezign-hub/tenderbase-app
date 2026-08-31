import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, ViewStyle, DimensionValue } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { radius } from "@/constants/radius";

interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  style?: ViewStyle;
}

export function Skeleton({ width = "100%", height = 12, style }: SkeletonProps) {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 750, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 750, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        { width, height, backgroundColor: colors.surface2, borderRadius: radius.sm, opacity },
        style,
      ]}
    />
  );
}
