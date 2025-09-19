import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { askGemini } from "../services/gemini";

export default function ChatScreen() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const handleAsk = async () => {
    const answer = await askGemini(input);
    setResponse(answer);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Ask Gemini:</Text>
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Type your question..."
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button title="Ask" onPress={handleAsk} />
      <Text style={{ marginTop: 20, fontSize: 16 }}>{response}</Text>
    </View>
  );
}
