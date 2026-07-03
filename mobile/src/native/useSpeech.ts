import { useRef } from "react";
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from "expo-speech-recognition";
export function useSpeech() {
  const last = useRef("");
  const start = () => { last.current = ""; ExpoSpeechRecognitionModule.start({ lang: "en-US", interimResults: true }); };
  const stop = async () => { ExpoSpeechRecognitionModule.stop(); return last.current; };
  useSpeechRecognitionEvent("result", (e) => { last.current = e.results?.[0]?.transcript ?? last.current; });
  return { start, stop };
}
