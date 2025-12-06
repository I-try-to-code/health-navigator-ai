import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, ExternalLink } from "lucide-react";

export function DisclaimerCard() {
  const { t } = useLanguage();

  return (
    <Card variant="glass" className="animate-fade-up">
      <CardContent className="py-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {t("disclaimer")}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("privacyNote")}{" "}
              <a
                href="#"
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                {t("learnMore")}
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
