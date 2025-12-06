import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe, Volume2, VolumeX, User, Menu } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";

interface TopBarProps {
  onPlayAll?: () => void;
}

export function TopBar({ onPlayAll }: TopBarProps) {
  const { currentLanguage, setShowLanguageSelector, t } = useLanguage();
  const { isSpeaking, stopSpeaking, speechSupported } = useSpeech();

  const handleTTSToggle = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (onPlayAll) {
      onPlayAll();
    }
  };

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-40 h-14 md:h-[56px] bg-card/80 backdrop-blur-md border-b border-border/50 shadow-soft"
    >
      <div className="container h-full flex items-center justify-between px-4">
        {/* Logo & App Name */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">M</span>
          </div>
          <span className="font-semibold text-foreground hidden sm:inline">
            MediScan
          </span>
        </div>

        {/* Language Selector */}
        <button
          onClick={() => setShowLanguageSelector(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 hover:bg-secondary transition-colors"
          aria-label="Change language"
        >
          <Globe className="w-4 h-4 text-secondary-foreground" />
          <span className="text-sm font-medium text-secondary-foreground">
            {currentLanguage.flag} {currentLanguage.nativeName}
          </span>
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {speechSupported && (
            <Button
              variant="tts"
              size="icon-sm"
              onClick={handleTTSToggle}
              aria-label={isSpeaking ? "Stop speaking" : "Play all content"}
              className={isSpeaking ? "bg-primary text-primary-foreground" : ""}
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t("history")}
            className="rounded-full"
          >
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
