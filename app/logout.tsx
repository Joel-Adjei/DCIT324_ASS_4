import React from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function LogoutScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Logout</Text>
      <Button
        title="Confirm Logout"
        onPress={() => Alert.alert("Logged out (placeholder)")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
});
