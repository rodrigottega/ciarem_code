"use client";

import { useState, useRef } from "react";
import { CheckCircle, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useApp } from "@/lib/store";
import { sleep } from "@/lib/utils";

type Phase = "phone" | "otp" | "success";

const countryCodes = [
  { value: "+1", label: "+1 US" },
  { value: "+52", label: "+52 MX" },
  { value: "+55", label: "+55 BR" },
  { value: "+44", label: "+44 UK" },
  { value: "+34", label: "+34 ES" },
  { value: "+57", label: "+57 CO" },
];

export function WhatsAppSetup({ onNext }: { onNext: () => void }) {
  const { setUserProfile } = useApp();
  const [phase, setPhase] = useState<Phase>("phone");
  const [countryCode, setCountryCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  async function handleSendCode() {
    setIsLoading(true);
    await sleep(1500);
    setIsLoading(false);
    setPhase("otp");
  }

  async function handleVerify() {
    setIsLoading(true);
    await sleep(1000);
    setIsLoading(false);

    setUserProfile((prev) => ({
      ...prev,
      countryCode,
      whatsappNumber: `${countryCode} ${phone}`,
    }));

    setPhase("success");
    await sleep(1000);
    onNext();
  }

  async function handleResend() {
    setIsLoading(true);
    await sleep(1500);
    setIsLoading(false);
    setOtp(["", "", "", "", "", ""]);
    otpRefs.current[0]?.focus();
  }

  function handleOtpChange(index: number, value: string) {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  // Success state
  if (phase === "success") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-16">
          <CheckCircle className="h-12 w-12 text-green-500" />
          <div className="text-center">
            <p className="text-lg font-semibold">WhatsApp connected</p>
            <p className="text-sm text-muted-foreground">
              {countryCode} {phone}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // OTP verification
  if (phase === "otp") {
    return (
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Enter verification code</CardTitle>
          <CardDescription>
            We sent a 6-digit code to {countryCode} {phone}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <Input
                key={i}
                ref={(el) => {
                  otpRefs.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="h-12 w-12 text-center text-lg"
                disabled={isLoading}
              />
            ))}
          </div>

          <Button
            className="w-full"
            onClick={handleVerify}
            disabled={isLoading || otp.some((d) => !d)}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify"
            )}
          </Button>

          <div className="text-center">
            <button
              type="button"
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
              onClick={handleResend}
              disabled={isLoading}
            >
              Resend code
            </button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Phone input
  return (
    <Card>
      <CardHeader>
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <MessageCircle className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-center">Connect WhatsApp</CardTitle>
        <CardDescription className="text-center">
          Connect your WhatsApp number to receive AI agent notifications and
          allow your leads to reach you directly.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Country code</Label>
          <Select value={countryCode} onValueChange={setCountryCode}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {countryCodes.map((code) => (
                <SelectItem key={code.value} value={code.value}>
                  {code.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <Button
          className="w-full"
          onClick={handleSendCode}
          disabled={isLoading || !phone}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending code...
            </>
          ) : (
            "Send verification code"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
