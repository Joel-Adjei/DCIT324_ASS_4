import PokemonCard from "@/components/PokemonCard";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

type PokemonListItem = { name: string; url: string };

export default function Index() {
  const [data, setData] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
        const json = await res.json();
        if (!mounted) return;
        setData(json.results || []);
      } catch (err) {
        if (!mounted) return;
        setError(String(err));
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    fetchPokemon();

    return () => {
      mounted = false;
    };
  }, []);

  const renderItem = ({ item }: { item: PokemonListItem }) => {
    const parts = item.url.split("/").filter(Boolean);
    const id = parts[parts.length - 1];
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    return (
      <PokemonCard
        name={item.name}
        number={id}
        image={image}
        onPress={() => router.push(`/pokemon/${item.name}`)}
      />
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Failed to load Pokemon: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.name}
        renderItem={({ item }: { item: PokemonListItem }) => {
          const parts = item.url.split("/").filter(Boolean);
          const id = parts[parts.length - 1];
          const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
          return (
            <PokemonCard
              name={item.name}
              number={id}
              image={image}
              onPress={() => router.push(`/pokemon/${item.name}`)}
            />
          );
        }}
        contentContainerStyle={{ padding: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
