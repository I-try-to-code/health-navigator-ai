import React from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { LanguageSelector } from "@/components/LanguageSelector";
import { TopBar } from "@/components/TopBar";
import { Dashboard } from "@/components/Dashboard";

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <LanguageSelector />
        <TopBar />
        <Dashboard />
      </div>
    </LanguageProvider>
  );
};

export default Index;
