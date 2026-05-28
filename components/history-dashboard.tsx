"use client";

import { History, CheckCircle2, XCircle, AlertTriangle, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AnalysisResult } from "./analyzer-section";

interface HistoryDashboardProps {
  history: AnalysisResult[];
  onClearHistory: () => void;
}

export function HistoryDashboard({ history, onClearHistory }: HistoryDashboardProps) {
  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case "real":
        return <CheckCircle2 className="h-5 w-5 text-chart-3" />;
      case "fake":
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-chart-4" />;
    }
  };

  const getVerdictBg = (verdict: string) => {
    switch (verdict) {
      case "real":
        return "bg-chart-3/10 border-chart-3/20";
      case "fake":
        return "bg-destructive/10 border-destructive/20";
      default:
        return "bg-chart-4/10 border-chart-4/20";
    }
  };

  const getVerdictLabel = (verdict: string) => {
    switch (verdict) {
      case "real":
        return "Authentic";
      case "fake":
        return "Fake";
      default:
        return "Uncertain";
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  // Stats calculations
  const totalAnalyzed = history.length;
  const fakeCount = history.filter(h => h.verdict === "fake").length;
  const realCount = history.filter(h => h.verdict === "real").length;
  const avgConfidence = totalAnalyzed > 0 
    ? Math.round(history.reduce((acc, h) => acc + h.confidenceScore, 0) / totalAnalyzed)
    : 0;

  return (
    <section id="history" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <History className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Analysis History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Your Analysis Dashboard
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Track all your previously analyzed articles and monitor patterns in misinformation.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-foreground mb-1">{totalAnalyzed}</div>
            <div className="text-sm text-muted-foreground">Total Analyzed</div>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-chart-3 mb-1">{realCount}</div>
            <div className="text-sm text-muted-foreground">Verified Real</div>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-destructive mb-1">{fakeCount}</div>
            <div className="text-sm text-muted-foreground">Detected Fake</div>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-1">{avgConfidence}%</div>
            <div className="text-sm text-muted-foreground">Avg Confidence</div>
          </div>
        </div>

        {/* History list */}
        <div className="glass-strong rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Recent Analyses</h3>
            {history.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive"
                onClick={onClearHistory}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <History className="h-8 w-8 text-muted-foreground" />
              </div>
              <h4 className="text-lg font-medium text-foreground mb-2">No analyses yet</h4>
              <p className="text-muted-foreground text-sm">
                Start by analyzing your first article above
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.slice().reverse().map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:bg-secondary/30 ${getVerdictBg(item.verdict)}`}
                >
                  <div className="flex-shrink-0">
                    {getVerdictIcon(item.verdict)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-medium truncate">{item.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-sm ${
                        item.verdict === "real" ? "text-chart-3" : 
                        item.verdict === "fake" ? "text-destructive" : "text-chart-4"
                      }`}>
                        {getVerdictLabel(item.verdict)}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatTime(item.timestamp)}
                      </span>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="text-lg font-bold text-foreground">{item.confidenceScore}%</div>
                    <div className="text-xs text-muted-foreground">confidence</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
