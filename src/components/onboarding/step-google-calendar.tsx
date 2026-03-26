"use client";

import { useState } from "react";
import { Calendar, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/lib/store";
import { sleep } from "@/lib/utils";

type Phase = "idle" | "connecting" | "success";

export function GoogleCalendarConnect({ onNext }: { onNext: () => void }) {
  const { setUserProfile } = useApp();
  const [phase, setPhase] = useState<Phase>("idle");

  async function handleConnect() {
    setPhase("connecting");
    await sleep(2500);

    setUserProfile((prev) => ({
      ...prev,
      googleCalendarConnected: true,
      googleCalendarEmail: "carlos@mendezrealty.com",
    }));

    setPhase("success");
  }

  async function handleContinue() {
    onNext();
  }

  // Connecting state
  if (phase === "connecting") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-16">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-sm font-medium text-muted-foreground">
            Connecting to Google Calendar...
          </p>
        </CardContent>
      </Card>
    );
  }

  // Success state
  if (phase === "success") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-16">
          <CheckCircle className="h-12 w-12 text-green-500" />
          <div className="text-center">
            <p className="text-lg font-semibold">Successfully connected</p>
            <p className="text-sm text-muted-foreground">
              Your Google Calendar is now linked.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 px-4 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">carlos@mendezrealty.com</p>
              <Badge variant="secondary" className="mt-0.5 text-xs font-normal">
                Google Calendar
              </Badge>
            </div>
          </div>

          <Button size="lg" onClick={handleContinue}>
            Continue
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Idle state
  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <Calendar className="h-7 w-7 text-muted-foreground" />
        </div>
        <CardTitle>Connect Google Calendar</CardTitle>
        <CardDescription>
          Allow the AI agent to schedule property visits and meetings with leads
          directly on your calendar. This ensures you never double-book and
          leads get instant confirmations.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center pt-2">
        <Button size="lg" onClick={handleConnect}>
          <Calendar className="mr-2 h-4 w-4" />
          Connect Google Calendar
        </Button>
      </CardContent>
    </Card>
  );
}
