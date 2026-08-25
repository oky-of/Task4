import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.simpleScreen}>
      <Text style={styles.simpleTitle}>About</Text>
      <Text style={styles.simpleText}>
        This app explores the live Pokemon database from PokeAPI and presents a
        clean, simple Pokédex experience in a modern mobile interface.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  simpleScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f3f4f6",
  },
  simpleTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },
  simpleText: {
    fontSize: 16,
    color: "#374151",
    textAlign: "center",
    lineHeight: 24,
  },
});
