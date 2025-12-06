import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { languages } from "@/lib/languages";
import { Button } from "@/components/ui/button";
import { Volume2, Globe, X } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";

export function LanguageSelector() {
  const {
    currentLanguage,
    setCurrentLanguage,
    showLanguageSelector,
    setShowLanguageSelector,
    t,
  } = useLanguage();
  const { speak, speechSupported } = useSpeech();

  if (!showLanguageSelector) return null;

  const handleLanguageSelect = (lang: typeof languages[0]) => {
    setCurrentLanguage(lang);
    setShowLanguageSelector(false);
  };

  const handlePlaySample = (e: React.MouseEvent, lang: typeof languages[0]) => {
    e.stopPropagation();
    const sampleText =
      lang.code === "en"
        ? "Hello! This is how I will speak to you."
        : lang.code === "hi"
        ? "नमस्ते! मैं आपसे इस तरह बात करूंगा।"
        : `Sample in ${lang.name}`;
    speak(sampleText);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg mx-4 animate-scale-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Globe className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-heading-xl text-foreground mb-2">
            {t("chooseLanguage")}
          </h1>
          <p className="text-body-md text-muted-foreground">
            Select your preferred language for the app
          </p>
        </div>

        {/* Language Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 max-h-[50vh] overflow-y-auto px-1">
          {languages.map((lang, index) => (
            <Button
              key={lang.code}
              variant={
                currentLanguage.code === lang.code
                  ? "languageSelected"
                  : "language"
              }
              className={`animate-fade-up stagger-${Math.min(index + 1, 8)}`}
              style={{ animationFillMode: "backwards" }}
              onClick={() => handleLanguageSelect(lang)}
              aria-label={`Choose language: ${lang.nativeName} (${lang.name})`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div className="text-left">
                    <div className="font-semibold text-base">{lang.nativeName}</div>
                    <div className="text-xs text-muted-foreground">
                      {lang.name}
                    </div>
                  </div>
                </div>
                {speechSupported && (
                  <button
                    onClick={(e) => handlePlaySample(e, lang)}
                    className="p-2 rounded-full hover:bg-accent/50 transition-colors"
                    aria-label={`Play sample in ${lang.name}`}
                  >
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                  </button>
                )}
              </div>
            </Button>
          ))}
        </div>

        {/* Primary CTA */}
        <Button
          size="xl"
          className="w-full mb-3"
          onClick={() => setShowLanguageSelector(false)}
        >
          {t("continueIn")} {currentLanguage.nativeName}
        </Button>

        {/* Secondary option */}
        {currentLanguage.code !== "en" && (
          <button
            onClick={() => {
              const english = languages.find((l) => l.code === "en")!;
              setCurrentLanguage(english);
              setShowLanguageSelector(false);
            }}
            className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors py-2"
          >
            {t("useEnglish")}
          </button>
        )}
      </div>
    </div>
  );
}
