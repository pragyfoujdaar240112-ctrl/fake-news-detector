"use client";

import { CheckCircle2, AlertCircle, XCircle, ExternalLink } from "lucide-react";

interface SourceCredibilityProps {
  sources: {
    name: string;
    trustScore: number;
    status: "verified" | "unverified" | "suspicious";
  }[];
}

export function SourceCredibility({ sources }: SourceCredibilityProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle2 className="h-5 w-5 text-chart-3" />;
      case "suspicious":
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <AlertCircle className="h-5 w-5 text-chart-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "verified":
        return "Verified";
      case "suspicious":
        return "Suspicious";
      default:
        return "Unverified";
    }
  };

  const getTrustScoreColor = (score: number) => {
    if (score >= 80) return "text-chart-3";
    if (score >= 50) return "text-chart-4";
    return "text-destructive";
  };

  const getTrustScoreBg = (score: number) => {
    if (score >= 80) return "bg-chart-3";
    if (score >= 50) return "bg-chart-4";
    return "bg-destructive";
  };

  return (
    <div className="glass-strong rounded-2xl p-6">
      <h4 className="text-lg font-semibold text-foreground mb-6">Source Credibility</h4>
      
      <div className="space-y-4">
        {sources.map((source, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 rounded-xl bg-background/50 hover:bg-secondary/50 transition-colors"
          >
            {getStatusIcon(source.status)}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground truncate">{source.name}</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
              </div>
              <span className="text-sm text-muted-foreground">{getStatusLabel(source.status)}</span>
            </div>

            <div className="text-right flex-shrink-0">
              <div className={`text-lg font-bold ${getTrustScoreColor(source.trustScore)}`}>
                {source.trustScore}%
              </div>
              <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${getTrustScoreBg(source.trustScore)}`}
                  style={{ width: `${source.trustScore}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Overall credibility */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Overall Source Trust</span>
          <div className="flex items-center gap-2">
            {(() => {
              const avgScore = Math.round(sources.reduce((acc, s) => acc + s.trustScore, 0) / sources.length);
              const verifiedCount = sources.filter(s => s.status === "verified").length;
              return (
                <>
                  <span className={`text-xl font-bold ${getTrustScoreColor(avgScore)}`}>
                    {avgScore}%
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({verifiedCount}/{sources.length} verified)
                  </span>
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
