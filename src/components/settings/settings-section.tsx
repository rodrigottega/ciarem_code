"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import { useToast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Calendar,
  MessageCircle,
  Check,
  X,
  CreditCard,
  Loader2,
  AlertTriangle,
  Trash2,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Account Tab
// ---------------------------------------------------------------------------

function AccountTab() {
  const { userProfile, setUserProfile } = useApp();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [password, setPassword] = useState("••••••••");
  const [phone, setPhone] = useState(userProfile.phone);

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setUserProfile((prev) => ({
      ...prev,
      name,
      email,
      phone,
    }));
    setSaving(false);
    toast({ title: "Settings saved", description: "Your account has been updated." });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Information</CardTitle>
        <CardDescription>
          Update your personal details and password.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="acc-name">Name</Label>
          <Input
            id="acc-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="acc-email">Email</Label>
          <Input
            id="acc-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="acc-password">Password</Label>
          <Input
            id="acc-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="acc-phone">Phone</Label>
          <Input
            id="acc-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSave} disabled={saving}>
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          Save Changes
        </Button>
      </CardFooter>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Integrations Tab
// ---------------------------------------------------------------------------

function IntegrationsTab() {
  const { userProfile, setUserProfile } = useApp();
  const { toast } = useToast();

  // Google Calendar
  const [calConnected, setCalConnected] = useState(
    userProfile.googleCalendarConnected
  );
  const [calEmail, setCalEmail] = useState(userProfile.googleCalendarEmail);
  const [calLoading, setCalLoading] = useState(false);
  const [disconnectAlert, setDisconnectAlert] = useState(false);

  // WhatsApp
  const [waDialogOpen, setWaDialogOpen] = useState(false);
  const [waNumber, setWaNumber] = useState(userProfile.whatsappNumber);
  const [waOtpStep, setWaOtpStep] = useState(false);
  const [waOtp, setWaOtp] = useState("");
  const [waLoading, setWaLoading] = useState(false);

  async function handleCalConnect() {
    setCalLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setCalConnected(true);
    setCalEmail(userProfile.email);
    setUserProfile((prev) => ({
      ...prev,
      googleCalendarConnected: true,
      googleCalendarEmail: prev.email,
    }));
    setCalLoading(false);
    toast({ title: "Google Calendar connected", description: `Connected to ${userProfile.email}` });
  }

  async function handleCalDisconnect() {
    setDisconnectAlert(false);
    setCalLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setCalConnected(false);
    setCalEmail("");
    setUserProfile((prev) => ({
      ...prev,
      googleCalendarConnected: false,
      googleCalendarEmail: "",
    }));
    setCalLoading(false);
    toast({ title: "Google Calendar disconnected" });
  }

  function openWaDialog() {
    setWaNumber(userProfile.whatsappNumber);
    setWaOtpStep(false);
    setWaOtp("");
    setWaLoading(false);
    setWaDialogOpen(true);
  }

  async function handleWaSendOtp() {
    setWaLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setWaLoading(false);
    setWaOtpStep(true);
  }

  async function handleWaVerify() {
    setWaLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setUserProfile((prev) => ({ ...prev, whatsappNumber: waNumber }));
    setWaLoading(false);
    setWaDialogOpen(false);
    toast({ title: "WhatsApp number updated", description: `Now using ${waNumber}` });
  }

  return (
    <>
      <div className="space-y-4">
        {/* Google Calendar */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base">Google Calendar</CardTitle>
                <CardDescription>
                  Sync appointments and property viewings
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {calConnected ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-sm font-medium text-foreground">
                    Connected
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {calEmail}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={calLoading}
                  onClick={() => setDisconnectAlert(true)}
                >
                  {calLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  Disconnect
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Not connected
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={calLoading}
                  onClick={handleCalConnect}
                >
                  {calLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  Connect
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* WhatsApp */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                <MessageCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base">WhatsApp</CardTitle>
                <CardDescription>
                  Receive lead messages via WhatsApp
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium text-foreground">
                  {userProfile.whatsappNumber}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={openWaDialog}>
                Change Number
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Disconnect alert */}
      <AlertDialog open={disconnectAlert} onOpenChange={setDisconnectAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Disconnect Google Calendar?</AlertDialogTitle>
            <AlertDialogDescription>
              Your appointments will no longer sync automatically. You can
              reconnect at any time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleCalDisconnect}>
              Disconnect
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* WhatsApp dialog */}
      <Dialog open={waDialogOpen} onOpenChange={setWaDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Change WhatsApp Number</DialogTitle>
            <DialogDescription>
              {waOtpStep
                ? "Enter the verification code sent to your number."
                : "Enter your new WhatsApp number."}
            </DialogDescription>
          </DialogHeader>

          {!waOtpStep ? (
            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label htmlFor="wa-number">Phone Number</Label>
                <Input
                  id="wa-number"
                  placeholder="+1 (305) 555-0000"
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                />
              </div>
            </div>
          ) : (
            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label htmlFor="wa-otp">Verification Code</Label>
                <Input
                  id="wa-otp"
                  placeholder="123456"
                  maxLength={6}
                  value={waOtp}
                  onChange={(e) => setWaOtp(e.target.value)}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setWaDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              disabled={waLoading}
              onClick={waOtpStep ? handleWaVerify : handleWaSendOtp}
            >
              {waLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {waOtpStep ? "Verify" : "Send Code"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ---------------------------------------------------------------------------
// Billing Tab
// ---------------------------------------------------------------------------

const FREE_FEATURES = [
  { label: "Up to 5 properties", included: true },
  { label: "50 leads/month", included: true },
  { label: "Basic AI qualification", included: true },
  { label: "Email support", included: true },
  { label: "Custom branding", included: false },
  { label: "API access", included: false },
];

const PRO_FEATURES = [
  { label: "Unlimited properties", included: true },
  { label: "Unlimited leads", included: true },
  { label: "Advanced AI qualification", included: true },
  { label: "Priority support", included: true },
  { label: "Custom branding", included: true },
  { label: "API access", included: true },
];

function BillingTab() {
  const { userProfile, setUserProfile } = useApp();
  const { toast } = useToast();

  const [upgrading, setUpgrading] = useState(false);
  const [cancelAlert, setCancelAlert] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  async function handleUpgrade() {
    setUpgrading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setUserProfile((prev) => ({
      ...prev,
      plan: "pro",
      cardLast4: "4242",
    }));
    setUpgrading(false);
    toast({ title: "Welcome to Pro!", description: "Your plan has been upgraded successfully." });
  }

  async function handleCancel() {
    setCancelling(true);
    await new Promise((r) => setTimeout(r, 1500));
    setUserProfile((prev) => ({
      ...prev,
      plan: "free",
      cardLast4: undefined,
    }));
    setCancelling(false);
    setCancelAlert(false);
    toast({ title: "Subscription cancelled", description: "You have been downgraded to the Free plan." });
  }

  async function handleChangePayment() {
    setPaymentLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setPaymentLoading(false);
    toast({ title: "Payment method updated" });
  }

  function FeatureRow({
    label,
    included,
  }: {
    label: string;
    included: boolean;
  }) {
    return (
      <div className="flex items-center gap-2 text-sm">
        {included ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <X className="h-4 w-4 text-muted-foreground" />
        )}
        <span className={included ? "text-foreground" : "text-muted-foreground"}>
          {label}
        </span>
      </div>
    );
  }

  // Upgrade overlay
  if (upgrading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-lg font-medium text-foreground">
          Redirecting to payment...
        </p>
        <p className="text-sm text-muted-foreground">
          Please wait while we connect to Stripe.
        </p>
      </div>
    );
  }

  // Pro plan active
  if (userProfile.plan === "pro") {
    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <CardTitle>Current Plan</CardTitle>
              <Badge>Pro</Badge>
            </div>
            <CardDescription>
              You are on the Pro plan with unlimited access.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 rounded-lg border border-border p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Plan</span>
                <span className="text-sm font-medium text-foreground">Pro</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Next billing date
                </span>
                <span className="text-sm font-medium text-foreground">
                  April 24, 2026
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Card on file
                </span>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Visa ending in {userProfile.cardLast4 || "4242"}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button
              variant="outline"
              disabled={paymentLoading}
              onClick={handleChangePayment}
            >
              {paymentLoading && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              Change Payment Method
            </Button>
            <Button
              variant="outline"
              className="text-destructive hover:text-destructive"
              onClick={() => setCancelAlert(true)}
            >
              Cancel Subscription
            </Button>
          </CardFooter>
        </Card>

        <AlertDialog open={cancelAlert} onOpenChange={setCancelAlert}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Cancel Subscription?</AlertDialogTitle>
              <AlertDialogDescription>
                You will lose access to Pro features at the end of your current
                billing period. Your data will be preserved.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={cancelling}>
                Keep Subscription
              </AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={cancelling}
                onClick={handleCancel}
              >
                {cancelling && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                Cancel Subscription
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    );
  }

  // Free plan — show plan comparison
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h3 className="text-lg font-semibold text-foreground">Current Plan</h3>
        <Badge variant="secondary">Free</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Free Plan Card */}
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <div className="text-3xl font-bold text-foreground">
              $0
              <span className="text-sm font-normal text-muted-foreground">
                /mo
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {FREE_FEATURES.map((f) => (
              <FeatureRow key={f.label} {...f} />
            ))}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </CardFooter>
        </Card>

        {/* Pro Plan Card */}
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pro</CardTitle>
              <Badge>Recommended</Badge>
            </div>
            <div className="text-3xl font-bold text-foreground">
              $49
              <span className="text-sm font-normal text-muted-foreground">
                /mo
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {PRO_FEATURES.map((f) => (
              <FeatureRow key={f.label} {...f} />
            ))}
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleUpgrade}>
              Upgrade to Pro
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Danger Zone Tab
// ---------------------------------------------------------------------------

function DangerZoneTab() {
  const { setScreen } = useApp();
  const { toast } = useToast();

  const [alertOpen, setAlertOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (confirmText !== "DELETE") return;
    setDeleting(true);
    await new Promise((r) => setTimeout(r, 2000));
    setDeleting(false);
    setAlertOpen(false);
    toast({ title: "Account deleted", description: "Your account and all data have been permanently removed." });
    setTimeout(() => setScreen("login"), 500);
  }

  return (
    <>
      <Card className="border-destructive/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <CardTitle className="text-destructive">Delete Account</CardTitle>
          </div>
          <CardDescription>
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="destructive" onClick={() => setAlertOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Delete Account
          </Button>
        </CardFooter>
      </Card>

      <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Delete your account permanently?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete your account, all properties, leads,
              conversations, and settings. This action is irreversible.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="space-y-2 py-2">
            <Label htmlFor="confirm-delete" className="text-sm">
              Type <span className="font-mono font-bold">DELETE</span> to
              confirm
            </Label>
            <Input
              id="confirm-delete"
              placeholder="DELETE"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
            />
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={deleting}
              onClick={() => setConfirmText("")}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={confirmText !== "DELETE" || deleting}
              onClick={handleDelete}
            >
              {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
              Delete Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ---------------------------------------------------------------------------
// Main Settings Section
// ---------------------------------------------------------------------------

export function SettingsSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        Settings
      </h2>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="danger">Danger Zone</TabsTrigger>
        </TabsList>

        <TabsContent value="account">
          <AccountTab />
        </TabsContent>

        <TabsContent value="integrations">
          <IntegrationsTab />
        </TabsContent>

        <TabsContent value="billing">
          <BillingTab />
        </TabsContent>

        <TabsContent value="danger">
          <DangerZoneTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
