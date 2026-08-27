import { FontAwesome } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PokemonDetailsRoute() {
  const params = useLocalSearchParams<{ name: string }>();
  const name = params.name;
  const router = useRouter();
  const [data, setData] = useState<any | null>(null);
  const [species, setSpecies] = useState<any | null>(null);
  const [flavor, setFlavor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!name) return;
    let mounted = true;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const json = await res.json();
        if (!mounted) return;
        setData(json);

        // fetch species for description and evolution info
        try {
          const spRes = await fetch(
            `https://pokeapi.co/api/v2/pokemon-species/${name}`,
          );
          const spJson = await spRes.json();
          if (!mounted) return;
          setSpecies(spJson);
          const flavorObj =
            spJson.flavor_text_entries?.find(
              (f: any) => f.language?.name === "pt",
            ) ||
            spJson.flavor_text_entries?.find(
              (f: any) => f.language?.name === "en",
            );
          setFlavor(flavorObj?.flavor_text?.replace(/\n|\f/g, " ") || null);
        } catch (e) {
          // species fetch failed, ignore
        }
      } catch (err) {
        if (!mounted) return;
        setError(String(err));
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    fetchDetails();

    return () => {
      mounted = false;
    };
  }, [name]);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  if (error || !data)
    return (
      <View style={styles.center}>
        <Text>Failed to load details: {error}</Text>
      </View>
    );

  const types = data.types.map((t: any) => t.type.name);
  const sprite =
    data.sprites?.other?.["official-artwork"]?.front_default ||
    data.sprites?.front_default;

  const weightKg = (data.weight / 10).toFixed(1) + " kg";
  const heightM = (data.height / 10).toFixed(1) + " m";

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerBg} />
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <FontAwesome name="chevron-left" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.heart}>
          <FontAwesome name="heart" style={styles.icon} />
        </TouchableOpacity>
        {sprite ? (
          <Image source={{ uri: sprite }} style={styles.sprite} />
        ) : null}
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.number}>
          Nº{(data.id || "").toString().padStart(3, "0")}
        </Text>

        <View style={styles.typeRow}>
          {types.map((t: string) => (
            <View key={t} style={styles.typePill}>
              <Text style={styles.typeText}>{t}</Text>
            </View>
          ))}
        </View>

        {flavor ? <Text style={styles.description}>{flavor}</Text> : null}

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>PESO</Text>
            <Text style={styles.statValue}>{weightKg}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>ALTURA</Text>
            <Text style={styles.statValue}>{heightM}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Fraquezas</Text>
        <View style={styles.tagsRow}>
          {types.map((t: string) => (
            <View key={t} style={styles.tag}>
              <Text style={styles.tagText}>{t}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Evoluções</Text>
        <View style={styles.evoBox}>
          <Text style={styles.evoText}>Este Pokémon não evolui.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { height: 260, alignItems: "center", justifyContent: "center" },
  headerBg: {
    position: "absolute",
    top: -300,
    right: -30,
    left: -31,
    width: 700,
    height: 660,
    backgroundColor: "#f7c6c6",
    borderBottomLeftRadius: "100%",
    borderBottomRightRadius: "100%",
  },
  back: { position: "absolute", left: 16, top: 44, zIndex: 3 },
  heart: { position: "absolute", right: 16, top: 44, zIndex: 3 },
  icon: { fontSize: 35, color: "#fff" },
  sprite: { width: 300, height: 300, marginTop: 320, zIndex: 4 },
  content: { padding: 20, marginTop: 200 },
  name: { fontSize: 48, fontWeight: "800", textTransform: "capitalize" },
  number: { color: "#666", marginTop: 6, marginBottom: 12 },
  typeRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  typePill: {
    backgroundColor: "#ffdcdc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeText: {
    fontWeight: "700",
    color: "#7a2a2a",
    textTransform: "capitalize",
  },
  description: {
    fontSize: 22,
    color: "#666",
    lineHeight: 30,
    marginBottom: 12,
  },
  statsRow: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  statBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  statLabel: { fontSize: 17, color: "#999", marginBottom: 6 },
  statValue: { fontSize: 20, fontWeight: "700" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 18,
    marginBottom: 8,
  },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    backgroundColor: "#e6f7ff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: { color: "#2a5d7a", fontWeight: "700", textTransform: "capitalize" },
  evoBox: {
    marginTop: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  evoText: { color: "#666" },
});
