"use client";

import { useState } from "react";
import { Search, Loader2, Sparkles, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ConfidenceChart } from "./confidence-chart";
import { SourceCredibility } from "./source-credibility";

export interface AnalysisResult {
  id: string;
  title: string;
  verdict: "real" | "fake" | "uncertain";
  confidenceScore: number;
  timestamp: Date;
  breakdown: {
    factualAccuracy: number;
    sourceCredibility: number;
    writingStyle: number;
    crossReference: number;
  };
  sources: {
    name: string;
    trustScore: number;
    status: "verified" | "unverified" | "suspicious";
  }[];
  highlights: string[];
}

interface AnalyzerSectionProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

export function AnalyzerSection({ onAnalysisComplete }: AnalyzerSectionProps) {
  const [articleText, setArticleText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeArticle = async () => {
    if (!articleText.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis with realistic delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Generate mock result based on content
    const mockResult: AnalysisResult = generateMockResult(articleText);
    
    setResult(mockResult);
    setIsAnalyzing(false);
    onAnalysisComplete(mockResult);
  };

  const getVerdictStyles = (verdict: string) => {
    switch (verdict) {
      case "real":
        return {
          bg: "bg-chart-3/20",
          border: "border-chart-3/50",
          text: "text-chart-3",
          glow: "glow-success",
          icon: CheckCircle2,
          label: "Likely Authentic"
        };
      case "fake":
        return {
          bg: "bg-destructive/20",
          border: "border-destructive/50",
          text: "text-destructive",
          glow: "glow-destructive",
          icon: XCircle,
          label: "Potentially Fake"
        };
      default:
        return {
          bg: "bg-chart-4/20",
          border: "border-chart-4/50",
          text: "text-chart-4",
          glow: "",
          icon: AlertTriangle,
          label: "Uncertain"
        };
    }
  };

  return (
    <section id="analyze" className="relative py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Search className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">News Analyzer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Paste Your Article
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Simply paste the news article or headline you want to verify, and our AI will analyze it instantly.
          </p>
        </div>

        {/* Input area */}
        <div className="glass-strong rounded-2xl p-6 sm:p-8 mb-8">
          <Textarea
            placeholder="Paste your news article, headline, or claim here..."
            className="min-h-[200px] bg-background/50 border-border text-foreground placeholder:text-muted-foreground resize-none text-lg"
            value={articleText}
            onChange={(e) => setArticleText(e.target.value)}
          />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            <p className="text-sm text-muted-foreground">
              {articleText.length} characters • {articleText.split(/\s+/).filter(Boolean).length} words
            </p>
            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground glow-primary"
              onClick={analyzeArticle}
              disabled={!articleText.trim() || isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Analyze Article
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Analysis progress */}
        {isAnalyzing && (
          <div className="glass-strong rounded-2xl p-8 mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">Analyzing Content</h3>
              <p className="text-muted-foreground text-sm">
                Cross-referencing sources and evaluating credibility...
              </p>
            </div>
            <div className="mt-6 space-y-3">
              {["Extracting key claims...", "Checking source credibility...", "Cross-referencing facts...", "Generating report..."].map((step, i) => (
                <div key={step} className="flex items-center gap-3 text-sm">
                  <div className={`w-2 h-2 rounded-full ${i < 3 ? "bg-primary" : "bg-muted"}`} />
                  <span className={i < 3 ? "text-foreground" : "text-muted-foreground"}>{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isAnalyzing && (
          <div className="space-y-6">
            {/* Verdict card */}
            {(() => {
              const styles = getVerdictStyles(result.verdict);
              const Icon = styles.icon;
              return (
                <div className={`glass-strong rounded-2xl p-8 ${styles.border} border ${styles.glow}`}>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className={`w-20 h-20 rounded-full ${styles.bg} flex items-center justify-center`}>
                      <Icon className={`h-10 w-10 ${styles.text}`} />
                    </div>
                    <div className="text-center sm:text-left flex-1">
                      <h3 className={`text-2xl font-bold ${styles.text} mb-2`}>
                        {styles.label}
                      </h3>
                      <p className="text-muted-foreground">
                        Our AI has analyzed this content with {result.confidenceScore}% confidence.
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-bold text-foreground">{result.confidenceScore}%</div>
                      <p className="text-sm text-muted-foreground mt-1">Confidence Score</p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Charts and detailed analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ConfidenceChart breakdown={result.breakdown} />
              <SourceCredibility sources={result.sources} />
            </div>

            {/* Key findings */}
            <div className="glass-strong rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-foreground mb-4">Key Findings</h4>
              <ul className="space-y-3">
                {result.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">{i + 1}</span>
                    </div>
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function generateMockResult(text: string): AnalysisResult {
  const words = text.toLowerCase();
  const hasSuspiciousWords = ["shocking", "unbelievable", "secret", "they don't want you to know", "miracle", "conspiracy"].some(w => words.includes(w));
  
  const verdict = hasSuspiciousWords ? "fake" : text.length > 200 ? "real" : "uncertain";
  const baseScore = verdict === "real" ? 85 : verdict === "fake" ? 25 : 55;
  const confidenceScore = Math.min(98, Math.max(15, baseScore + Math.floor(Math.random() * 15) - 7));

  return {
    id: Date.now().toString(),
    title: text.substring(0, 50) + (text.length > 50 ? "..." : ""),
    verdict,
    confidenceScore,
    timestamp: new Date(),
    breakdown: {
      factualAccuracy: verdict === "real" ? 88 + Math.floor(Math.random() * 10) : 20 + Math.floor(Math.random() * 30),
      sourceCredibility: verdict === "real" ? 82 + Math.floor(Math.random() * 15) : 15 + Math.floor(Math.random() * 25),
      writingStyle: verdict === "real" ? 75 + Math.floor(Math.random() * 20) : 30 + Math.floor(Math.random() * 30),
      crossReference: verdict === "real" ? 90 + Math.floor(Math.random() * 8) : 10 + Math.floor(Math.random() * 20),
    },
    sources: [
      { name: "Reuters", trustScore: 95, status: verdict === "real" ? "verified" : "unverified" },
      { name: "Associated Press", trustScore: 94, status: verdict === "real" ? "verified" : "unverified" },
      { name: "BBC News", trustScore: 92, status: verdict === "real" ? "verified" : "suspicious" },
      { name: "Unknown Blog", trustScore: 15, status: "suspicious" },
    ],
    highlights: verdict === "real" ? [
      "Claims are consistent with verified reports from multiple credible sources",
      "Writing style matches professional journalism standards",
      "No sensationalist language or emotional manipulation detected",
      "Author and publication have established credibility track record",
    ] : verdict === "fake" ? [
      "Multiple claims could not be verified by credible sources",
      "Sensationalist language and emotional appeals detected",
      "Source has history of publishing misleading content",
      "Key facts contradict official records and verified reports",
    ] : [
      "Some claims verified, others require additional fact-checking",
      "Mixed signals from credibility analysis",
      "Recommend cross-referencing with additional sources",
      "Content may contain both accurate and inaccurate information",
    ],
  };
}
