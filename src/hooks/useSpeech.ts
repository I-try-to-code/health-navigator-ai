import { useState, useCallback, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const languageVoiceMap: Record<string, string> = {
  en: "en-US",
  hi: "hi-IN",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  pt: "pt-BR",
  ar: "ar-SA",
  zh: "zh-CN",
  ja: "ja-JP",
  ko: "ko-KR",
  ta: "ta-IN",
  te: "te-IN",
};

export function useSpeech() {
  const { currentLanguage } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(false);

  useEffect(() => {
    setSpeechSupported("speechSynthesis" in window);
    setRecognitionSupported("webkitSpeechRecognition" in window || "SpeechRecognition" in window);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!speechSupported) return;

      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = languageVoiceMap[currentLanguage.code] || "en-US";
      utterance.rate = 0.9;
      utterance.pitch = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [currentLanguage.code, speechSupported]
  );

  const stopSpeaking = useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [speechSupported]);

  const startListening = useCallback(
    (onResult: (text: string) => void) => {
      if (!recognitionSupported) return;

      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.lang = languageVoiceMap[currentLanguage.code] || "en-US";
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        onResult(text);
      };

      recognition.start();

      // Auto-stop after 30 seconds
      setTimeout(() => {
        if (recognition) {
          recognition.stop();
        }
      }, 30000);

      return recognition;
    },
    [currentLanguage.code, recognitionSupported]
  );

  const stopListening = useCallback(() => {
    setIsListening(false);
  }, []);

  return {
    speak,
    stopSpeaking,
    startListening,
    stopListening,
    isSpeaking,
    isListening,
    speechSupported,
    recognitionSupported,
  };
}
