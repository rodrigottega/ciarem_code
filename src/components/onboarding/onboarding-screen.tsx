"use client";

import { useApp } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ImportProperties } from "./step-import-properties";
import { WhatsAppSetup } from "./step-whatsapp";
import { AIAgentConfig } from "./step-ai-config";
import { GoogleCalendarConnect } from "./step-google-calendar";

const TOTAL_STEPS = 4;

const stepLabels = [
  "Import Properties",
  "WhatsApp Setup",
  "AI Agent Config",
  "Google Calendar",
];

export function OnboardingScreen() {
  const { onboardingStep, setOnboardingStep, setScreen } = useApp();

  const progressPercent = ((onboardingStep) / TOTAL_STEPS) * 100;

  function handleNext() {
    if (onboardingStep < TOTAL_STEPS - 1) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      setScreen("onboarding-success");
    }
  }

  return (
    <div className="min-h-screen bg-muted">
      {/* Top bar */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <h1 className="font-semibold text-lg tracking-tight">Ciarem</h1>
          <span className="text-sm text-muted-foreground">
            Step {onboardingStep + 1} of {TOTAL_STEPS}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mx-auto max-w-2xl px-4 pt-4">
        <Progress value={progressPercent} className="h-2" />
        <p className="mt-2 text-xs text-muted-foreground">
          {stepLabels[onboardingStep]}
        </p>
      </div>

      {/* Step content */}
      <div className="mx-auto max-w-2xl px-4 py-6">
        {onboardingStep === 0 && <ImportProperties onNext={handleNext} />}
        {onboardingStep === 1 && <WhatsAppSetup onNext={handleNext} />}
        {onboardingStep === 2 && <AIAgentConfig onNext={handleNext} />}
        {onboardingStep === 3 && <GoogleCalendarConnect onNext={handleNext} />}
      </div>
    </div>
  );
}
