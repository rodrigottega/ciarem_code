"use client";

import { useState, useMemo } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  User,
  Phone,
  Building2,
  Bot,
  Check,
  List,
  CalendarIcon,
  MapPin,
  CheckCircle2,
  X,
  Eye,
  FileText,
  Circle,
  AlertCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import type { Meeting, DocumentRequirement } from "@/types";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function statusBadgeVariant(
  status: Meeting["status"]
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "pending":
      return "outline";
    case "accepted":
      return "default";
    case "completed":
      return "secondary";
    case "cancelled":
      return "outline";
    case "no_show":
      return "destructive";
  }
}

function statusLabel(status: Meeting["status"]): string {
  switch (status) {
    case "pending":
      return "Pending";
    case "accepted":
      return "Accepted";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    case "no_show":
      return "No-show";
  }
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function formatDateKey(
  year: number,
  month: number,
  day: number
): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

// ---------------------------------------------------------------------------
// Calendar View
// ---------------------------------------------------------------------------

function CalendarView({
  meetings,
  year,
  month,
  onSelectMeeting,
}: {
  meetings: Meeting[];
  year: number;
  month: number;
  onSelectMeeting: (m: Meeting) => void;
}) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = new Date();
  const todayKey = formatDateKey(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const meetingsByDate = useMemo(() => {
    const map: Record<string, Meeting[]> = {};
    meetings.forEach((m) => {
      if (!map[m.date]) map[m.date] = [];
      map[m.date].push(m);
    });
    return map;
  }, [meetings]);

  const cells: Array<{ day: number | null; key: string }> = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: null, key: `empty-${i}` });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, key: formatDateKey(year, month, d) });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, key: `empty-end-${cells.length}` });
  }

  function eventClasses(status: Meeting["status"]) {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/20";
      case "accepted":
        return "bg-primary/10 text-primary hover:bg-primary/20";
      case "completed":
        return "bg-muted text-muted-foreground hover:bg-muted/80";
      case "cancelled":
        return "bg-muted text-muted-foreground line-through hover:bg-muted/80";
      case "no_show":
        return "bg-destructive/10 text-destructive hover:bg-destructive/20";
    }
  }

  return (
    <div className="border rounded-lg bg-card overflow-hidden">
      <div className="grid grid-cols-7 border-b bg-muted/50">
        {DAY_NAMES.map((d) => (
          <div
            key={d}
            className="py-2 text-center text-xs font-medium text-muted-foreground"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map(({ day, key }) => {
          const dayMeetings = day ? meetingsByDate[key] || [] : [];
          const isToday = key === todayKey;

          return (
            <div
              key={key}
              className={cn(
                "min-h-[100px] border-b border-r p-1.5 transition-colors",
                day ? "bg-card" : "bg-muted/20",
                isToday && "bg-accent/30"
              )}
            >
              {day && (
                <>
                  <span
                    className={cn(
                      "inline-flex items-center justify-center h-6 w-6 rounded-full text-xs",
                      isToday
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-foreground"
                    )}
                  >
                    {day}
                  </span>
                  <div className="mt-1 space-y-0.5">
                    {dayMeetings.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => onSelectMeeting(m)}
                        className={cn(
                          "w-full text-left rounded px-1.5 py-0.5 text-[11px] leading-tight truncate transition-colors",
                          eventClasses(m.status)
                        )}
                      >
                        <span className="font-medium">{m.time}</span>{" "}
                        {m.leadName.split(" ")[0]}
                        {m.status === "pending" && " *"}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// List View
// ---------------------------------------------------------------------------

function ListView({
  meetings,
  onSelectMeeting,
  onAccept,
  onCancel,
}: {
  meetings: Meeting[];
  onSelectMeeting: (m: Meeting) => void;
  onAccept: (id: string) => void;
  onCancel: (id: string) => void;
}) {
  if (meetings.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <CalendarDays className="h-10 w-10 mx-auto text-muted-foreground/50 mb-3" />
          <p className="text-sm text-muted-foreground">
            No appointments match your filter.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Sort: pending first, then accepted, then by date desc
  const statusOrder: Record<Meeting["status"], number> = {
    pending: 0,
    accepted: 1,
    completed: 2,
    no_show: 3,
    cancelled: 4,
  };

  const sorted = [...meetings].sort((a, b) => {
    const sa = statusOrder[a.status];
    const sb = statusOrder[b.status];
    if (sa !== sb) return sa - sb;
    return b.date.localeCompare(a.date);
  });

  return (
    <div className="space-y-2">
      {sorted.map((m) => {
        const isPending = m.status === "pending";

        return (
          <Card
            key={m.id}
            className={cn(
              "transition-colors",
              isPending && "border-yellow-500/40 bg-yellow-500/[0.03]"
            )}
          >
            <CardContent className="py-3 px-4">
              <div className="flex items-center justify-between gap-4">
                {/* Left: date block + info */}
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex flex-col items-center justify-center w-12 shrink-0">
                    <span className="text-xs text-muted-foreground uppercase">
                      {new Date(m.date + "T00:00:00").toLocaleDateString(
                        "en-US",
                        { month: "short" }
                      )}
                    </span>
                    <span className="text-lg font-semibold leading-tight">
                      {new Date(m.date + "T00:00:00").getDate()}
                    </span>
                  </div>
                  <Separator orientation="vertical" className="h-10" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">
                        {m.leadName}
                      </span>
                      <Badge
                        variant={statusBadgeVariant(m.status)}
                        className={cn(
                          "text-[10px] px-1.5 py-0",
                          isPending &&
                            "border-yellow-500/50 text-yellow-700 dark:text-yellow-400 bg-yellow-500/10"
                        )}
                      >
                        {statusLabel(m.status)}
                      </Badge>
                      {m.attendance === "attended" && (
                        <Badge
                          variant="outline"
                          className="text-[10px] px-1.5 py-0 border-green-500/50 text-green-700 dark:text-green-400"
                        >
                          Attended
                        </Badge>
                      )}
                      {m.attendance === "no_show" && (
                        <Badge
                          variant="outline"
                          className="text-[10px] px-1.5 py-0 border-destructive/50 text-destructive"
                        >
                          No-show
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {m.time}
                      </span>
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {m.propertyAddress}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {isPending && (
                    <>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAccept(m.id);
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                        Accept
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCancel(m.id);
                        }}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground"
                    onClick={() => onSelectMeeting(m)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Documents Checklist
// ---------------------------------------------------------------------------

function docStatusIcon(status: DocumentRequirement["status"]) {
  switch (status) {
    case "verified":
      return <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />;
    case "submitted":
      return <Circle className="h-4 w-4 text-blue-500 fill-blue-500/20" />;
    case "pending":
      return <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
    case "missing":
      return <AlertCircle className="h-4 w-4 text-destructive" />;
  }
}

function docStatusBadge(status: DocumentRequirement["status"]) {
  const variants: Record<DocumentRequirement["status"], { variant: "default" | "secondary" | "destructive" | "outline"; className: string; label: string }> = {
    verified: { variant: "outline", className: "border-green-500/50 text-green-700 dark:text-green-400 bg-green-500/10", label: "Verified" },
    submitted: { variant: "outline", className: "border-blue-500/50 text-blue-600 dark:text-blue-400 bg-blue-500/10", label: "Submitted" },
    pending: { variant: "outline", className: "border-yellow-500/50 text-yellow-700 dark:text-yellow-400 bg-yellow-500/10", label: "Pending" },
    missing: { variant: "destructive", className: "", label: "Missing" },
  };
  const config = variants[status];
  return (
    <Badge variant={config.variant} className={cn("text-[10px] px-1.5 py-0", config.className)}>
      {config.label}
    </Badge>
  );
}

function DocumentsChecklist({
  documents,
  isPending,
  meetingId,
}: {
  documents: DocumentRequirement[];
  isPending: boolean;
  meetingId: string;
}) {
  const { setMeetings } = useApp();
  const { toast } = useToast();

  function handleUpdateStatus(
    docName: string,
    newStatus: DocumentRequirement["status"]
  ) {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meetingId
          ? {
              ...m,
              documents: m.documents.map((d) =>
                d.name === docName ? { ...d, status: newStatus } : d
              ),
            }
          : m
      )
    );
    toast({
      title: `${docName} marked as ${newStatus}`,
    });
  }

  const allReady = documents.every(
    (d) => d.status === "verified" || d.status === "submitted"
  );
  const hasMissing = documents.some((d) => d.status === "missing");

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Required Documents
        </h4>
        {allReady && (
          <Badge
            variant="outline"
            className="text-[10px] px-1.5 py-0 border-green-500/50 text-green-700 dark:text-green-400 bg-green-500/10"
          >
            All received
          </Badge>
        )}
        {hasMissing && (
          <Badge
            variant="outline"
            className="text-[10px] px-1.5 py-0 border-destructive/50 text-destructive bg-destructive/10"
          >
            Action needed
          </Badge>
        )}
      </div>

      {isPending && (
        <p className="text-xs text-muted-foreground">
          Confirm that the required documents are available before
          approving the appointment.
        </p>
      )}

      <div className="rounded-lg border divide-y">
        {documents.map((doc) => (
          <div
            key={doc.name}
            className="flex items-center justify-between px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              {docStatusIcon(doc.status)}
              <div className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-sm">{doc.name}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {docStatusBadge(doc.status)}
              {(doc.status === "pending" || doc.status === "missing") && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-[11px] text-muted-foreground"
                  onClick={() => handleUpdateStatus(doc.name, "submitted")}
                >
                  Mark received
                </Button>
              )}
              {doc.status === "submitted" && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-[11px] text-muted-foreground"
                  onClick={() => handleUpdateStatus(doc.name, "verified")}
                >
                  Verify
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Meeting Detail Sheet
// ---------------------------------------------------------------------------

function MeetingDetailSheet({
  meeting,
  open,
  onClose,
  onAccept,
  onCancel,
}: {
  meeting: Meeting | null;
  open: boolean;
  onClose: () => void;
  onAccept: (id: string) => void;
  onCancel: (id: string) => void;
}) {
  const { setScreen, setMeetings } = useApp();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!meeting) return null;

  function handleCopyCalendarLink() {
    navigator.clipboard?.writeText(meeting!.calendarLink);
    setCopied(true);
    toast({ title: "Calendar link copied" });
    setTimeout(() => setCopied(false), 2000);
  }

  function handleMarkAttendance(attendance: "attended" | "no_show") {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meeting!.id
          ? {
              ...m,
              attendance,
              status:
                attendance === "no_show"
                  ? ("no_show" as const)
                  : ("completed" as const),
            }
          : m
      )
    );
    toast({
      title:
        attendance === "attended"
          ? "Marked as attended"
          : "Marked as no-show",
    });
    onClose();
  }

  const isPending = meeting.status === "pending";
  const isAccepted = meeting.status === "accepted";
  const isActive = isPending || isAccepted;

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="sm:max-w-lg overflow-y-auto">
        <SheetHeader className="pb-4">
          <div className="flex items-center gap-2">
            <SheetTitle className="text-lg">Visit Details</SheetTitle>
            <Badge
              variant={statusBadgeVariant(meeting.status)}
              className={cn(
                isPending &&
                  "border-yellow-500/50 text-yellow-700 dark:text-yellow-400 bg-yellow-500/10"
              )}
            >
              {statusLabel(meeting.status)}
            </Badge>
          </div>
          <SheetDescription className="flex items-center gap-1.5 text-xs">
            <Bot className="h-3 w-3" />
            {meeting.source}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5">
          {/* Pending confirmation banner */}
          {isPending && (
            <div className="rounded-lg border border-yellow-500/40 bg-yellow-500/[0.05] p-4">
              <p className="text-sm font-medium text-foreground mb-1">
                This visit was proposed by the AI agent and needs your
                confirmation.
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                Review the lead&apos;s qualification requirements before
                approving the appointment.
              </p>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    onAccept(meeting.id);
                    onClose();
                  }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                  Accept appointment
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onCancel(meeting.id);
                    onClose();
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Lead info */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Lead
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{meeting.leadName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                {meeting.leadPhone}
              </div>
            </div>
          </div>

          <Separator />

          {/* Required Documents */}
          <DocumentsChecklist
            documents={meeting.documents}
            isPending={isPending}
            meetingId={meeting.id}
          />

          <Separator />

          {/* Property / Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Visit Location
            </h4>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{meeting.propertyAddress}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Building2 className="h-3.5 w-3.5" />
              <span>In-person property visit</span>
            </div>
          </div>

          <Separator />

          {/* Date & time */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Schedule
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <span>
                  {new Date(
                    meeting.date + "T00:00:00"
                  ).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{meeting.time}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Google Calendar */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Google Calendar
            </h4>
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 rounded-md border px-3 py-2 text-sm text-muted-foreground truncate bg-muted/50">
                <CalendarDays className="h-4 w-4 shrink-0" />
                <span className="truncate">Calendar event</span>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
                onClick={handleCopyCalendarLink}
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
                onClick={() =>
                  window.open(meeting.calendarLink, "_blank")
                }
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Separator />

          {/* Conversation Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Conversation Summary
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {meeting.conversationSummary}
            </p>
          </div>

          <Separator />

          {/* Quick Actions */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Actions
            </h4>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onClose();
                  setScreen("contacts");
                }}
              >
                <User className="h-3.5 w-3.5 mr-1.5" />
                View Lead
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onClose();
                  setScreen("properties");
                }}
              >
                <Building2 className="h-3.5 w-3.5 mr-1.5" />
                View Property
              </Button>
              {isAccepted && (
                <>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleMarkAttendance("attended")}
                  >
                    <Check className="h-3.5 w-3.5 mr-1.5" />
                    Mark Attended
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleMarkAttendance("no_show")}
                  >
                    Mark No-show
                  </Button>
                </>
              )}
              {meeting.status === "completed" &&
                !meeting.attendance && (
                  <>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleMarkAttendance("attended")}
                    >
                      <Check className="h-3.5 w-3.5 mr-1.5" />
                      Mark Attended
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleMarkAttendance("no_show")}
                    >
                      Mark No-show
                    </Button>
                  </>
                )}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ---------------------------------------------------------------------------
// Main Meetings Section
// ---------------------------------------------------------------------------

export function MeetingsSection() {
  const { meetings, setMeetings } = useApp();
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [statusFilter, setStatusFilter] = useState<
    "all" | Meeting["status"]
  >("all");
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(
    null
  );
  const [sheetOpen, setSheetOpen] = useState(false);

  // Calendar navigation
  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());

  function prevMonth() {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  }

  function goToday() {
    setCalYear(now.getFullYear());
    setCalMonth(now.getMonth());
  }

  const filteredMeetings = useMemo(() => {
    if (statusFilter === "all") return meetings;
    return meetings.filter((m) => m.status === statusFilter);
  }, [meetings, statusFilter]);

  function handleSelectMeeting(m: Meeting) {
    setSelectedMeeting(m);
    setSheetOpen(true);
  }

  function handleAccept(id: string) {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: "accepted" as const } : m
      )
    );
    toast({ title: "Appointment accepted" });
  }

  function handleCancel(id: string) {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: "cancelled" as const } : m
      )
    );
    toast({ title: "Appointment cancelled" });
  }

  // Stats
  const pending = meetings.filter((m) => m.status === "pending").length;
  const accepted = meetings.filter((m) => m.status === "accepted").length;
  const completed = meetings.filter(
    (m) => m.status === "completed"
  ).length;
  const noShows = meetings.filter((m) => m.status === "no_show").length;
  const cancelled = meetings.filter(
    (m) => m.status === "cancelled"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Meetings
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Property visits scheduled by the AI agent
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border p-1">
          <Button
            variant={viewMode === "list" ? "secondary" : "ghost"}
            size="sm"
            className="h-7 px-3"
            onClick={() => setViewMode("list")}
          >
            <List className="h-3.5 w-3.5 mr-1.5" />
            List
          </Button>
          <Button
            variant={viewMode === "calendar" ? "secondary" : "ghost"}
            size="sm"
            className="h-7 px-3"
            onClick={() => setViewMode("calendar")}
          >
            <CalendarIcon className="h-3.5 w-3.5 mr-1.5" />
            Calendar
          </Button>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-5 gap-4">
        <Card
          className={cn(
            pending > 0 && "border-yellow-500/40 bg-yellow-500/[0.03]"
          )}
        >
          <CardContent className="py-3 px-4">
            <div
              className={cn(
                "text-2xl font-bold",
                pending > 0 && "text-yellow-700 dark:text-yellow-400"
              )}
            >
              {pending}
            </div>
            <p className="text-xs text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3 px-4">
            <div className="text-2xl font-bold">{accepted}</div>
            <p className="text-xs text-muted-foreground">Accepted</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3 px-4">
            <div className="text-2xl font-bold">{completed}</div>
            <p className="text-xs text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3 px-4">
            <div className="text-2xl font-bold text-destructive">
              {noShows}
            </div>
            <p className="text-xs text-muted-foreground">No-shows</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3 px-4">
            <div className="text-2xl font-bold">{cancelled}</div>
            <p className="text-xs text-muted-foreground">Cancelled</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Tabs
        value={statusFilter}
        onValueChange={(v) =>
          setStatusFilter(v as typeof statusFilter)
        }
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">
            Pending
            {pending > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 text-[10px] font-semibold">
                {pending}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="accepted">Accepted</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="no_show">No-show</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* List View (default) */}
      {viewMode === "list" && (
        <ListView
          meetings={filteredMeetings}
          onSelectMeeting={handleSelectMeeting}
          onAccept={handleAccept}
          onCancel={handleCancel}
        />
      )}

      {/* Calendar View */}
      {viewMode === "calendar" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={prevMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h3 className="text-sm font-semibold w-40 text-center">
                {MONTH_NAMES[calMonth]} {calYear}
              </h3>
              <Button variant="outline" size="icon" onClick={nextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="ghost" size="sm" onClick={goToday}>
              Today
            </Button>
          </div>

          <CalendarView
            meetings={filteredMeetings}
            year={calYear}
            month={calMonth}
            onSelectMeeting={handleSelectMeeting}
          />
        </div>
      )}

      {/* Meeting Detail Sheet */}
      <MeetingDetailSheet
        meeting={selectedMeeting}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onAccept={handleAccept}
        onCancel={handleCancel}
      />
    </div>
  );
}
