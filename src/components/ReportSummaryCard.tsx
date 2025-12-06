import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Eye, EyeOff } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import { ReportData } from "@/types";

interface ReportSummaryCardProps {
  report: ReportData;
}

// Body area icons mapping
const bodyAreaIcons: Record<string, string> = {
  Lungs: "🫁",
  Heart: "❤️",
  Brain: "🧠",
  Bones: "🦴",
  Stomach: "🫃",
  default: "🏥",
};

export function ReportSummaryCard({ report }: ReportSummaryCardProps) {
  const { currentLanguage, t } = useLanguage();
  const { speak, isSpeaking } = useSpeech();
  const [showOriginal, setShowOriginal] = useState(false);

  const isLocal = currentLanguage.code !== "en";
  const summary = isLocal ? report.summaryLocal : report.summary;
  const bodyArea = isLocal ? report.bodyAreaLocal : report.bodyArea;
  const icon = bodyAreaIcons[report.bodyArea] || bodyAreaIcons.default;

  const handleSpeak = () => {
    speak(summary);
  };

  return (
    <Card variant="default" className="animate-fade-up stagger-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-muted-foreground text-sm font-medium uppercase tracking-wide">
            {t("whatReportMeans")}
          </CardTitle>
          <Button
            variant="tts"
            size="icon-sm"
            onClick={handleSpeak}
            disabled={isSpeaking}
            aria-label={t("hearThis")}
          >
            <Volume2 className={`w-4 h-4 ${isSpeaking ? "animate-pulse" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center flex-shrink-0 text-3xl">
            {icon}
          </div>
          <div className="flex-1">
            <p className="text-heading-md text-foreground leading-relaxed">
              {summary}
            </p>
            <p className="text-body-sm text-muted-foreground mt-1">
              Body area: {bodyArea}
            </p>
          </div>
        </div>

        {/* Original text toggle */}
        <div className="mt-4 pt-4 border-t border-border/50">
          <button
            onClick={() => setShowOriginal(!showOriginal)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {showOriginal ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
            {showOriginal ? "Hide original text" : "Show original text"}
          </button>
          {showOriginal && (
            <div className="mt-3 p-3 rounded-lg bg-muted/50 font-mono text-sm text-muted-foreground">
              {report.summary}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
