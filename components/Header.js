import React from "react";
import { Text, View, StyleSheet } from "react-native";

export default function Header({ title }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 10,
    backgroundColor: "#6200ee",
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});