import Voice from "@react-native-voice/voice";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Button, Text, View } from "react-native";

export default function HomeScreen() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    Voice.onSpeechStart = () => setListening(true);
    Voice.onSpeechEnd = () => setListening(false);
    Voice.onSpeechResults = (event) => {
      setText(event.value[0]);
    };

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const startListening = async () => {
    setText("");
    try {
      await Voice.start("en-US");
    } catch (error) {
      console.error(error);
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
      setListening(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Speech-to-Text</Text>

      <Button
        title={listening ? "Listening..." : "Start Listening"}
        onPress={startListening}
        disabled={listening}
      />
      <Button
        title="Stop Listening"
        onPress={stopListening}
        disabled={!listening}
      />

      {listening && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      <Text style={{ marginTop: 30, fontSize: 16 }}>{text}</Text>
    </View>
  );
}
