import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

export default function WeatherScreen() {
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Bareilly Coordinates
  const latitude = 28.3670;
  const longitude = 79.4304;

  const getWeather = async () => {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,rain&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`
      );

      const data = await res.json();

      setWeather(data.current);

      const days = data.daily.time.map((item: any, index: number) => ({
        date: item,
        max: data.daily.temperature_2m_max[index],
        min: data.daily.temperature_2m_min[index],
        rain: data.daily.precipitation_probability_max[index],
      }));

      setForecast(days);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    getWeather();
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="green" />
        <Text>Loading Weather...</Text>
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
        <Text style={styles.heading}>☀️ Weather Update</Text>
        <Text style={styles.city}>Bareilly, Uttar Pradesh</Text>

        <View style={styles.mainCard}>
          <Text style={styles.temp}>{weather.temperature_2m}°C</Text>
          <Text style={styles.live}>Live Temperature</Text>
        </View>

        <View style={styles.row}>
          <View style={styles.smallCard}>
            <Text style={styles.smallTitle}>💨 Wind</Text>
            <Text style={styles.smallValue}>
              {weather.wind_speed_10m} km/h
            </Text>
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.smallTitle}>💧 Humidity</Text>
            <Text style={styles.smallValue}>
              {weather.relative_humidity_2m}%
            </Text>
          </View>
        </View>

        <View style={styles.rainCard}>
          <Text style={styles.rainText}>
            🌧 Rain Today: {weather.rain} mm
          </Text>
        </View>

        <Text style={styles.forecastTitle}>7 Day Forecast</Text>

        {forecast.map((item, index) => (
          <View key={index} style={styles.forecastCard}>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.forecastTemp}>
              {item.max}° / {item.min}°
            </Text>
            <Text style={styles.rainChance}>🌧 {item.rain}%</Text>
          </View>
        ))}

        <Text style={styles.note}>Pull down to refresh weather</Text>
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
    marginTop: 10,
  },
  city: {
    color: "#666",
    fontSize: 17,
    marginBottom: 20,
    marginLeft:45,
    marginTop:10
  },
  mainCard: {
    backgroundColor: "#2ecc71",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 18,
    marginLeft:12,
    marginRight:12
  },
  temp: {
    fontSize: 58,
    fontWeight: "bold",
    color: "white",
    
  },
  live: {
    color: "white",
    fontSize: 18,
    marginTop: 8,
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
    elevation: 3,
  },
  smallTitle: {
    color: "#666",
    fontSize: 15,
  },
  smallValue: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 5,
  },
  rainCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
  },
  rainText: {
    fontSize: 18,
    fontWeight: "600",
  },
  forecastTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "green",
    marginLeft:15,
    
  },
  forecastCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },
  date: {
    width: "38%",
    fontWeight: "600",
  },
  forecastTemp: {
    width: "32%",
    textAlign: "center",
    fontWeight: "bold",
  },
  rainChance: {
    width: "25%",
    textAlign: "right",
  },
  note: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
    marginBottom: 20,
  },
});