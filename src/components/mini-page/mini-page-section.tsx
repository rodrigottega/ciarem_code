"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClipboardCopy, Upload, Save } from "lucide-react";
import MiniPagePreview from "@/components/mini-page/mini-page-preview";

export function MiniPageSection() {
  const { userProfile, setUserProfile } = useApp();
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const publicLink = "ciarem.io/p/mendez-realty";

  function handleCopy() {
    navigator.clipboard.writeText(`https://${publicLink}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleLogoClick() {
    const placeholder =
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iOCIgZmlsbD0iIzYzNjZmMSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI2MDAiPk1SPC90ZXh0Pjwvc3ZnPg==";
    setUserProfile((prev) => ({ ...prev, logoUrl: placeholder }));
  }

  function handleThemeToggle(checked: boolean) {
    setUserProfile((prev) => ({
      ...prev,
      miniPageTheme: checked ? "dark" : "light",
    }));
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {/* -------- Left: Settings panel -------- */}
      <Card>
        <CardHeader>
          <CardTitle>Mini-Page Settings</CardTitle>
          <CardDescription>
            Customise how your public mini-page appears to leads.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          {/* Display name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="mp-display-name">Display name</Label>
            <Input
              id="mp-display-name"
              value={userProfile.displayName}
              onChange={(e) =>
                setUserProfile((prev) => ({
                  ...prev,
                  displayName: e.target.value,
                }))
              }
            />
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="mp-headline">Headline</Label>
            <Input
              id="mp-headline"
              value={userProfile.headline}
              onChange={(e) =>
                setUserProfile((prev) => ({
                  ...prev,
                  headline: e.target.value,
                }))
              }
            />
          </div>

          {/* Theme toggle */}
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="mp-theme">Theme</Label>
              <p className="text-xs text-muted-foreground">
                {userProfile.miniPageTheme === "dark" ? "Dark" : "Light"} mode
              </p>
            </div>
            <Switch
              id="mp-theme"
              checked={userProfile.miniPageTheme === "dark"}
              onCheckedChange={handleThemeToggle}
            />
          </div>

          {/* Logo upload */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleLogoClick}
              className="group relative shrink-0"
            >
              <Avatar className="h-14 w-14">
                {userProfile.logoUrl && (
                  <AvatarImage src={userProfile.logoUrl} />
                )}
                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                  CM
                </AvatarFallback>
              </Avatar>
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <Upload className="h-4 w-4 text-white" />
              </span>
            </button>
            <div>
              <p className="text-sm font-medium">Logo</p>
              <p className="text-xs text-muted-foreground">
                Click to upload a logo image
              </p>
            </div>
          </div>

          <Separator />

          {/* Public link */}
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium">Public Link</p>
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
              <span className="text-xs text-green-600">
                Copied to clipboard!
              </span>
            )}

            {/* QR placeholder */}
            <div
              className={cn(
                "w-32 h-32 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 mt-1"
              )}
            >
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

          {/* Save button */}
          <Button className="w-full mt-2" onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            {saved ? "Saved!" : "Save Changes"}
          </Button>
        </CardContent>
      </Card>

      {/* -------- Right: Phone preview -------- */}
      <div className="flex justify-center lg:sticky lg:top-8 lg:self-start">
        <div>
          <p className="text-sm font-medium text-muted-foreground text-center mb-4">
            Live Preview
          </p>
          <div className="rounded-[2.5rem] border-[8px] border-foreground/10 bg-background w-[320px] h-[640px] overflow-hidden shadow-xl mx-auto">
            <MiniPagePreview theme={userProfile.miniPageTheme} />
          </div>
        </div>
      </div>
    </div>
  );
}
