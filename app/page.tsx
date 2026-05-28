"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AnalyzerSection, type AnalysisResult } from "@/components/analyzer-section";
import { HistoryDashboard } from "@/components/history-dashboard";
import { Footer } from "@/components/footer";

export default function Home() {
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setHistory((prev) => [...prev, result]);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AnalyzerSection onAnalysisComplete={handleAnalysisComplete} />
      <HistoryDashboard history={history} onClearHistory={handleClearHistory} />
      <Footer />
    </main>
  );
}
