import React, { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import PokemonCard from "../components/PokemonCard";

export default function HomeScreen({ navigation }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=30",
        );

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();
        const mappedPokemon = await Promise.all(
          data.results.map(async (pokemon) => {
            const pokemonId = Number(
              pokemon.url.split("/").filter(Boolean).pop(),
            );
            const detailsResponse = await fetch(pokemon.url);
            const details = await detailsResponse.json();

            return {
              ...pokemon,
              id: pokemonId,
              types: details.types.map((typeEntry) => typeEntry.type),
              image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`,
            };
          }),
        );

        setPokemonList(mappedPokemon);
      } catch (loadError) {
        setError("Failed to load Pokemon. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  const toggleFavorite = (pokemonName) => {
    setFavorites((currentFavorites) => ({
      ...currentFavorites,
      [pokemonName]: !currentFavorites[pokemonName],
    }));
  };

  const visiblePokemon = pokemonList.filter((pokemon) =>
    pokemon.name.includes(search.trim().toLowerCase()),
  );

  return (
    <View style={styles.screenContainer}>
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#ef4444" />
          <Text style={styles.loadingText}>Loading Pokemon...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color="#9ca3af" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search Pokemon..."
              placeholderTextColor="#9ca3af"
              style={styles.searchInput}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.listContainer}>
            {visiblePokemon.length === 0 ? (
              <Text style={styles.emptyText}>No Pokemon found.</Text>
            ) : (
              visiblePokemon.map((pokemon) => (
                <PokemonCard
                  key={pokemon.name}
                  name={pokemon.name}
                  image={pokemon.image}
                  number={pokemon.id}
                  types={pokemon.types}
                  isFavorite={!!favorites[pokemon.name]}
                  onToggleFavorite={() => toggleFavorite(pokemon.name)}
                  onPress={() =>
                    navigation.navigate("PokemonDetails", {
                      pokemonName: pokemon.name,
                    })
                  }
                />
              ))
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f3f4f6",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#374151",
  },
  errorText: {
    fontSize: 16,
    color: "#b91c1c",
    textAlign: "center",
  },
  content: {
    padding: 14,
    paddingBottom: 24,
  },
  searchBox: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 22,
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 7,
    color: "#111827",
    fontSize: 13,
  },
  listContainer: {
    width: "100%",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 24,
  },
});
