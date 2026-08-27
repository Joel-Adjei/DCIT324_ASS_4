import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  name: string;
  number: number | string;
  image: string;
  onPress?: () => void;
};

export default function PokemonCard({ name, number, image, onPress }: Props) {
  const [fav, setFav] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.left}>
        <Text style={styles.number}>#{number}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>

      <View style={styles.right}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>
      </View>

      <TouchableOpacity
        style={styles.favButton}
        onPress={(e) => {
          e.stopPropagation && e.stopPropagation();
          setFav((s) => !s);
        }}
      >
        {fav ? (
          <MaterialCommunityIcons
            style={[styles.heart, fav ? styles.heartOn : styles.heartOff]}
            name="heart"
          />
        ) : (
          <MaterialCommunityIcons
            style={[styles.heart, fav ? styles.heartOn : styles.heartOff]}
            name="heart-outline"
          />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
    backgroundColor: "#fff",
    borderRadius: 22,
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    position: "relative",
  },
  left: { flex: 1, paddingHorizontal: 12 },
  right: { width: 150, alignItems: "center", justifyContent: "center" },
  imageWrap: {
    width: 150,
    height: 150,
    borderRadius: 22,
    backgroundColor: "#f3f7ff",
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: 77, height: 77, resizeMode: "contain" },
  name: { fontSize: 28, fontWeight: "700", textTransform: "capitalize" },
  number: { color: "#666", fontSize: 22, marginBottom: 6 },
  favButton: {
    position: "absolute",
    right: 12,
    top: 12,
    backgroundColor: "rgba(64, 64, 64, 0.32)",
    borderRadius: 50,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#eee",
  },
  heart: { fontSize: 20 },
  heartOn: { color: "#e0245e" },
  heartOff: { color: "#ffffff" },
});
