import React, { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const typeAssets = {
  bug: { color: require("../../assets/vectors/bug.png") },
  dark: { color: require("../../assets/vectors/dark.png") },
  dragon: { color: require("../../assets/vectors/dragon.png") },
  electric: { color: require("../../assets/vectors/electric.png") },
  fairy: { color: require("../../assets/vectors/fairy.png") },
  fighting: { color: require("../../assets/vectors/fighting.png") },
  fire: { color: require("../../assets/vectors/fire.png") },
  flying: { color: require("../../assets/vectors/flying.png") },
  ghost: { color: require("../../assets/vectors/ghost.png") },
  grass: { color: require("../../assets/vectors/grass.png") },
  ground: { color: require("../../assets/vectors/ground.png") },
  ice: { color: require("../../assets/vectors/ice.png") },
  normal: { color: require("../../assets/vectors/normal.png") },
  poison: { color: require("../../assets/vectors/poison.png") },
  psychic: { color: require("../../assets/vectors/psychic.png") },
  rock: { color: require("../../assets/vectors/rock.png") },
  steel: { color: require("../../assets/vectors/steel.png") },
  water: { color: require("../../assets/vectors/water.png") },
};

const typeWeaknesses = {
  fire: ["water", "ground", "rock"],
  water: ["electric", "grass"],
  grass: ["fire", "ice", "poison", "flying", "bug"],
  electric: ["ground"],
  ice: ["fire", "fighting", "rock", "steel"],
  fighting: ["flying", "psychic", "fairy"],
  poison: ["ground", "psychic"],
  ground: ["water", "grass", "ice"],
  flying: ["electric", "ice", "rock"],
  psychic: ["bug", "ghost", "dark"],
  bug: ["fire", "flying", "rock"],
  rock: ["water", "grass", "fighting", "ground", "steel"],
  ghost: ["ghost", "dark"],
  dragon: ["ice", "dragon", "fairy"],
  steel: ["fire", "fighting", "ground"],
  fairy: ["poison", "steel"],
  dark: ["fighting", "bug", "fairy"],
  normal: ["fighting"],
};

function formatPokemonNumber(id) {
  return `Nº${String(id).padStart(3, "0")}`;
}

export default function PokemonDetailsScreen({ route, navigation }) {
  const { pokemonName } = route.params || {};
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      if (!pokemonName) {
        setError("No Pokemon selected.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
        );

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();
        const speciesResponse = await fetch(data.species.url);
        const speciesData = await speciesResponse.json();
        setPokemon(data);
        setSpecies(speciesData);
      } catch (loadError) {
        setError("Unable to load this Pokemon right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonDetails();
  }, [pokemonName]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0F172A" />
        <Text style={styles.loadingText}>Loading Pokemon details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle-outline" size={48} color="#0F172A" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.retryText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!pokemon) {
    return null;
  }

  const types = pokemon.types.map((typeEntry) => typeEntry.type.name);
  const primaryType = types[0] || "normal";

  const category =
    species?.genera
      ?.find((g) => g.language.name === "en")
      ?.genus.replace(" Pokémon", "") || primaryType;

  const description =
    species?.flavor_text_entries
      ?.find((entry) => entry.language.name === "en")
      ?.flavor_text.replace(/[\n\f]/g, " ") ||
    `${pokemon.name} is a ${primaryType} type Pokemon.`;

  const genderRate = species?.gender_rate ?? -1;
  const femalePercent = genderRate < 0 ? 0 : (genderRate / 8) * 100;
  const malePercent = genderRate < 0 ? 0 : 100 - femalePercent;

  const weaknessSet = new Set();
  types.forEach((t) => {
    (typeWeaknesses[t] || []).forEach((w) => weaknessSet.add(w));
  });
  const weaknesses = Array.from(weaknessSet);

  const evolutionNames = [];
  const evolutionIds = [];
  let evolution = species?.evolution_chain?.chain;

  while (evolution) {
    evolutionNames.push(evolution.species.name);
    evolutionIds.push(
      Number(evolution.species.url.split("/").filter(Boolean).pop()),
    );
    evolution = evolution.evolves_to?.[0];
  }

  const doesNotEvolve = evolutionNames.length <= 1;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.detailContainer}
        contentContainerStyle={styles.detailContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Grayscale Top Hero Header */}
        <View style={styles.heroHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation?.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={24} color="#0F172A" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => setIsFavorite(!isFavorite)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={24}
              color="#0F172A"
            />
          </TouchableOpacity>

          <Image
            source={{
              uri:
                pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default,
            }}
            style={styles.detailImage}
            resizeMode="contain"
          />
        </View>

        {/* Title & Type Info */}
        <View style={styles.headerSection}>
          <Text style={styles.detailName}>{pokemon.name}</Text>
          <Text style={styles.detailNumber}>
            {formatPokemonNumber(pokemon.id)}
          </Text>

          <View style={styles.typeRow}>
            {types.map((typeName) => {
              const assets = typeAssets[typeName] || typeAssets.normal;
              return (
                <View key={typeName} style={styles.typeChip}>
                  <View style={styles.typeIconCircle}>
                    <Image
                      source={assets.color}
                      style={styles.typeIcon}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.typeText}>{typeName}</Text>
                </View>
              );
            })}
          </View>

          <Text style={styles.description}>{description}</Text>
        </View>

        {/* 2x2 Grayscale Attribute Grid */}
        <View style={styles.attributeGrid}>
          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <View style={styles.labelRow}>
                <Ionicons name="scale-outline" size={13} color="#64748B" />
                <Text style={styles.gridLabel}>PESO</Text>
              </View>
              <View style={styles.valueBox}>
                <Text style={styles.gridValue}>
                  {(pokemon.weight / 10).toFixed(1).replace(".", ",")} kg
                </Text>
              </View>
            </View>

            <View style={styles.gridItem}>
              <View style={styles.labelRow}>
                <Ionicons name="resize-outline" size={13} color="#64748B" />
                <Text style={styles.gridLabel}>ALTURA</Text>
              </View>
              <View style={styles.valueBox}>
                <Text style={styles.gridValue}>
                  {(pokemon.height / 10).toFixed(1).replace(".", ",")} m
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <View style={styles.labelRow}>
                <Ionicons name="grid-outline" size={13} color="#64748B" />
                <Text style={styles.gridLabel}>CATEGORIA</Text>
              </View>
              <View style={styles.valueBox}>
                <Text style={styles.gridValue}>{category}</Text>
              </View>
            </View>

            <View style={styles.gridItem}>
              <View style={styles.labelRow}>
                <Ionicons name="aperture-outline" size={13} color="#64748B" />
                <Text style={styles.gridLabel}>HABILIDADE</Text>
              </View>
              <View style={styles.valueBox}>
                <Text style={styles.gridValue}>
                  {pokemon.abilities[0]?.ability.name || "Unknown"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Gender Distribution */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitleCenter}>GÊNERO</Text>
          {genderRate === -1 ? (
            <View style={styles.genderlessBox}>
              <Text style={styles.genderlessText}>Desconhecido</Text>
            </View>
          ) : (
            <View style={styles.genderBox}>
              <View style={styles.genderTrack}>
                <View
                  style={[styles.genderMale, { width: `${malePercent}%` }]}
                />
                <View
                  style={[styles.genderFemale, { width: `${femalePercent}%` }]}
                />
              </View>
              <View style={styles.genderLabels}>
                <Text style={styles.maleText}>♂ {malePercent.toFixed(1)}%</Text>
                <Text style={styles.femaleText}>♀ {femalePercent.toFixed(1)}%</Text>
              </View>
            </View>
          )}
        </View>

        {/* Weaknesses Section */}
        {weaknesses.length > 0 && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Fraquezas</Text>
            <View style={styles.weaknessGrid}>
              {weaknesses.map((wType) => {
                const assets = typeAssets[wType] || typeAssets.normal;
                return (
                  <View key={wType} style={styles.weaknessBadge}>
                    <View style={styles.typeIconCircle}>
                      <Image
                        source={assets.color}
                        style={styles.typeIcon}
                        resizeMode="contain"
                      />
                    </View>
                    <Text style={styles.weaknessText}>{wType}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Evolutions Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Evoluções</Text>
          <View style={styles.evolutionCardContainer}>
            {doesNotEvolve ? (
              <View style={styles.singleEvoWrapper}>
                <Text style={styles.noEvoText}>Este Pokémon não evolui.</Text>
                <View style={styles.singleEvoCard}>
                  <View style={styles.singleAvatarCircle}>
                    <Image
                      source={{
                        uri:
                          pokemon.sprites.other["official-artwork"].front_default ||
                          pokemon.sprites.front_default,
                      }}
                      style={styles.singleAvatarImage}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={styles.singleEvoInfo}>
                    <Text style={styles.singleEvoName}>{pokemon.name}</Text>
                    <Text style={styles.singleEvoNumber}>
                      {formatPokemonNumber(pokemon.id)}
                    </Text>
                    <View style={styles.miniTypeRow}>
                      {types.map((typeName) => {
                        const assets =
                          typeAssets[typeName] || typeAssets.normal;
                        return (
                          <View key={typeName} style={styles.miniTypeChip}>
                            <Image
                              source={assets.color}
                              style={styles.miniTypeIcon}
                              resizeMode="contain"
                            />
                          </View>
                        );
                      })}
                    </View>
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.evolutionList}>
                {evolutionNames.map((evoName, index) => (
                  <View key={evoName} style={styles.evolutionRow}>
                    <Image
                      source={{
                        uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${evolutionIds[index]}.png`,
                      }}
                      style={styles.evolutionImage}
                      resizeMode="contain"
                    />
                    <View style={styles.evolutionInfo}>
                      <Text style={styles.evolutionName}>{evoName}</Text>
                      <Text style={styles.evolutionStage}>
                        Estágio {index + 1}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  loadingText: {
    marginTop: 14,
    fontSize: 16,
    color: "#475569",
    fontWeight: "600",
  },
  errorText: {
    marginTop: 12,
    fontSize: 16,
    color: "#0F172A",
    textAlign: "center",
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#0F172A",
    borderRadius: 20,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  detailContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  detailContent: {
    paddingBottom: 32,
  },
  heroHeader: {
    width: "100%",
    height: 230,
    borderBottomLeftRadius: 160,
    borderBottomRightRadius: 160,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    paddingTop: 36,
  },
  backButton: {
    position: "absolute",
    left: 16,
    top: 40,
    zIndex: 10,
    padding: 6,
  },
  favoriteButton: {
    position: "absolute",
    right: 16,
    top: 40,
    zIndex: 10,
    padding: 6,
  },
  detailImage: {
    width: 175,
    height: 175,
    marginTop: 10,
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  detailName: {
    textTransform: "capitalize",
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
  },
  detailNumber: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 2,
    marginBottom: 10,
  },
  typeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  typeChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    borderRadius: 20,
    paddingLeft: 4,
    paddingRight: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  typeIconCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  typeIcon: {
    width: 11,
    height: 11,
    tintColor: "#0F172A",
  },
  typeText: {
    textTransform: "capitalize",
    color: "#0F172A",
    fontSize: 12,
    fontWeight: "700",
  },
  description: {
    color: "#475569",
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 18,
  },
  attributeGrid: {
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  gridRow: {
    flexDirection: "row",
    gap: 10,
  },
  gridItem: {
    flex: 1,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
    paddingLeft: 2,
  },
  gridLabel: {
    color: "#64748B",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  valueBox: {
    height: 42,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  gridValue: {
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },
  sectionTitleCenter: {
    color: "#64748B",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
    textAlign: "center",
    marginBottom: 6,
  },
  genderlessBox: {
    alignItems: "center",
  },
  genderlessText: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600",
  },
  genderBox: {
    width: "100%",
  },
  genderTrack: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    backgroundColor: "#E2E8F0",
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 6,
  },
  genderMale: {
    height: "100%",
    backgroundColor: "#334155",
  },
  genderFemale: {
    height: "100%",
    backgroundColor: "#94A3B8",
  },
  genderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  maleText: {
    color: "#334155",
    fontSize: 12,
    fontWeight: "700",
  },
  femaleText: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "700",
  },
  weaknessGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  weaknessBadge: {
    width: "48%",
    height: 38,
    borderRadius: 19,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 4,
    paddingRight: 12,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  weaknessText: {
    textTransform: "capitalize",
    color: "#0F172A",
    fontSize: 12,
    fontWeight: "700",
  },
  evolutionCardContainer: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    padding: 14,
    backgroundColor: "#FFFFFF",
  },
  singleEvoWrapper: {
    gap: 10,
  },
  noEvoText: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600",
  },
  singleEvoCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    padding: 8,
    paddingRight: 14,
    backgroundColor: "#FFFFFF",
  },
  singleAvatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    overflow: "hidden",
  },
  singleAvatarImage: {
    width: 44,
    height: 44,
  },
  singleEvoInfo: {
    flex: 1,
  },
  singleEvoName: {
    textTransform: "capitalize",
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  singleEvoNumber: {
    fontSize: 11,
    color: "#64748B",
    marginBottom: 4,
  },
  miniTypeRow: {
    flexDirection: "row",
    gap: 4,
  },
  miniTypeChip: {
    width: 20,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
  },
  miniTypeIcon: {
    width: 8,
    height: 8,
    tintColor: "#0F172A",
  },
  evolutionList: {
    gap: 10,
  },
  evolutionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  evolutionImage: {
    width: 48,
    height: 48,
    marginRight: 12,
  },
  evolutionInfo: {
    justifyContent: "center",
  },
  evolutionName: {
    textTransform: "capitalize",
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "800",
  },
  evolutionStage: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 2,
  },
});
