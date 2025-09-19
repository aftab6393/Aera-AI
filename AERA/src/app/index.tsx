import {
  View,
  Text,
  Pressable,
  Linking,
  TextInput,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import React, { useRef, useState } from "react";
import * as Speech from "expo-speech";
import { SpeechToText } from "../components/speechToText";
const { getAnswerFromGPT } = require("../api/aiHandler");

export default function Page() {
  const response = useRef("");
  const [inputText, setInputText] = useState("");
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  // AERA AI state
  const [aiResponse, setAiResponse] = useState("");

  // --- Backend Fetch ---
  const askAERA = async () => {
    if (!inputText.trim()) {
      setAiResponse("⚠️ Please type a question first.");
      return;
    }

    setAiResponse("⏳ Thinking...");

    try {
      const res = await fetch("http://10.0.2.2:5000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: inputText }),
      });

      const data = await res.json();
      const answer = data.answer || "❌ No response received.";
      setAiResponse(answer);
      response.current = answer;
      handlePlaySpeech();
    } catch (error) {
      setAiResponse("🚨 Failed to connect to backend.");
    }
  };

  // --- Speech Logic ---
  const handleTextReceived = async (text: string) => {
    try {
      const result = await getAnswerFromGPT(text);
      response.current = result;
      handlePlaySpeech();
    } catch (error) {
      response.current = "Sorry, could not process the request.";
      handlePlaySpeech();
    }
  };

  const handleTextChange = (text: string) => setInputText(text);

  const handleSubmit = () => {
    response.current = inputText.trim();
    handlePlaySpeech();
  };

  const toggleDropdown = () => setIsDropdownVisible((prev) => !prev);

  const handlePlaySpeech = () => {
    const text = response.current && response.current.trim();
    Speech.speak(text ? text : "No text entered. Please type something.", {
      language: "en",
      pitch: 1,
      rate: Platform.OS === "ios" ? 0.9 : 1,
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.projectName}>
          <Text style={styles.emoji}>☊</Text> AERA-Assistant
        </Text>
        <Pressable
          onPress={() => Linking.openURL("tel:112")}
          style={styles.emergencyButton}
          accessibilityRole="button"
          accessibilityLabel="Call emergency 112"
        >
          <Text style={styles.buttonText}>📞112</Text>
        </Pressable>
      </View>

      {/* Speech to Text */}
      <View style={styles.section}>
        <SpeechToText onTextReceived={handleTextReceived} />
      </View>

      {/* Text Input */}
      <View style={styles.section}>
        <Text style={styles.inputLabel}>What's happening:</Text>
        <TextInput
          placeholder="Enter your message..."
          placeholderTextColor="#9CA3AF"
          value={inputText}
          onChangeText={handleTextChange}
          style={styles.textInput}
          multiline
          numberOfLines={3}
        />
        <View style={styles.buttonRow}>
          <Pressable onPress={handleSubmit} style={styles.submitButton}>
            <Text style={styles.submitButtonText}>✍️ Submit</Text>
          </Pressable>
          <Pressable onPress={handlePlaySpeech} style={styles.playSpeechButton}>
            <Text style={styles.playSpeechButtonText}>🔊 Speak</Text>
          </Pressable>
        </View>
      </View>

      {/* AERA AI Button */}
      <View style={styles.section}>
        <Pressable onPress={askAERA} style={styles.aeraButton}>
          <Text style={styles.aeraButtonText}>🤖 Ask AERA AI</Text>
        </Pressable>

        {/* AI Response */}
        {aiResponse ? (
          <View style={styles.responseBox}>
            <Text style={styles.responseText}>{aiResponse}</Text>
          </View>
        ) : null}
      </View>

      {/* Dropdown Hotlines */}
      <View style={styles.section}>
        <Pressable onPress={toggleDropdown} style={styles.dropdownButton}>
          <Text style={styles.toggleButtonText}>
            {isDropdownVisible ? "⬆ Hide Support Lines" : "⬇ Show Support Lines"}
          </Text>
        </Pressable>
        {isDropdownVisible && (
          <View style={styles.dropdownMenu}>
            {[
              { text: "Emergency (Police/Ambulance/Fire)", tel: "112" },
              {
                text: "Suicide Prevention (Vandrevala Helpline)",
                tel: "18002333330",
              },
              { text: "Mental Health Support (NIMHANS)", tel: "08046110007" },
              { text: "Poison Control (AIIMS)", tel: "1800116117" },
              { text: "Domestic Violence Helpline", tel: "181" },
            ].map((item) => (
              <Pressable
                key={item.text}
                style={styles.dropdownItem}
                onPress={() => Linking.openURL(`tel:${item.tel}`)}
              >
                <Text style={styles.dropdownText}>{item.text}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {/* Troubleshoot Link */}
      <View style={styles.section}>
        <Pressable
          onPress={() => Linking.openURL("https://yourtroubleshootpage.com")}
          accessibilityRole="link"
        >
          <Text style={styles.troubleshootLink}>🛠 Need Help? Troubleshoot</Text>
        </Pressable>
      </View>

      {/* Footer */}
      <View style={styles.section}>
        <Text style={styles.copyrightText}>
          © 2025 AERA-AI-Powered Emergency Response Assistant. All rights
          reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

// Modern UI Styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 20,
    paddingTop: 30,
    flexGrow: 1,
    minHeight: "100%",
  },
  section: {
    marginBottom: 26,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    justifyContent: "space-between",
  },
  projectName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    flex: 1,
  },
  emoji: {
    fontSize: 30,
    marginRight: 6,
  },
  emergencyButton: {
    backgroundColor: "#DC2626",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 28,
    elevation: 5,
    shadowColor: "#DC2626",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 18,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#FFF",
    marginBottom: 14,
    color: "#111827",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  submitButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    flex: 1,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
  playSpeechButton: {
    backgroundColor: "#059669",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    flex: 1,
    alignItems: "center",
  },
  playSpeechButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
  aeraButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  aeraButtonText: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
  },
  responseBox: {
    marginTop: 12,
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderColor: "#E5E7EB",
    borderWidth: 1,
  },
  responseText: {
    fontSize: 16,
    color: "#111827",
    lineHeight: 22,
  },
  dropdownButton: {
    backgroundColor: "#4338CA",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  toggleButtonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
  },
  dropdownMenu: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    marginTop: 10,
  },
  dropdownItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#6366F1",
  },
  dropdownText: {
    fontSize: 16,
    color: "#E0E7FF",
    fontWeight: "500",
    textAlign: "center",
  },
  troubleshootLink: {
    color: "#2563EB",
    fontSize: 16,
    textDecorationLine: "underline",
    fontWeight: "600",
    textAlign: "center",
    marginTop: 8,
  },
  copyrightText: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 13,
    marginTop: 20,
    marginBottom: 6,
  },
});
