"use client";

import { Sparkles, ArrowRight, Zap, Brain, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToAnalyze = () => {
    document.getElementById("analyze")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 animate-gradient" />
      
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-chart-3/20 rounded-full blur-3xl animate-pulse-glow" />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground">AI-Powered Truth Detection</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          <span className="text-foreground">Detect </span>
          <span className="text-gradient">Fake News</span>
          <br />
          <span className="text-foreground">in Seconds</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Harness the power of advanced AI to verify news articles instantly. 
          Get confidence scores, source credibility analysis, and protect yourself from misinformation.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary text-lg px-8 py-6"
            onClick={scrollToAnalyze}
          >
            Analyze Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-border text-foreground hover:bg-secondary text-lg px-8 py-6"
          >
            Watch Demo
          </Button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="glass rounded-xl p-6 hover:bg-secondary/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 mx-auto">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Instant Analysis</h3>
            <p className="text-sm text-muted-foreground">Results in under 3 seconds</p>
          </div>

          <div className="glass rounded-xl p-6 hover:bg-secondary/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-chart-3/20 flex items-center justify-center mb-4 mx-auto">
              <Brain className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">99.2% Accuracy</h3>
            <p className="text-sm text-muted-foreground">Trained on millions of articles</p>
          </div>

          <div className="glass rounded-xl p-6 hover:bg-secondary/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4 mx-auto">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Source Verification</h3>
            <p className="text-sm text-muted-foreground">Cross-reference 10K+ sources</p>
          </div>
        </div>
      </div>
    </section>
  );
}
