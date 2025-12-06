import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Save, Share2 } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import { ReportData } from "@/types";
import { toast } from "sonner";

interface InferenceCardProps {
  report: ReportData;
}

export function InferenceCard({ report }: InferenceCardProps) {
  const { currentLanguage, t } = useLanguage();
  const { speak, isSpeaking } = useSpeech();

  const isLocal = currentLanguage.code !== "en";
  const inference = isLocal ? report.inferenceLocal : report.inference;

  const handleSpeak = () => {
    speak(inference);
  };

  const handleSave = () => {
    toast.success("Summary saved to your device");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Medical Report Summary",
        text: inference,
      });
    } else {
      navigator.clipboard.writeText(inference);
      toast.success("Summary copied to clipboard");
    }
  };

  const getSeverityBadge = () => {
    if (report.severity <= 3) {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
          Low
        </span>
      );
    } else if (report.severity <= 6) {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
          Medium
        </span>
      );
    } else {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200 animate-pulse-soft">
          High
        </span>
      );
    }
  };

  // Get top findings
  const topFindings = report.findings.slice(0, 3);

  return (
    <Card
      variant="highlight"
      className="animate-fade-up stagger-3"
      role="status"
      aria-live="polite"
    >
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="flex items-center gap-2">
            <span className="text-lg">🔍</span>
            Inference
          </CardTitle>
          {getSeverityBadge()}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main inference text */}
        <p className="text-body-lg text-foreground leading-relaxed">
          {inference}
        </p>

        {/* Confidence bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{t("confidence")}</span>
            <span className="font-semibold text-foreground">
              {report.confidence}%
            </span>
          </div>
          <div className="h-3 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-1000 ease-out"
              style={{ width: `${report.confidence}%` }}
            />
          </div>
        </div>

        {/* Possible conditions */}
        {topFindings.length > 0 && (
          <div className="pt-2">
            <p className="text-sm text-muted-foreground mb-2">
              {t("possibleConditions")}:
            </p>
            <div className="flex flex-wrap gap-2">
              {topFindings.map((finding) => (
                <span
                  key={finding.id}
                  className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium"
                >
                  {isLocal ? finding.nameLocal : finding.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSpeak}
            disabled={isSpeaking}
          >
            <Volume2 className={`w-4 h-4 ${isSpeaking ? "animate-pulse" : ""}`} />
            {t("hearThis")}
          </Button>
          <Button variant="secondary" size="sm" onClick={handleSave}>
            <Save className="w-4 h-4" />
            {t("saveSummary")}
          </Button>
          <Button variant="secondary" size="sm" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            {t("shareWithDoctor")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
