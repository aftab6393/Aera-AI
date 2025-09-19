// File: screens/Chatbot.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Audio from 'expo-av';
import Voice from '@react-native-voice/voice';

// Dummy API functions
async function fetchOutbreakAlerts() {
  return { alerts: [{ name: 'Dengue' }, { name: 'Chikungunya' }] };
}

async function fetchVaccinationSchedule(pincode: string) {
  return {
    centers: [
      { name: 'Govt Hospital', sessions: [{ available_capacity: 5 }] },
    ],
  };
}

// Offline knowledge base
const knowledgeBase = {
  en: {
    fever: '🤒 Drink water, rest, and consult a doctor if fever persists.',
    cough: '🤧 Take warm fluids and consult a doctor if persistent.',
  },
  hi: {
    बुखार: '🤒 पानी पिएं, आराम करें और डॉक्टर से सलाह लें।',
    खाँसी: '🤧 गर्म पानी पिएं और लगातार होने पर डॉक्टर से मिलें।',
  },
  or: {
    ଜ୍ୱର: '🤒 ପାଣି ପିଉନ୍ତୁ, ଆରାମ କରନ୍ତୁ ଏବଂ ଡାକ୍ତରଙ୍କୁ ଦେଖନ୍ତୁ।',
    ଖୁସି: '🤧 ଗରମ ପାଣି ପିଉନ୍ତୁ ଏବଂ ଲମ୍ବା ସମୟ ହେଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖନ୍ତୁ।',
  },
};

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hello! Ask me about health tips, vaccines, or outbreaks.' },
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState<'en' | 'hi' | 'or'>('en'); // default English

  useEffect(() => {
    // Cleanup Voice listeners on unmount
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { from: 'user', text: input };
    let botReply = "🤔 I'm not sure. Can you rephrase?";

    try {
      const lower = input.toLowerCase();

      // 1️⃣ Offline Knowledge Base
      const kb = knowledgeBase[language];
      if (kb) {
        const match = Object.keys(kb).find((key) =>
          lower.includes(key.toLowerCase())
        );
        if (match) botReply = (kb as Record<string, string>)[match];
      }

      // 2️⃣ API Fallbacks
      if (botReply === "🤔 I'm not sure. Can you rephrase?") {
        if (lower.includes('outbreak')) {
          const alerts = await fetchOutbreakAlerts();
          botReply =
            alerts?.alerts?.length > 0
              ? `⚠️ Current outbreaks: ${alerts.alerts
                  .map((a) => a.name)
                  .join(', ')}`
              : '✅ No active outbreaks right now.';
        } else if (lower.includes('vaccine') || lower.includes('vaccination')) {
          const data = await fetchVaccinationSchedule('201310'); // Example PIN
          botReply =
            data?.centers?.length > 0
              ? `💉 Vaccination at ${data.centers[0].name}, Slots: ${
                  data.centers[0].sessions?.[0]?.available_capacity || 0
                }`
              : '❌ No vaccination centers found.';
        }
      }
    } catch (err) {
      console.error('Chatbot error:', err);
      botReply = '⚠️ Error fetching data. Please try again later.';
    }

    setMessages((prev) => [...prev, userMsg, { from: 'bot', text: botReply }]);
    setInput('');
  };

  const startListening = async () => {
    try {
      // Request microphone permission
      if (Platform.OS === 'android') {
        const { status } = await Audio.requestPermissionsAsync();
        if (status !== 'granted') {
          setMessages((prev) => [
            ...prev,
            { from: 'bot', text: "🎤 Please allow microphone access in settings." },
          ]);
          return;
        }
      }

      // Handle speech results
      Voice.onSpeechResults = async (event) => {
        if (event.value && event.value.length > 0) {
          setInput(event.value[0]);
          await Voice.stop(); // stop after first result
        }
      };

      // Handle errors
      Voice.onSpeechError = (err) => {
        console.log('Voice error:', err.error);
        setMessages((prev) => [
          ...prev,
          { from: 'bot', text: "😕 I didn't hear anything. Try again." },
        ]);
      };

      const locale =
        language === 'hi' ? 'hi-IN' : language === 'or' ? 'or-IN' : 'en-US';
      await Voice.start(locale);
    } catch (err) {
      console.error('Voice error:', err);
    }
  };

  return (
    <View style={styles.chatContainer}>
      {/* Messages */}
      <FlatList
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text style={item.from === 'bot' ? styles.botText : styles.userText}>
            {item.text}
          </Text>
        )}
      />

      {/* Input + Mic + Send */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder={`Ask about fever, vaccines, outbreaks... (${language.toUpperCase()})`}
        />
        <TouchableOpacity onPress={startListening} style={styles.iconBtn}>
          <Ionicons name="mic" size={28} color="red" />
        </TouchableOpacity>
        <TouchableOpacity onPress={sendMessage} style={styles.iconBtn}>
          <Ionicons name="send" size={28} color="blue" />
        </TouchableOpacity>
      </View>

      {/* Language Switch */}
      <View style={styles.langSwitch}>
        <TouchableOpacity onPress={() => setLanguage('en')}>
          <Text style={language === 'en' ? styles.activeLang : styles.lang}>
            🇬🇧 EN
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setLanguage('hi')}>
          <Text style={language === 'hi' ? styles.activeLang : styles.lang}>
            🇮🇳 HI
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setLanguage('or')}>
          <Text style={language === 'or' ? styles.activeLang : styles.lang}>
            🌾 OR
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chatContainer: { flex: 1, padding: 10, backgroundColor: '#fff' },
  botText: {
    backgroundColor: '#e0f7fa',
    padding: 10,
    marginVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  userText: {
    backgroundColor: '#c8e6c9',
    padding: 10,
    marginVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-end',
    maxWidth: '80%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 5,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  iconBtn: { paddingHorizontal: 5 },
  langSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    paddingVertical: 5,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  lang: { fontSize: 16, color: '#444' },
  activeLang: { fontSize: 16, fontWeight: 'bold', color: '#007BFF' },
});
