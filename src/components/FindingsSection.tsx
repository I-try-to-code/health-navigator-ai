import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Info, AlertCircle, CheckCircle } from "lucide-react";
import { Finding } from "@/types";

interface FindingsSectionProps {
  findings: Finding[];
}

function FindingCard({ finding, index }: { finding: Finding; index: number }) {
  const { currentLanguage, t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  const isLocal = currentLanguage.code !== "en";
  const name = isLocal ? finding.nameLocal : finding.name;
  const explanation = isLocal ? finding.explanationLocal : finding.explanation;

  return (
    <Card
      variant="interactive"
      className={`animate-fade-up stagger-${Math.min(index + 5, 8)}`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
              <span className="text-lg">🔬</span>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  {t("confidence")}: {finding.confidence}%
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    finding.infectious
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {finding.infectious ? t("infectious") : t("notInfectious")}
                </span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon-sm" className="rounded-full">
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Expanded content */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-border/50 animate-fade-in">
            <div className="flex items-start gap-2 mb-3">
              <Info className="w-4 h-4 text-info mt-0.5 flex-shrink-0" />
              <p className="text-body-sm text-muted-foreground">{explanation}</p>
            </div>
            <div className="flex items-center gap-2">
              {finding.infectious ? (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-500" />
                  <span className="text-sm text-amber-700">
                    Take precautions to prevent spread
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-700">
                    Not contagious to others
                  </span>
                </>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function FindingsSection({ findings }: FindingsSectionProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-3 animate-fade-up stagger-5">
      <h2 className="text-heading-md text-foreground px-1">{t("findings")}</h2>
      <div className="space-y-3">
        {findings.map((finding, index) => (
          <FindingCard key={finding.id} finding={finding} index={index} />
        ))}
      </div>
    </div>
  );
}
