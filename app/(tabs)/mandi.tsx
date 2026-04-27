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

export default function MandiScreen() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const getRates = async () => {
    try {
      const res = await fetch(
        "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=579b464db66ec23bdd000001e43a17c4a4f74ddf686b2996c0735292&format=json&limit=20"
      );

      const json = await res.json();
      setData(json.records || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getRates();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    getRates();
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="green" />
        <Text>Loading Mandi Rates...</Text>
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
        <Text style={styles.heading}>💰 Mandi Rates</Text>

        {data.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.crop}>
              {item.commodity || "N/A"}
            </Text>

            <Text style={styles.info}>
              Market: {item.market || "N/A"}
            </Text>

            <Text style={styles.info}>
              State: {item.state || "N/A"}
            </Text>

            <Text style={styles.price}>
              ₹ {item.modal_price || "N/A"}
            </Text>

            <Text style={styles.info}>
              Date: {item.arrival_date || "N/A"}
            </Text>
          </View>
        ))}

        <Text style={styles.note}>
          Pull down to refresh latest mandi prices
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
    marginBottom: 20,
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
    marginBottom: 8,
  },
  info: {
    fontSize: 16,
    marginBottom: 4,
    color: "#444",
  },
  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "green",
    marginVertical: 6,
  },
  note: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
    marginBottom: 20,
  },
});