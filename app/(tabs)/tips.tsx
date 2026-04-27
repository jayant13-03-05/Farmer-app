import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  ScrollView,
  View,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

export default function CropTipsScreen() {
  const [tips, setTips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Bareilly Coordinates
  const latitude = 28.3670;
  const longitude = 79.4304;

  const getTips = async () => {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,rain,relative_humidity_2m&timezone=auto`
      );

      const data = await res.json();

      const temp = data.current.temperature_2m;
      const wind = data.current.wind_speed_10m;
      const rain = data.current.rain;
      const humidity = data.current.relative_humidity_2m;

      let dynamicTips = [];

      if (rain > 0) {
        dynamicTips.push({
          title: "🌧 Rain Alert",
          desc: "Rain expected today. Avoid irrigation and spraying.",
        });
      }

      if (temp > 38) {
        dynamicTips.push({
          title: "☀️ High Temperature",
          desc: "Hot weather today. Water crops in morning or evening.",
        });
      }

      if (wind > 20) {
        dynamicTips.push({
          title: "💨 Strong Wind",
          desc: "Strong wind today. Delay pesticide spray.",
        });
      }

      if (humidity > 75) {
        dynamicTips.push({
          title: "💧 High Humidity",
          desc: "Humidity is high. Watch crops for fungal disease.",
        });
      }

      dynamicTips.push(
        {
          title: "🌱 Soil Care",
          desc: "Add organic manure to improve soil fertility.",
        },
        {
          title: "🐛 Pest Check",
          desc: "Inspect leaves regularly for insects and disease signs.",
        },
        {
          title: "🚜 Farm Advice",
          desc: "Use recommended seed spacing for better yield.",
        }
      );

      setTips(dynamicTips);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getTips();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    getTips();
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="green" />
        <Text>Loading Smart Tips...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.heading}>📢 Crop Tips</Text>
        <Text style={styles.subheading}>
          Smart tips for Bareilly weather
        </Text>

        {tips.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
        ))}

        <Text style={styles.note}>
          Pull down to refresh latest tips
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
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  desc: {
    fontSize: 16,
    color: "#444",
    lineHeight: 22,
  },
  note: {
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
    color: "#666",
  },
});