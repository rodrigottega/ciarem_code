"use client";

import { useState } from "react";
import {
  Eye,
  MessageSquare,
  CalendarCheck,
  UserCheck,
  Phone,
  Copy,
  QrCode,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AgentConfig } from "@/types";

const statusBadgeVariant = (
  status: string
): "default" | "secondary" | "destructive" | "outline" => {
  switch (status) {
    case "qualified":
      return "default";
    case "rejected":
      return "destructive";
    case "scheduled":
      return "outline";
    default:
      return "secondary";
  }
};

export function DashboardScreen() {
  const {
    funnelMetrics,
    agentConfig,
    setAgentConfig,
    leads,
    userProfile,
    setScreen,
  } = useApp();

  const [configOpen, setConfigOpen] = useState(false);
  const [editConfig, setEditConfig] = useState<AgentConfig>(agentConfig);
  const [copied, setCopied] = useState(false);

  const metrics = [
    {
      icon: Eye,
      title: "Visits",
      value: funnelMetrics.visits.toLocaleString(),
      change: "+12% from last month",
    },
    {
      icon: MessageSquare,
      title: "Conversations",
      value: funnelMetrics.conversationsStarted.toLocaleString(),
      change: "+8% from last month",
    },
    {
      icon: CalendarCheck,
      title: "Scheduled",
      value: funnelMetrics.scheduled.toLocaleString(),
      change: "+15% from last month",
    },
    {
      icon: UserCheck,
      title: "Qualified",
      value: funnelMetrics.qualified.toLocaleString(),
      change: "+5% from last month",
    },
  ];

  const recentLeads = leads.slice(0, 5);
  const publicLink = `ciarem.io/${userProfile.displayName
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  function handleCopy() {
    navigator.clipboard.writeText(`https://${publicLink}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleSaveConfig() {
    setAgentConfig(editConfig);
    setConfigOpen(false);
  }

  function openConfigDialog() {
    setEditConfig({ ...agentConfig });
    setConfigOpen(true);
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your lead qualification pipeline
        </p>
      </div>

      {/* Section A - Funnel Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {m.title}
              </CardTitle>
              <m.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{m.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{m.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section B + C - Agent Config + Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI Agent Card */}
        <Card>
          <CardHeader>
            <CardTitle>AI Agent Configuration</CardTitle>
            <CardDescription>
              Current settings for your AI assistant
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Personality mode
              </span>
              <Badge variant="secondary" className="capitalize">
                {agentConfig.personality}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Required documents
              </span>
              <span className="text-sm font-medium">
                {agentConfig.requiredDocuments.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Knowledge base items
              </span>
              <span className="text-sm font-medium">
                {agentConfig.knowledgeBaseFiles.length}
              </span>
            </div>
            <Button variant="outline" size="sm" onClick={openConfigDialog}>
              Edit Configuration
            </Button>
          </CardContent>
        </Card>

        {/* Distribution Card */}
        <Card>
          <CardHeader>
            <CardTitle>Mini-Page &amp; Distribution</CardTitle>
            <CardDescription>
              Your public lead capture channels
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center bg-muted/50">
                <QrCode className="h-8 w-8 text-muted-foreground/50" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <code className="text-sm bg-muted px-2 py-1 rounded flex-1 truncate">
                    {publicLink}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={handleCopy}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>
                {copied && (
                  <p className="text-xs text-muted-foreground">
                    Copied to clipboard!
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>{userProfile.whatsappNumber}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setScreen("mini-page")}
            >
              Customize Mini-Page
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Section D - Recent Leads */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Leads</CardTitle>
            <CardDescription>
              Your latest lead interactions
            </CardDescription>
          </div>
          <Button
            variant="link"
            size="sm"
            onClick={() => setScreen("contacts")}
          >
            View All Contacts
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Interaction</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentLeads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant(lead.generalStatus)}>
                      {lead.generalStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {formatDate(lead.lastInteraction)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setScreen("contacts")}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* AI Config Edit Dialog */}
      <Dialog open={configOpen} onOpenChange={setConfigOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit AI Agent Configuration</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Personality */}
            <div className="space-y-3">
              <Label>Personality</Label>
              <RadioGroup
                value={editConfig.personality}
                onValueChange={(v) =>
                  setEditConfig({
                    ...editConfig,
                    personality: v as AgentConfig["personality"],
                  })
                }
                className="flex gap-4"
              >
                {(["informal", "balanced", "formal"] as const).map((p) => (
                  <div key={p} className="flex items-center space-x-2">
                    <RadioGroupItem value={p} id={`personality-${p}`} />
                    <Label htmlFor={`personality-${p}`} className="capitalize">
                      {p}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Required Documents */}
            <div className="space-y-2">
              <Label>Required Documents</Label>
              <div className="flex flex-wrap gap-2">
                {editConfig.requiredDocuments.map((doc) => (
                  <Badge key={doc} variant="secondary">
                    {doc}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Restrictions */}
            <div className="space-y-2">
              <Label>Restrictions</Label>
              <Textarea
                value={editConfig.restrictions}
                onChange={(e) =>
                  setEditConfig({
                    ...editConfig,
                    restrictions: e.target.value,
                  })
                }
                rows={4}
              />
            </div>

            {/* Knowledge Base */}
            <div className="space-y-2">
              <Label>Knowledge Base</Label>
              <div className="flex flex-wrap gap-2">
                {editConfig.knowledgeBaseFiles.map((f) => (
                  <Badge key={f} variant="outline">
                    {f}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfigOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveConfig}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
