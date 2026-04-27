import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";

export default function AIScreen() {
  const scrollRef = useRef<ScrollView>(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [chat, setChat] = useState([
    {
      role: "ai",
      text: "Namaste 🙏 Main Farmer AI Assistant hoon. Crop, mandi, fertilizer, weather ya farming ke baare me poochiye.",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = message;

    setChat((prev: any) => [
      ...prev,
      { role: "user", text: userMsg },
    ]);

    setMessage("");
    setLoading(true);

    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Your_Api_Key_Here",
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            temperature: 0.4,
            max_tokens: 500,
            messages: [
              {
                role: "system",
                content:
                  "You are Farmer AI Assistant for Indian farmers. Reply only in simple Hindi or Hinglish. Help with crops, fertilizer, pesticide, mandi prices, irrigation, soil, weather, government schemes, dairy, farming business and seasonal advice. Give short practical answers.",
              },
              {
                role: "user",
                content: userMsg,
              },
            ],
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data?.error?.message || "Server issue"
        );
      }

      const reply =
        data?.choices?.[0]?.message?.content ||
        "Jawab nahi mila.";

      setChat((prev: any) => [
        ...prev,
        {
          role: "ai",
          text: reply,
        },
      ]);
    } catch (error: any) {
      setChat((prev: any) => [
        ...prev,
        {
          role: "ai",
          text:
            error?.message ||
            "Connection issue. Dobara try karein.",
        },
      ]);
    } finally {
      setLoading(false);

      setTimeout(() => {
        scrollRef.current?.scrollToEnd({
          animated: true,
        });
      }, 100);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : "height"
        }
        keyboardVerticalOffset={10}
      >
        <Text style={styles.heading}>
          🤖 Farmer AI Assistant
        </Text>

        <ScrollView
          ref={scrollRef}
          style={styles.chatBox}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingBottom: 140,
          }}
        >
          {chat.map((item: any, index) => (
            <View
              key={index}
              style={[
                styles.message,
                item.role === "user"
                  ? styles.userMessage
                  : styles.aiMessage,
              ]}
            >
              <Text
                style={
                  item.role === "user"
                    ? styles.userText
                    : styles.aiText
                }
              >
                {item.text}
              </Text>
            </View>
          ))}

          {loading && (
            <View style={styles.aiMessage}>
              <ActivityIndicator
                size="small"
                color="green"
              />
            </View>
          )}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            placeholder="Kuch poochiye..."
            placeholderTextColor="#888"
            value={message}
            onChangeText={setMessage}
            style={styles.input}
            multiline
          />

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={sendMessage}
          >
            <Text style={styles.sendText}>
              ➤
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4fff2",
    paddingHorizontal: 15,
    paddingTop: 15,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "green",
    marginBottom: 10,
  },

  chatBox: {
    flex: 1,
  },

  message: {
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
    maxWidth: "82%",
  },

  aiMessage: {
    backgroundColor: "white",
    alignSelf: "flex-start",
  },

  userMessage: {
    backgroundColor: "#2ecc71",
    alignSelf: "flex-end",
  },

  aiText: {
    color: "#333",
    fontSize: 16,
    lineHeight: 22,
  },

  userText: {
    color: "white",
    fontSize: 16,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 70,
    paddingTop: 2,
  },

  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    maxHeight: 100,
  },

  sendBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2ecc71",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  sendText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
});