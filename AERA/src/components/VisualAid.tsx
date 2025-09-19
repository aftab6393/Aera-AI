import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function VisualAid({ type }: { type: string }) {
  let imageSource, caption;

  switch (type) {
    case "heart attack":
      imageSource = require("../assets/heart_attack.png");
      caption = "🚨 Heart Attack: Call emergency, loosen tight clothes, keep patient calm.";
      break;
    case "cpr":
      imageSource = require("../assets/cpr_steps.png");
      caption = "❤️ CPR: 30 chest compressions + 2 rescue breaths. Push hard and fast.";
      break;
    case "choking":
      imageSource = require("../assets/choking.png");
      caption = "🫁 Choking: Perform Heimlich maneuver (abdominal thrusts).";
      break;
    default:
      return null;
  }

  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.image} />
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", marginVertical: 10 },
  image: { width: 250, height: 180, resizeMode: "contain" },
  caption: { marginTop: 8, fontSize: 14, fontWeight: "600", textAlign: "center" },
});
