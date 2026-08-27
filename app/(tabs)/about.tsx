import { StyleSheet, Text, View } from "react-native";

export default function About() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>About</Text>
      <Text>This is a simple Pokédex app using the PokeAPI.</Text>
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
