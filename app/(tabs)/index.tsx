import React from "react";
import { router } from "expo-router";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  ScrollView,
  View,
  TouchableOpacity,
} from "react-native";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>🌾 Farmer Utility App</Text>
        <Text style={styles.subheading}>
          Welcome Farmer • Bareilly, UP
        </Text>

        {/* Top Stats */}
        <View style={styles.row}>
          <View style={styles.smallCard}>
            <Text style={styles.icon}>☀️</Text>
            <Text style={styles.value}>34°C</Text>
            <Text style={styles.label}>Today Temp</Text>
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.icon}>💰</Text>
            <Text style={styles.value}>₹2450</Text>
            <Text style={styles.label}>Wheat Rate</Text>
          </View>
        </View>

        {/* Alerts */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚨 Important Alerts</Text>
          <Text style={styles.cardText}>
            🌧 Rain chance today. Avoid irrigation.
          </Text>
          <Text style={styles.cardText}>
            ☀️ High heat today. Water crops in evening.
          </Text>
        </View>

        {/* Tip */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📢 Daily Crop Tip</Text>
          <Text style={styles.cardText}>
            Apply fertilizer only when soil has moisture.
          </Text>
        </View>

        <Text style={styles.footer}>
          Made for Indian Farmers 🇮🇳
        </Text>
      </ScrollView>

      {/* Floating AI Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/ai")}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>🤖</Text>
      </TouchableOpacity>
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
    marginTop: 10,
    marginLeft:5
  },
  subheading: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    marginLeft:40
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  smallCard: {
    backgroundColor: "white",
    width: "48%",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    elevation: 3,
  },
  icon: {
    fontSize: 26,
    marginBottom: 6,
  },
  value: {
    fontSize: 24,
    fontWeight: "bold",
    color: "green",
  },
  label: {
    color: "#666",
    marginTop: 5,
  },
  card: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "green",
  },
  cardText: {
    fontSize: 16,
    color: "#444",
    marginBottom: 8,
    lineHeight: 22,
  },
  footer: {
    textAlign: "center",
    marginTop: 10,
    marginBottom: 100,
    color: "#666",
  },

  fab: {
    position: "absolute",
    right: 20,
    bottom: 95,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2ecc71",
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
  fabText: {
    fontSize: 30,
  },
});