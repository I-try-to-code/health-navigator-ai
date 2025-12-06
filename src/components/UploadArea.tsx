import React, { useState, useRef, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Camera, FileText, Loader2, Check, AlertCircle, X } from "lucide-react";
import { UploadStatus } from "@/types";

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  onUseSample: () => void;
  status: UploadStatus;
  progress?: number;
  error?: string;
}

export function UploadArea({
  onFileSelect,
  onUseSample,
  status,
  progress = 0,
  error,
}: UploadAreaProps) {
  const { t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  if (status === "uploading") {
    return (
      <Card variant="highlight" className="animate-fade-up">
        <CardContent className="py-12 text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 36}`}
                strokeDashoffset={`${2 * Math.PI * 36 * (1 - progress / 100)}`}
                className="text-primary transition-all duration-300"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-semibold text-foreground">
                {progress}%
              </span>
            </div>
          </div>
          <p className="text-body-lg text-foreground">Uploading...</p>
        </CardContent>
      </Card>
    );
  }

  if (status === "processing") {
    return (
      <Card variant="highlight" className="animate-fade-up">
        <CardContent className="py-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <Loader2 className="w-full h-full text-primary animate-spin" />
          </div>
          <p className="text-body-lg text-foreground mb-2">{t("analyzing")}</p>
          <p className="text-sm text-muted-foreground">
            This usually takes 10-15 seconds
          </p>
        </CardContent>
      </Card>
    );
  }

  if (status === "completed") {
    return (
      <Card variant="default" className="animate-fade-up border-green-200 bg-green-50/50">
        <CardContent className="py-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <Check className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="font-semibold text-green-800">Report uploaded successfully</p>
            <p className="text-sm text-green-600">Analysis complete</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (status === "error") {
    return (
      <Card variant="default" className="animate-fade-up border-red-200 bg-red-50/50">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-red-800">Upload failed</p>
              <p className="text-sm text-red-600 mb-3">{error || "Something went wrong"}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                Try again
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="default" className="animate-fade-up">
      <CardContent className="p-0">
        {/* Drag & Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative p-8 md:p-12 text-center rounded-2xl border-2 border-dashed transition-all duration-300
            ${
              isDragging
                ? "border-primary bg-primary/5 scale-[1.02]"
                : "border-border/50 bg-muted/30"
            }
          `}
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-heading-md text-foreground mb-2">
            {t("uploadTitle")}
          </h2>
          <p className="text-body-md text-muted-foreground mb-6">
            {t("dragDrop")}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />

            <Button
              variant="upload"
              size="lg"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 sm:flex-initial"
            >
              <Upload className="w-5 h-5" />
              {t("uploadFromDevice")}
            </Button>

            <Button
              variant="upload"
              size="lg"
              onClick={() => cameraInputRef.current?.click()}
              className="flex-1 sm:flex-initial"
            >
              <Camera className="w-5 h-5" />
              {t("takePhoto")}
            </Button>
          </div>

          {/* Sample option */}
          <div className="mt-6 pt-6 border-t border-border/50">
            <Button variant="ghost" onClick={onUseSample}>
              <FileText className="w-4 h-4 mr-2" />
              {t("useSample")}
            </Button>
          </div>

          {/* File format hint */}
          <p className="mt-4 text-xs text-muted-foreground">
            Supported: PDF, JPG, PNG (max 10 MB)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
