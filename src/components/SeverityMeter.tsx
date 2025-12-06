import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, AlertTriangle } from "lucide-react";

interface SeverityMeterProps {
  severity: number; // 0-10
}

export function SeverityMeter({ severity }: SeverityMeterProps) {
  const { t } = useLanguage();

  const getSeverityInfo = () => {
    if (severity <= 3) {
      return {
        level: "low",
        color: "bg-green-500",
        bgColor: "bg-green-50",
        textColor: "text-green-800",
        borderColor: "border-green-200",
        label: t("lowSeverity"),
        icon: "✓",
      };
    } else if (severity <= 6) {
      return {
        level: "medium",
        color: "bg-amber-500",
        bgColor: "bg-amber-50",
        textColor: "text-amber-800",
        borderColor: "border-amber-200",
        label: t("mediumSeverity"),
        icon: "⚠",
      };
    } else {
      return {
        level: "high",
        color: "bg-red-500",
        bgColor: "bg-red-50",
        textColor: "text-red-800",
        borderColor: "border-red-200",
        label: t("highSeverity"),
        icon: "⚡",
      };
    }
  };

  const info = getSeverityInfo();

  return (
    <Card
      variant="severity"
      className={`animate-fade-up stagger-4 ${info.bgColor} ${info.borderColor} border-l-4`}
      style={{ borderLeftColor: `hsl(var(--severity-${info.level}))` }}
    >
      <CardHeader className="pb-2">
        <CardTitle className={`text-base ${info.textColor}`}>
          <span className="flex items-center gap-2">
            <span className="text-xl">{info.icon}</span>
            {t("severity")}: {severity}/10
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Severity bar */}
        <div className="relative">
          <div className="h-4 rounded-full bg-muted/50 overflow-hidden flex">
            {/* Green segment (0-3) */}
            <div className="w-[30%] h-full bg-green-200 border-r border-white/50" />
            {/* Yellow segment (4-6) */}
            <div className="w-[30%] h-full bg-amber-200 border-r border-white/50" />
            {/* Red segment (7-10) */}
            <div className="w-[40%] h-full bg-red-200" />
          </div>
          {/* Indicator */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-foreground border-2 border-white shadow-md transition-all duration-500"
            style={{ left: `calc(${(severity / 10) * 100}% - 8px)` }}
          />
        </div>

        {/* Recommendation */}
        <p className={`text-body-md font-medium ${info.textColor}`}>
          {info.label}
        </p>

        {/* Emergency CTA for high severity */}
        {severity >= 8 && (
          <Button
            variant="severityHigh"
            size="lg"
            className="w-full mt-2"
            onClick={() => window.open("tel:108")}
          >
            <Phone className="w-5 h-5" />
            {t("callNearestFacility")}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
