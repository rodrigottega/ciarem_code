"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Property, Lead, AgentConfig, UserProfile, FunnelMetrics, Meeting } from "@/types";
import {
  initialProperties,
  initialLeads,
  initialAgentConfig,
  initialUserProfile,
  initialFunnelMetrics,
  initialMeetings,
} from "@/lib/mock-data";

type AppScreen =
  | "login"
  | "onboarding"
  | "onboarding-success"
  | "dashboard"
  | "mini-page"
  | "meetings"
  | "contacts"
  | "properties"
  | "settings";

interface AppState {
  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  onboardingStep: number;
  setOnboardingStep: (step: number) => void;
  properties: Property[];
  setProperties: React.Dispatch<React.SetStateAction<Property[]>>;
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  agentConfig: AgentConfig;
  setAgentConfig: React.Dispatch<React.SetStateAction<AgentConfig>>;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  funnelMetrics: FunnelMetrics;
  meetings: Meeting[];
  setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
  isOnboarded: boolean;
  setIsOnboarded: (v: boolean) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<AppScreen>("login");
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [agentConfig, setAgentConfig] = useState<AgentConfig>(initialAgentConfig);
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile);
  const [funnelMetrics] = useState<FunnelMetrics>(initialFunnelMetrics);
  const [meetings, setMeetings] = useState<Meeting[]>(initialMeetings);
  const [isOnboarded, setIsOnboarded] = useState(false);

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
        onboardingStep,
        setOnboardingStep,
        properties,
        setProperties,
        leads,
        setLeads,
        agentConfig,
        setAgentConfig,
        userProfile,
        setUserProfile,
        funnelMetrics,
        meetings,
        setMeetings,
        isOnboarded,
        setIsOnboarded,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
