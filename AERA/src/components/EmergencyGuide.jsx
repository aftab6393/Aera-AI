import { View, Text, StyleSheet, Image } from "react-native";

export default function EmergencyGuide() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚨 Emergency Guide: Suspected Heart Attack</Text>
      <Image
        source={require("../../assets/heart-attack.png")}
        style={styles.image}
      />
      <Text style={styles.step}>1️⃣ Call emergency number (112 / 108).</Text>
      <Text style={styles.step}>2️⃣ Keep patient calm & seated upright.</Text>
      <Text style={styles.step}>3️⃣ Loosen tight clothing.</Text>
      <Text style={styles.step}>4️⃣ If unconscious, start CPR immediately.</Text>
      <Text style={styles.step}>5️⃣ Use nearby AED if available.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#fff3f3",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#f55",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c00",
    marginBottom: 10,
  },
  step: {
    fontSize: 16,
    marginBottom: 5,
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginBottom: 10,
  },
});
