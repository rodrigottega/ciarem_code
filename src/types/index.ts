export interface Property {
  id: string;
  image: string;
  price: number;
  address: string;
  city: string;
  sqMeters: number;
  bedrooms: number;
  bathrooms: number;
  status: "available" | "reserved" | "sold";
  featured?: boolean;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  qualificationStatus: "qualified" | "not_qualified" | "pending" | "rejected";
  scheduledProperty?: string;
  appointmentDate?: string;
  generalStatus: "new" | "contacted" | "scheduled" | "qualified" | "rejected" | "closed";
  attendance?: "showed_up" | "no_show" | null;
  lastInteraction: string;
  createdAt: string;
  conversations: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  role: "lead" | "ai";
  content: string;
  timestamp: string;
}

export interface AgentConfig {
  personality: "informal" | "balanced" | "formal";
  requiredDocuments: string[];
  restrictions: string;
  knowledgeBaseFiles: string[];
  knowledgeBaseText: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  whatsappNumber: string;
  displayName: string;
  headline: string;
  logoUrl?: string;
  miniPageTheme: "light" | "dark";
  googleCalendarConnected: boolean;
  googleCalendarEmail: string;
  plan: "free" | "pro";
  cardLast4?: string;
}

export interface DocumentRequirement {
  name: string;
  status: "pending" | "submitted" | "verified" | "missing";
}

export interface Meeting {
  id: string;
  leadId: string;
  leadName: string;
  leadPhone: string;
  propertyId: string;
  propertyAddress: string;
  date: string;
  time: string;
  status: "pending" | "accepted" | "completed" | "cancelled" | "no_show";
  attendance?: "attended" | "no_show" | null;
  calendarLink: string;
  conversationSummary: string;
  source: string;
  documents: DocumentRequirement[];
}

export interface FunnelMetrics {
  visits: number;
  conversationsStarted: number;
  scheduled: number;
  qualified: number;
}
