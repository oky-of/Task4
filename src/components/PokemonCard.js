import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

function formatPokemonNumber(id) {
  return `Nº${String(id).padStart(3, "0")}`;
}

const typeAssets = {
  bug: {
    color: require("../../assets/vectors/bug.png"),
    hex: "#91C12F",
    bgTint: "#F4F9EA",
    textColor: "#1F2937",
  },
  dark: {
    color: require("../../assets/vectors/dark.png"),
    hex: "#5A5465",
    bgTint: "#EEEDF0",
    textColor: "#FFFFFF",
  },
  dragon: {
    color: require("../../assets/vectors/dragon.png"),
    hex: "#0B6DC3",
    bgTint: "#E6F0FA",
    textColor: "#FFFFFF",
  },
  electric: {
    color: require("../../assets/vectors/electric.png"),
    hex: "#F4D23C",
    bgTint: "#FCF8E8",
    textColor: "#1F2937",
  },
  fairy: {
    color: require("../../assets/vectors/fairy.png"),
    hex: "#EC8FE6",
    bgTint: "#FDF0FC",
    textColor: "#1F2937",
  },
  fighting: {
    color: require("../../assets/vectors/fighting.png"),
    hex: "#CE416B",
    bgTint: "#FBF0F4",
    textColor: "#FFFFFF",
  },
  fire: {
    color: require("../../assets/vectors/fire.png"),
    hex: "#FF9D55",
    bgTint: "#FFF4EA",
    textColor: "#2D1E16",
  },
  flying: {
    color: require("../../assets/vectors/flying.png"),
    hex: "#89AAE3",
    bgTint: "#EFF4FC",
    textColor: "#1E2B45",
  },
  ghost: {
    color: require("../../assets/vectors/ghost.png"),
    hex: "#5269AD",
    bgTint: "#EDF0F7",
    textColor: "#FFFFFF",
  },
  grass: {
    color: require("../../assets/vectors/grass.png"),
    hex: "#63BC5A",
    bgTint: "#EFF7EE",
    textColor: "#1A2E17",
  },
  ground: {
    color: require("../../assets/vectors/ground.png"),
    hex: "#D97845",
    bgTint: "#FBF1EB",
    textColor: "#FFFFFF",
  },
  ice: {
    color: require("../../assets/vectors/ice.png"),
    hex: "#73CEC0",
    bgTint: "#EEF9F7",
    textColor: "#1F2937",
  },
  normal: {
    color: require("../../assets/vectors/normal.png"),
    hex: "#919AA2",
    bgTint: "#F1F3F5",
    textColor: "#1F2937",
  },
  poison: {
    color: require("../../assets/vectors/poison.png"),
    hex: "#B567CE",
    bgTint: "#F7EEFA",
    textColor: "#FFFFFF",
  },
  psychic: {
    color: require("../../assets/vectors/psychic.png"),
    hex: "#FA7179",
    bgTint: "#FDF0F1",
    textColor: "#FFFFFF",
  },
  rock: {
    color: require("../../assets/vectors/rock.png"),
    hex: "#C5B78C",
    bgTint: "#F8F6F0",
    textColor: "#1F2937",
  },
  steel: {
    color: require("../../assets/vectors/steel.png"),
    hex: "#5A8EA2",
    bgTint: "#EEF4F6",
    textColor: "#FFFFFF",
  },
  water: {
    color: require("../../assets/vectors/water.png"),
    hex: "#5090D6",
    bgTint: "#EBF4FC",
    textColor: "#FFFFFF",
  },
};

const getTypeName = (typeObj) => {
  if (typeof typeObj === "string") return typeObj;
  return typeObj?.name || "normal";
};

export default function PokemonCard({
  name,
  image,
  number,
  types = [],
  onPress,
  isFavorite,
  onToggleFavorite,
}) {
  const primaryTypeName = getTypeName(types[0]);
  const primaryAssets =
    typeAssets[primaryTypeName.toLowerCase()] || typeAssets.normal;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: primaryAssets.bgTint }]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={styles.cardInfo}>
        <Text style={styles.cardNumber}>{formatPokemonNumber(number)}</Text>
        <Text style={styles.cardName}>{name}</Text>
        <View style={styles.typeRow}>
          {types.map((typeObj) => {
            const typeName = getTypeName(typeObj);
            const assets =
              typeAssets[typeName.toLowerCase()] || typeAssets.normal;
            return (
              <View
                key={typeName}
                style={[styles.typeBadge, { backgroundColor: assets.hex }]}
              >
                <View style={styles.typeIconCircle}>
                  <Image
                    source={assets.color}
                    style={styles.typeIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text style={[styles.typeText, { color: assets.textColor }]}>
                  {typeName}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View
        style={[
          styles.imagePanel,
          { backgroundColor: `${primaryAssets.hex}18` },
        ]}
      >
        <Image
          source={{ uri: image }}
          style={styles.cardImage}
          resizeMode="contain"
        />
        <TouchableOpacity
          style={[styles.favoriteButton, isFavorite && styles.favoriteActive]}
          onPress={(event) => {
            event.stopPropagation?.();
            onToggleFavorite?.();
          }}
          accessibilityRole="button"
          accessibilityLabel={`Favorite ${name}`}
          activeOpacity={0.75}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={17}
            color={isFavorite ? "#EF4444" : "#64748B"}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    height: 128,
    flexDirection: "row",
    borderRadius: 22,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.7)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardInfo: {
    flex: 1,
    paddingLeft: 18,
    paddingRight: 10,
    paddingVertical: 14,
    justifyContent: "center",
  },
  cardNumber: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  cardName: {
    textTransform: "capitalize",
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    letterSpacing: -0.3,
    marginBottom: 10,
  },
  typeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingLeft: 5,
    paddingRight: 12,
    paddingVertical: 5,
    minHeight: 28,
  },
  typeIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  typeIcon: {
    width: 13,
    height: 13,
  },
  typeText: {
    textTransform: "capitalize",
    fontSize: 12,
    fontWeight: "700",
  },
  imagePanel: {
    width: 132,
    height: "100%",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.03)",
  },
  cardImage: {
    width: 82,
    height: 82,
    zIndex: 1,
  },
  favoriteButton: {
    position: "absolute",
    right: 9,
    top: 9,
    zIndex: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});
