import React, { useContext } from "react";
import { Text, View, StyleSheet } from "react-native";
import { AppContext } from "../context/AppContext";

export default function UserCard({ user }) {
  const { appName } = useContext(AppContext);

  return (
    <View style={styles.card}>
      <Text style={styles.text}>{appName}</Text>
      <Text style={styles.text}>Name: {user.name}</Text>
      <Text style={styles.text}>Age: {user.age}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
  },
});