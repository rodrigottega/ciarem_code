"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle2, ClipboardCopy, Upload } from "lucide-react";
import MiniPagePreview from "@/components/mini-page/mini-page-preview";

export function OnboardingSuccess() {
  const { userProfile, setUserProfile, setScreen, setIsOnboarded } = useApp();
  const [copied, setCopied] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | undefined>(
    userProfile.logoUrl
  );

  const publicLink = "ciarem.io/p/mendez-realty";

  function handleCopy() {
    navigator.clipboard.writeText(`https://${publicLink}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleLogoClick() {
    // Simulate a file upload by setting a placeholder logo
    const placeholder =
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iOCIgZmlsbD0iIzYzNjZmMSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI2MDAiPk1SPC90ZXh0Pjwvc3ZnPg==";
    setLogoPreview(placeholder);
    setUserProfile((prev) => ({ ...prev, logoUrl: placeholder }));
  }

  function handleThemeToggle(checked: boolean) {
    setUserProfile((prev) => ({
      ...prev,
      miniPageTheme: checked ? "dark" : "light",
    }));
  }

  function handleDisplayNameChange(val: string) {
    setUserProfile((prev) => ({ ...prev, displayName: val }));
  }

  function handleEnterDashboard() {
    setIsOnboarded(true);
    setScreen("dashboard");
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* -------- Left: Info panel -------- */}
        <div className="flex flex-col gap-6">
          {/* Success header */}
          <div className="flex flex-col gap-3">
            <CheckCircle2 className="h-12 w-12 text-green-500" />
            <h1 className="text-2xl font-semibold">
              Your AI mini-page is ready!
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your page is live and shareable. Leads who visit it will interact
              with your AI assistant, browse your listings, and can schedule
              visits&mdash;all on autopilot.
            </p>
          </div>

          {/* Customisation options */}
          <div className="flex flex-col gap-4">
            {/* Logo upload */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleLogoClick}
                className="group relative shrink-0"
              >
                <Avatar className="h-14 w-14">
                  {logoPreview && <AvatarImage src={logoPreview} />}
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                    CM
                  </AvatarFallback>
                </Avatar>
                <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Upload className="h-4 w-4 text-white" />
                </span>
              </button>
              <div>
                <p className="text-sm font-medium">Upload logo</p>
                <p className="text-xs text-muted-foreground">
                  Click the avatar to upload
                </p>
              </div>
            </div>

            {/* Theme toggle */}
            <div className="flex items-center justify-between">
              <Label htmlFor="theme-toggle" className="text-sm">
                Dark mode for mini-page
              </Label>
              <Switch
                id="theme-toggle"
                checked={userProfile.miniPageTheme === "dark"}
                onCheckedChange={handleThemeToggle}
              />
            </div>

            {/* Display name */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="display-name" className="text-sm">
                Display name
              </Label>
              <Input
                id="display-name"
                value={userProfile.displayName}
                onChange={(e) => handleDisplayNameChange(e.target.value)}
              />
            </div>
          </div>

          {/* QR Code placeholder */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">QR Code</p>
            <div
              className={cn(
                "w-32 h-32 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-1"
              )}
            >
              {/* Simple grid pattern to simulate a QR code */}
              <div className="grid grid-cols-5 gap-0.5">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-3 w-3 rounded-[2px]",
                      [0, 1, 2, 4, 5, 6, 10, 12, 14, 18, 19, 20, 22, 23, 24].includes(i)
                        ? "bg-foreground"
                        : "bg-transparent"
                    )}
                  />
                ))}
              </div>
              <span className="text-[9px] text-muted-foreground mt-1">
                Scan to visit mini-page
              </span>
            </div>
          </div>

          {/* Shareable link */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm">Shareable link</Label>
            <div className="flex items-center gap-2">
              <Input
                value={`https://${publicLink}`}
                readOnly
                className="flex-1 text-sm"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
                className="shrink-0"
              >
                <ClipboardCopy className="h-4 w-4" />
              </Button>
            </div>
            {copied && (
              <span className="text-xs text-green-600">Copied to clipboard!</span>
            )}
          </div>

          {/* Enter Dashboard */}
          <Button size="lg" className="w-full mt-2" onClick={handleEnterDashboard}>
            Enter Dashboard
          </Button>
        </div>

        {/* -------- Right: Phone mockup -------- */}
        <div className="flex justify-center">
          <div className="rounded-[2.5rem] border-[8px] border-foreground/10 bg-background w-[320px] h-[640px] overflow-hidden shadow-xl">
            <MiniPagePreview theme={userProfile.miniPageTheme} />
          </div>
        </div>
      </div>
    </div>
  );
}
