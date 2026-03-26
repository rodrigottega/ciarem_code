"use client";

import { AppProvider, useApp } from "@/lib/store";
import { ToastProvider, Toaster } from "@/components/ui/toast";
import { LoginScreen } from "@/components/layout/login-screen";
import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";
import { OnboardingSuccess } from "@/components/onboarding/onboarding-success";
import { AppShell } from "@/components/layout/app-shell";

function AppRouter() {
  const { screen } = useApp();

  switch (screen) {
    case "login":
      return <LoginScreen />;
    case "onboarding":
      return <OnboardingScreen />;
    case "onboarding-success":
      return <OnboardingSuccess />;
    default:
      return <AppShell />;
  }
}

export default function Home() {
  return (
    <AppProvider>
      <ToastProvider>
        <AppRouter />
        <Toaster />
      </ToastProvider>
    </AppProvider>
  );
}
