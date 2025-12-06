import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, ChevronUp, Droplet, Shield, Calendar, Thermometer, Moon, ListChecks } from "lucide-react";
import { NextStep } from "@/types";

interface NextStepsChecklistProps {
  steps: NextStep[];
}

const iconMap: Record<string, React.ReactNode> = {
  droplet: <Droplet className="w-5 h-5" />,
  shield: <Shield className="w-5 h-5" />,
  calendar: <Calendar className="w-5 h-5" />,
  thermometer: <Thermometer className="w-5 h-5" />,
  moon: <Moon className="w-5 h-5" />,
};

export function NextStepsChecklist({ steps: initialSteps }: NextStepsChecklistProps) {
  const { currentLanguage, t } = useLanguage();
  const [steps, setSteps] = useState(initialSteps);
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());

  const isLocal = currentLanguage.code !== "en";

  const toggleStep = (stepId: string) => {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    );
  };

  const toggleExpanded = (stepId: string) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepId)) {
        next.delete(stepId);
      } else {
        next.add(stepId);
      }
      return next;
    });
  };

  const completedCount = steps.filter((s) => s.completed).length;

  return (
    <Card variant="default" className="animate-fade-up stagger-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-primary" />
            {t("nextSteps")}
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            {completedCount}/{steps.length}
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-2 rounded-full bg-muted overflow-hidden mt-2">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${(completedCount / steps.length) * 100}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {steps.map((step) => {
          const text = isLocal ? step.textLocal : step.text;
          const explanation = isLocal
            ? step.explanationLocal
            : step.explanation;
          const isExpanded = expandedSteps.has(step.id);

          return (
            <div
              key={step.id}
              className={`p-4 rounded-xl border transition-all duration-200 ${
                step.completed
                  ? "bg-green-50/50 border-green-200"
                  : "bg-card border-border/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <Checkbox
                  id={step.id}
                  checked={step.completed}
                  onCheckedChange={() => toggleStep(step.id)}
                  className="mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={step.id}
                    className={`font-medium cursor-pointer block ${
                      step.completed
                        ? "text-green-700 line-through"
                        : "text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={
                          step.completed ? "text-green-600" : "text-primary"
                        }
                      >
                        {iconMap[step.icon] || "•"}
                      </span>
                      {text}
                    </span>
                  </label>

                  {/* Why toggle */}
                  {explanation && (
                    <button
                      onClick={() => toggleExpanded(step.id)}
                      className="flex items-center gap-1 mt-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-3 h-3" />
                          Hide why
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3 h-3" />
                          Why?
                        </>
                      )}
                    </button>
                  )}

                  {isExpanded && explanation && (
                    <p className="mt-2 text-sm text-muted-foreground animate-fade-in">
                      {explanation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
