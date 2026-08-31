import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { AppHeader } from "@/components/layout/AppHeader";
import { DocCard } from "@/components/cards/DocCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/context/ToastContext";
import { TenderDocument } from "@/types";

const mockDocs: TenderDocument[] = [
  { id: "d1", name: "Tender Document.pdf", fileType: "PDF", size: "2.4 MB", downloaded: true },
  { id: "d2", name: "BBBEE Certificate.pdf", fileType: "PDF", size: "0.5 MB", downloaded: true },
  { id: "d3", name: "Bid Specification.pdf", fileType: "PDF", size: "1.8 MB", downloaded: false },
];

export default function Downloads() {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [docs, setDocs] = useState(mockDocs);

  if (docs.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <AppHeader title="Downloads" showBack backTo="/(tabs)/home" />
        <View style={{ flex: 1, justifyContent: "center" }}>
          <EmptyState icon="download-outline" title="No downloads" description="Documents you download will appear here for offline access." />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Downloads" showBack backTo="/(tabs)/home" />
      <FlatList
        data={docs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <DocCard document={item} onPress={() => showToast(item.downloaded ? "Opening..." : "Downloading...")} />
        )}
      />
    </View>
  );
}
