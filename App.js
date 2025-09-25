import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import Header from "./components/Header";
import UserCard from "./components/UserCard";
import Container from "./components/Container";
import { AppProvider } from "./context/AppContext";
import { Button } from "react-native-paper";

export default function App() {
  const [user, setUser] = useState({ name: "Dan Ivan", age: 21 });

  const toggleUser = () => {
    setUser((prevUser) =>
      prevUser.name === "Dan Ivan E. Labin"
        ? { name: "Ivan", age: 25 }
        : { name: "Dan Ivan E. Labin", age: 21 }
    );
  };

  return (
    <AppProvider>
      <View style={styles.container}>
        <Header title="React Native Mini App" />

        <Container>
          <UserCard user={user} />
          <Button mode="contained" onPress={toggleUser}>
            Change User
          </Button>
        </Container>
      </View>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
});