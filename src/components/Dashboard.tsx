import React, { useState, useCallback } from "react";
import { UploadArea } from "./UploadArea";
import { ReportSummaryCard } from "./ReportSummaryCard";
import { InferenceCard } from "./InferenceCard";
import { SeverityMeter } from "./SeverityMeter";
import { FindingsSection } from "./FindingsSection";
import { QAAssistant } from "./QAAssistant";
import { DoctorRecommendations } from "./DoctorRecommendations";
import { NextStepsChecklist } from "./NextStepsChecklist";
import { DisclaimerCard } from "./DisclaimerCard";
import { UploadStatus, ReportData } from "@/types";
import { mockReport, mockDoctors, mockNextSteps } from "@/lib/mockData";

export function Dashboard() {
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string>();
  const [report, setReport] = useState<ReportData | null>(null);

  const simulateUpload = useCallback(() => {
    setUploadStatus("uploading");
    setUploadProgress(0);
    setUploadError(undefined);

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setUploadStatus("processing");

          // Simulate processing
          setTimeout(() => {
            setUploadStatus("completed");
            setReport(mockReport);
          }, 2500);

          return 100;
        }
        return prev + 10;
      });
    }, 200);
  }, []);

  const handleFileSelect = useCallback(
    (file: File) => {
      // Validate file
      const maxSize = 10 * 1024 * 1024; // 10 MB
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];

      if (file.size > maxSize) {
        setUploadError("Please upload files under 10 MB.");
        setUploadStatus("error");
        return;
      }

      if (!allowedTypes.includes(file.type)) {
        setUploadError("We accept .pdf, .jpg, .png files only.");
        setUploadStatus("error");
        return;
      }

      simulateUpload();
    },
    [simulateUpload]
  );

  const handleUseSample = useCallback(() => {
    simulateUpload();
  }, [simulateUpload]);

  return (
    <main className="pt-16 pb-8 min-h-screen">
      <div className="container px-4 py-6 space-y-6 max-w-[920px]">
        {/* Upload section - always shown at top, changes based on status */}
        <UploadArea
          onFileSelect={handleFileSelect}
          onUseSample={handleUseSample}
          status={uploadStatus}
          progress={uploadProgress}
          error={uploadError}
        />

        {/* Results section - shown after successful upload */}
        {report && uploadStatus === "completed" && (
          <>
            {/* What the report is about */}
            <ReportSummaryCard report={report} />

            {/* Main inference */}
            <InferenceCard report={report} />

            {/* Severity meter */}
            <SeverityMeter severity={report.severity} />

            {/* Findings */}
            <FindingsSection findings={report.findings} />

            {/* Q&A Assistant */}
            <QAAssistant />

            {/* Doctor recommendations */}
            <DoctorRecommendations report={report} doctors={mockDoctors} />

            {/* Next steps checklist */}
            <NextStepsChecklist steps={mockNextSteps} />

            {/* Disclaimer */}
            <DisclaimerCard />
          </>
        )}
      </div>
    </main>
  );
}
