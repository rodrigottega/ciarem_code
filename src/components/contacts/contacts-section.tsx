"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Download,
  MoreHorizontal,
  Clock,
  UserPlus,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { Lead } from "@/types";

function statusBadgeVariant(
  status: string
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "qualified":
      return "default";
    case "rejected":
      return "destructive";
    case "scheduled":
      return "outline";
    case "closed":
      return "secondary";
    default:
      return "secondary";
  }
}

function qualificationBadgeVariant(
  status: string
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "qualified":
      return "default";
    case "not_qualified":
      return "destructive";
    case "rejected":
      return "destructive";
    default:
      return "secondary";
  }
}

function attendanceBadgeClass(attendance: string | null | undefined): string {
  if (attendance === "showed_up")
    return "border-green-500/50 text-green-700 bg-green-50";
  if (attendance === "no_show")
    return "border-destructive/50 text-destructive bg-destructive/10";
  return "";
}

function formatAttendance(attendance: string | null | undefined): string {
  if (attendance === "showed_up") return "Showed Up";
  if (attendance === "no_show") return "No Show";
  return "-";
}

function formatQualification(status: string): string {
  return status
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function ContactsSection() {
  const { leads, setLeads, properties } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [qualFilter, setQualFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !lead.name.toLowerCase().includes(q) &&
          !lead.email.toLowerCase().includes(q) &&
          !lead.phone.includes(q)
        )
          return false;
      }

      // Tab filter
      if (activeTab === "qualified" && lead.qualificationStatus !== "qualified")
        return false;
      if (activeTab === "scheduled" && lead.generalStatus !== "scheduled")
        return false;
      if (activeTab === "rejected" && lead.generalStatus !== "rejected")
        return false;

      // Status select filter
      if (statusFilter !== "all" && lead.generalStatus !== statusFilter)
        return false;

      // Qualification select filter
      if (qualFilter !== "all" && lead.qualificationStatus !== qualFilter)
        return false;

      return true;
    });
  }, [leads, searchQuery, statusFilter, qualFilter, activeTab]);

  function getPropertyAddress(propId?: string): string {
    if (!propId) return "-";
    const prop = properties.find((p) => p.id === propId);
    return prop ? prop.address : "-";
  }

  function handleViewDetails(lead: Lead) {
    setSelectedLead(lead);
    setSheetOpen(true);
  }

  function handleStatusChange(leadId: string, newStatus: Lead["generalStatus"]) {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, generalStatus: newStatus } : l))
    );
    if (selectedLead?.id === leadId) {
      setSelectedLead((prev) =>
        prev ? { ...prev, generalStatus: newStatus } : prev
      );
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Contacts</h1>
          <p className="text-muted-foreground">
            Manage and track your leads
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="qualified">Qualified</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={qualFilter} onValueChange={setQualFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Qualification" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Qualifications</SelectItem>
            <SelectItem value="qualified">Qualified</SelectItem>
            <SelectItem value="not_qualified">Not Qualified</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="qualified">Qualified</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Qualification</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Appointment</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Last Interaction</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center text-muted-foreground py-8"
                  >
                    No contacts found
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium">{lead.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {lead.phone}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusBadgeVariant(lead.generalStatus)}>
                        {lead.generalStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={qualificationBadgeVariant(
                          lead.qualificationStatus
                        )}
                      >
                        {formatQualification(lead.qualificationStatus)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm max-w-[160px] truncate">
                      {getPropertyAddress(lead.scheduledProperty)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {lead.appointmentDate
                        ? formatDate(lead.appointmentDate)
                        : "-"}
                    </TableCell>
                    <TableCell>
                      {lead.attendance ? (
                        <Badge
                          variant="outline"
                          className={attendanceBadgeClass(lead.attendance)}
                        >
                          {formatAttendance(lead.attendance)}
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(lead.lastInteraction)}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleViewDetails(lead)}
                          >
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleViewDetails(lead)}
                          >
                            View Chat
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(
                                lead.id,
                                lead.generalStatus === "new"
                                  ? "contacted"
                                  : lead.generalStatus
                              )
                            }
                          >
                            Edit Status
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Lead Detail Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-xl overflow-y-auto">
          {selectedLead && (
            <LeadDetailPanel
              lead={selectedLead}
              propertyAddress={getPropertyAddress(selectedLead.scheduledProperty)}
              property={
                selectedLead.scheduledProperty
                  ? properties.find(
                      (p) => p.id === selectedLead.scheduledProperty
                    )
                  : undefined
              }
              onStatusChange={(status) =>
                handleStatusChange(selectedLead.id, status)
              }
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Lead Detail Panel                                                       */
/* ---------------------------------------------------------------------- */

import type { Property } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface LeadDetailPanelProps {
  lead: Lead;
  propertyAddress: string;
  property?: Property;
  onStatusChange: (status: Lead["generalStatus"]) => void;
}

function LeadDetailPanel({
  lead,
  propertyAddress,
  property,
  onStatusChange,
}: LeadDetailPanelProps) {
  return (
    <div className="space-y-6 pt-6">
      <SheetHeader>
        <SheetTitle className="text-xl">{lead.name}</SheetTitle>
        <SheetDescription>{lead.email}</SheetDescription>
      </SheetHeader>

      {/* Contact Info */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Phone</span>
          <span className="text-sm font-medium">{lead.phone}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <Badge variant={statusBadgeVariant(lead.generalStatus)}>
            {lead.generalStatus}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Qualification</span>
          <Badge
            variant={qualificationBadgeVariant(lead.qualificationStatus)}
          >
            {formatQualification(lead.qualificationStatus)}
          </Badge>
        </div>
      </div>

      <Separator />

      {/* Scheduled Property */}
      {property && (
        <>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Scheduled Property</h3>
            <Card>
              <CardContent className="p-4">
                <p className="font-medium text-sm">{property.address}</p>
                <p className="text-sm text-muted-foreground">
                  {property.city}
                </p>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span>{formatCurrency(property.price)}</span>
                  <span>{property.bedrooms} bed / {property.bathrooms} bath</span>
                  <span>{property.sqMeters} m&sup2;</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <Separator />
        </>
      )}

      {/* Appointment */}
      {lead.appointmentDate && (
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Appointment Date
            </span>
            <span className="text-sm font-medium">
              {formatDate(lead.appointmentDate)}
            </span>
          </div>
          {lead.attendance && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Attendance</span>
              <Badge
                variant="outline"
                className={attendanceBadgeClass(lead.attendance)}
              >
                {formatAttendance(lead.attendance)}
              </Badge>
            </div>
          )}
          <Separator />
        </>
      )}

      {/* Activity Timeline */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Activity Timeline</h3>
        <div className="space-y-3">
          <TimelineItem
            icon={<UserPlus className="h-3.5 w-3.5" />}
            label="Lead created"
            date={formatDate(lead.createdAt)}
          />
          {lead.conversations.length > 0 && (
            <TimelineItem
              icon={<MessageCircle className="h-3.5 w-3.5" />}
              label="First interaction"
              date={formatDate(lead.conversations[0].timestamp)}
            />
          )}
          {lead.generalStatus !== "new" && (
            <TimelineItem
              icon={<ArrowRight className="h-3.5 w-3.5" />}
              label={`Status changed to "${lead.generalStatus}"`}
              date={formatDate(lead.lastInteraction)}
            />
          )}
        </div>
      </div>

      <Separator />

      {/* Chat History */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Chat History</h3>
        <ScrollArea className="h-[300px] rounded-lg border p-4">
          <div className="space-y-3">
            {lead.conversations.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "lead" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                    msg.role === "lead"
                      ? "bg-muted text-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <p
                    className={`text-[10px] mt-1 ${
                      msg.role === "lead"
                        ? "text-muted-foreground"
                        : "text-primary-foreground/70"
                    }`}
                  >
                    {formatDate(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <Separator />

      {/* Change Status */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold">Change Status</h3>
        <Select
          value={lead.generalStatus}
          onValueChange={(v) => onStatusChange(v as Lead["generalStatus"])}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="qualified">Qualified</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Timeline Item                                                           */
/* ---------------------------------------------------------------------- */

function TimelineItem({
  icon,
  label,
  date,
}: {
  icon: React.ReactNode;
  label: string;
  date: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm">{label}</p>
        <p className="text-xs text-muted-foreground">{date}</p>
      </div>
    </div>
  );
}
