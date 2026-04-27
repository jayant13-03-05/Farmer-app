import React from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";

export default function FertilizerScreen() {
  const fertilizers = [
    {
      crop: "🌾 Wheat",
      fertilizer: "Urea + DAP",
      quantity: "45-50 kg / acre",
      time: "25-30 days after sowing",
    },
    {
      crop: "🌾 Rice",
      fertilizer: "NPK + Urea",
      quantity: "40-45 kg / acre",
      time: "After transplanting",
    },
    {
      crop: "🥔 Potato",
      fertilizer: "Potash + DAP",
      quantity: "50 kg / acre",
      time: "Before sowing",
    },
    {
      crop: "🧅 Onion",
      fertilizer: "NPK 19:19:19",
      quantity: "25 kg / acre",
      time: "Growth stage",
    },
    {
      crop: "🌽 Maize",
      fertilizer: "Urea + SSP",
      quantity: "35-40 kg / acre",
      time: "20 days after sowing",
    },
    {
      crop: "🍅 Tomato",
      fertilizer: "Compost + NPK",
      quantity: "30 kg / acre",
      time: "Every 15 days",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>🌱 Fertilizer Info</Text>
        <Text style={styles.subheading}>
          Crop wise fertilizer recommendation
        </Text>

        {fertilizers.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.crop}>{item.crop}</Text>

            <Text style={styles.label}>Recommended:</Text>
            <Text style={styles.value}>{item.fertilizer}</Text>

            <Text style={styles.label}>Quantity:</Text>
            <Text style={styles.value}>{item.quantity}</Text>

            <Text style={styles.label}>Best Time:</Text>
            <Text style={styles.value}>{item.time}</Text>
          </View>
        ))}

        <Text style={styles.note}>
          Use fertilizer according to soil test and local expert advice
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4fff2",
    padding: 18,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "green",
    marginBottom: 5,
  },
  subheading: {
    fontSize: 16,
    color: "#666",
    marginBottom: 18,
  },
  card: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 3,
  },
  crop: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    color: "#666",
    marginTop: 5,
  },
  value: {
    fontSize: 17,
    fontWeight: "600",
    marginTop: 2,
  },
  note: {
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
    color: "#666",
    fontSize: 14,
  },
});