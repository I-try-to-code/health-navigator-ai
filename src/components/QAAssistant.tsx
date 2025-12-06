import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Mic, Volume2, MicOff, MessageCircle, Bot, User } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import { Message } from "@/types";
import { qaResponses } from "@/lib/mockData";

export function QAAssistant() {
  const { currentLanguage, t } = useLanguage();
  const { speak, startListening, isListening, isSpeaking, recognitionSupported, speechSupported } = useSpeech();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isLocal = currentLanguage.code !== "en";

  const suggestedChips = [
    { key: "isInfectious", label: t("isInfectious") },
    { key: "howUrgent", label: t("howUrgent") },
    { key: "whatMedicines", label: t("whatMedicines") },
    { key: "canFamilyGetInfected", label: t("canFamilyGetInfected") },
  ];

  const getResponse = (questionKey: string): string => {
    const response = qaResponses[questionKey];
    if (response) {
      return isLocal && response.hi ? response.hi : response.en;
    }
    return isLocal
      ? "क्षमा करें, मैं इस प्रश्न का उत्तर नहीं दे सकता। कृपया अपने डॉक्टर से परामर्श करें।"
      : "I'm sorry, I cannot answer this question. Please consult your doctor.";
  };

  const handleChipClick = async (chip: { key: string; label: string }) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: chip.label,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const response = getResponse(chip.key);
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const fallbackResponse = isLocal
      ? "यह AI सहायता है। कृपया विशिष्ट चिकित्सा सलाह के लिए अपने डॉक्टर से परामर्श करें।"
      : "This is AI assistance. Please consult your doctor for specific medical advice.";

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: fallbackResponse,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleVoiceInput = () => {
    startListening((text) => {
      setInputValue(text);
    });
  };

  const handleSpeakMessage = (content: string) => {
    speak(content);
  };

  return (
    <Card variant="default" className="animate-fade-up stagger-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary" />
          {t("askQuestion")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Suggested chips */}
        <div className="flex flex-wrap gap-2">
          {suggestedChips.map((chip) => (
            <Button
              key={chip.key}
              variant="chip"
              onClick={() => handleChipClick(chip)}
              disabled={isLoading}
            >
              {chip.label}
            </Button>
          ))}
        </div>

        {/* Chat messages */}
        {messages.length > 0 && (
          <div className="max-h-64 overflow-y-auto space-y-3 p-3 rounded-xl bg-muted/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-card border border-border rounded-tl-sm"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  {message.role === "assistant" && speechSupported && (
                    <button
                      onClick={() => handleSpeakMessage(message.content)}
                      className="mt-2 text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" />
                      Read aloud
                    </button>
                  )}
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-secondary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="p-3 rounded-2xl bg-card border border-border rounded-tl-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground text-center">
          This is AI assistance, not a diagnosis.
        </p>

        {/* Input area */}
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={t("askQuestion")}
            className="flex-1"
          />
          {recognitionSupported && (
            <Button
              variant={isListening ? "default" : "secondary"}
              size="icon"
              onClick={handleVoiceInput}
              disabled={isListening}
            >
              {isListening ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </Button>
          )}
          <Button size="icon" onClick={handleSend} disabled={!inputValue.trim() || isLoading}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
