import type {
  Property,
  Lead,
  AgentConfig,
  UserProfile,
  FunnelMetrics,
  Meeting,
  DocumentRequirement,
} from "@/types";

// ---------------------------------------------------------------------------
// Properties
// ---------------------------------------------------------------------------

const _properties: Property[] = [
  {
    id: "prop-001",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a8?w=800&h=600&fit=crop",
    price: 485000,
    address: "1420 Brickell Bay Dr, Unit 1802",
    city: "Miami",
    sqMeters: 112,
    bedrooms: 2,
    bathrooms: 2,
    status: "available",
    featured: true,
  },
  {
    id: "prop-002",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    price: 1250000,
    address: "4731 Pine Tree Dr",
    city: "Miami Beach",
    sqMeters: 320,
    bedrooms: 5,
    bathrooms: 4,
    status: "available",
    featured: true,
  },
  {
    id: "prop-003",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    price: 375000,
    address: "900 Biscayne Blvd, Unit 3210",
    city: "Miami",
    sqMeters: 85,
    bedrooms: 1,
    bathrooms: 1,
    status: "available",
  },
  {
    id: "prop-004",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
    price: 695000,
    address: "2801 Florida Ave",
    city: "Coconut Grove",
    sqMeters: 165,
    bedrooms: 3,
    bathrooms: 2,
    status: "reserved",
  },
  {
    id: "prop-005",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop",
    price: 225000,
    address: "7900 Harbor Island Dr, Unit 508",
    city: "North Bay Village",
    sqMeters: 62,
    bedrooms: 1,
    bathrooms: 1,
    status: "sold",
  },
  {
    id: "prop-006",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop",
    price: 185000,
    address: "3501 SW 27th Ave, Unit 1104",
    city: "Miami",
    sqMeters: 45,
    bedrooms: 1,
    bathrooms: 1,
    status: "available",
  },
  {
    id: "prop-007",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    price: 810000,
    address: "1643 Brickell Ave, PH-4",
    city: "Miami",
    sqMeters: 195,
    bedrooms: 3,
    bathrooms: 3,
    status: "available",
    featured: true,
  },
  {
    id: "prop-008",
    image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop",
    price: 540000,
    address: "350 S Miami Ave, Unit 2505",
    city: "Miami",
    sqMeters: 130,
    bedrooms: 2,
    bathrooms: 2,
    status: "reserved",
  },
  {
    id: "prop-009",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    price: 925000,
    address: "6901 Collins Ave, Unit 1501",
    city: "Miami Beach",
    sqMeters: 210,
    bedrooms: 4,
    bathrooms: 3,
    status: "available",
  },
  {
    id: "prop-010",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
    price: 310000,
    address: "1100 S Miami Ave, Unit 812",
    city: "Miami",
    sqMeters: 75,
    bedrooms: 1,
    bathrooms: 1,
    status: "sold",
  },
  {
    id: "prop-011",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    price: 760000,
    address: "19900 E Country Club Dr, Unit 1208",
    city: "Aventura",
    sqMeters: 175,
    bedrooms: 3,
    bathrooms: 2,
    status: "available",
  },
  {
    id: "prop-012",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
    price: 430000,
    address: "2600 E Hallandale Beach Blvd, Unit 2109",
    city: "Hallandale Beach",
    sqMeters: 98,
    bedrooms: 2,
    bathrooms: 2,
    status: "available",
  },
  {
    id: "prop-013",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
    price: 1100000,
    address: "3315 Collins Ave, PH-2",
    city: "Miami Beach",
    sqMeters: 280,
    bedrooms: 4,
    bathrooms: 3,
    status: "reserved",
  },
  {
    id: "prop-014",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
    price: 265000,
    address: "8390 NW 53rd St, Unit 204",
    city: "Doral",
    sqMeters: 68,
    bedrooms: 2,
    bathrooms: 1,
    status: "available",
  },
];

// ---------------------------------------------------------------------------
// Leads
// ---------------------------------------------------------------------------

const _leads: Lead[] = [
  // 1 — Qualified lead
  {
    id: "lead-001",
    name: "Sofia Martinez",
    email: "sofia.martinez@gmail.com",
    phone: "+1 (305) 555-1842",
    qualificationStatus: "qualified",
    scheduledProperty: "prop-001",
    appointmentDate: "2026-03-10T14:00:00",
    generalStatus: "qualified",
    attendance: "showed_up",
    lastInteraction: "2026-03-10T15:30:00",
    createdAt: "2026-02-28T09:15:00",
    conversations: [
      { id: "msg-001-1", role: "lead", content: "Hi, I saw the listing for the Brickell Bay unit. Is it still available?", timestamp: "2026-02-28T09:15:00" },
      { id: "msg-001-2", role: "ai", content: "Hi Sofia! Yes, the 2-bed/2-bath unit at 1420 Brickell Bay Dr is still available at $485,000. It has 112 sq meters with gorgeous bay views. Would you like to know more about it?", timestamp: "2026-02-28T09:15:30" },
      { id: "msg-001-3", role: "lead", content: "That sounds great. What are the HOA fees like?", timestamp: "2026-02-28T09:17:00" },
      { id: "msg-001-4", role: "ai", content: "The HOA fees for that building run around $650/month, which covers water, security, pool, gym, and valet parking. Very competitive for the Brickell area. Are you currently pre-approved for financing or would you be paying cash?", timestamp: "2026-02-28T09:17:30" },
      { id: "msg-001-5", role: "lead", content: "I have a pre-approval letter from Chase for up to $500k", timestamp: "2026-02-28T09:19:00" },
      { id: "msg-001-6", role: "ai", content: "Perfect, that works well within range. To move forward, we'll need your government ID and the pre-approval letter. Would you like to schedule an in-person visit? I have availability this week.", timestamp: "2026-02-28T09:19:30" },
      { id: "msg-001-7", role: "lead", content: "Yes, I can do Monday March 10 around 2pm", timestamp: "2026-02-28T09:21:00" },
      { id: "msg-001-8", role: "ai", content: "Done! I've scheduled your visit for Monday, March 10 at 2:00 PM at the Brickell Bay property. Please bring your ID and pre-approval letter. Looking forward to meeting you there!", timestamp: "2026-02-28T09:21:30" },
    ],
  },
  // 2 — Qualified lead
  {
    id: "lead-002",
    name: "James O'Brien",
    email: "james.obrien@outlook.com",
    phone: "+1 (786) 555-9037",
    qualificationStatus: "qualified",
    scheduledProperty: "prop-009",
    appointmentDate: "2026-03-15T11:00:00",
    generalStatus: "qualified",
    attendance: "showed_up",
    lastInteraction: "2026-03-15T12:45:00",
    createdAt: "2026-03-01T16:40:00",
    conversations: [
      { id: "msg-002-1", role: "lead", content: "I'm looking for a large condo in Miami Beach, ideally 4 bedrooms. What do you have?", timestamp: "2026-03-01T16:40:00" },
      { id: "msg-002-2", role: "ai", content: "Hi James! We have a beautiful 4-bed/3-bath unit at 6901 Collins Ave in Miami Beach — 210 sq meters, listed at $925,000. It's on the 15th floor with direct ocean views. Would that be in your range?", timestamp: "2026-03-01T16:40:30" },
      { id: "msg-002-3", role: "lead", content: "That could work. I'm relocating from New York for work. What's the neighborhood like?", timestamp: "2026-03-01T16:42:00" },
      { id: "msg-002-4", role: "ai", content: "Great choice for a relocation! The Collins Ave area has excellent walkability — restaurants, shops, and the beach are all within minutes. It's quieter than South Beach but still very connected. There's also good school access nearby if that matters.", timestamp: "2026-03-01T16:42:30" },
      { id: "msg-002-5", role: "lead", content: "Sounds ideal. I can send over my documents whenever. What do you need?", timestamp: "2026-03-01T16:44:00" },
      { id: "msg-002-6", role: "ai", content: "We'll need a government-issued ID, proof of income, and a bank pre-approval letter. Once we have those, we can schedule a visit. When are you available?", timestamp: "2026-03-01T16:44:30" },
      { id: "msg-002-7", role: "lead", content: "I'll be in Miami on March 15. Can we do 11am?", timestamp: "2026-03-01T16:46:00" },
      { id: "msg-002-8", role: "ai", content: "Booked! March 15 at 11:00 AM at 6901 Collins Ave, Unit 1501. I'll send you a confirmation with all the details. Safe travels from New York!", timestamp: "2026-03-01T16:46:30" },
    ],
  },
  // 3 — Scheduled lead (future appointment)
  {
    id: "lead-003",
    name: "Ana Lucia Ferreira",
    email: "analucia.f@hotmail.com",
    phone: "+1 (305) 555-6214",
    qualificationStatus: "pending",
    scheduledProperty: "prop-007",
    appointmentDate: "2026-04-02T10:00:00",
    generalStatus: "scheduled",
    attendance: null,
    lastInteraction: "2026-03-20T18:10:00",
    createdAt: "2026-03-18T14:22:00",
    conversations: [
      { id: "msg-003-1", role: "lead", content: "Oi! I mean, hi — I saw the penthouse on Brickell Ave. Is it really $810k?", timestamp: "2026-03-18T14:22:00" },
      { id: "msg-003-2", role: "ai", content: "Hi Ana Lucia! Yes, the PH-4 at 1643 Brickell Ave is listed at $810,000. It's a 3-bed/3-bath with 195 sq meters — one of our featured properties. The views from the penthouse level are stunning. Would you like more details?", timestamp: "2026-03-18T14:22:30" },
      { id: "msg-003-3", role: "lead", content: "I'm very interested. I'm moving from Brazil and this would be my first purchase in the US. Is that a problem?", timestamp: "2026-03-18T14:24:00" },
      { id: "msg-003-4", role: "ai", content: "Not at all! We work with many international buyers. The process is slightly different — you'll need your passport, proof of funds or income, and ideally a pre-approval from a US bank (some banks specialize in foreign nationals). Would you like me to walk you through the steps?", timestamp: "2026-03-18T14:24:30" },
      { id: "msg-003-5", role: "lead", content: "Yes please. And can I visit the property? I'll be in Miami in early April.", timestamp: "2026-03-18T14:26:00" },
      { id: "msg-003-6", role: "ai", content: "Absolutely! How does April 2 at 10:00 AM work for you? That gives you time to settle in after your trip. In the meantime, please start gathering your passport and any financial documents you have.", timestamp: "2026-03-18T14:26:30" },
      { id: "msg-003-7", role: "lead", content: "April 2 is perfect. See you then!", timestamp: "2026-03-18T14:28:00" },
      { id: "msg-003-8", role: "ai", content: "Wonderful! You're all set for April 2 at 10:00 AM at the Brickell Ave penthouse. I'll send you a reminder a few days before. Welcome to Miami!", timestamp: "2026-03-18T14:28:30" },
    ],
  },
  // 4 — Pending lead
  {
    id: "lead-004",
    name: "Michael Thompson",
    email: "mthompson22@gmail.com",
    phone: "+1 (954) 555-3378",
    qualificationStatus: "pending",
    generalStatus: "contacted",
    attendance: null,
    lastInteraction: "2026-03-22T10:05:00",
    createdAt: "2026-03-22T09:50:00",
    conversations: [
      { id: "msg-004-1", role: "lead", content: "Hey, what do you have available in the Doral area? Looking for something under $300k", timestamp: "2026-03-22T09:50:00" },
      { id: "msg-004-2", role: "ai", content: "Hi Michael! We have a nice 2-bed/1-bath at 8390 NW 53rd St in Doral listed at $265,000, with 68 sq meters. It's a solid option in a growing area. Are you a first-time buyer?", timestamp: "2026-03-22T09:50:30" },
      { id: "msg-004-3", role: "lead", content: "Yeah, first time. I'm renting right now and want to start building equity. Is Doral a good investment?", timestamp: "2026-03-22T09:52:00" },
      { id: "msg-004-4", role: "ai", content: "Doral has seen steady appreciation over the past few years, and there's a lot of commercial development happening in the area. While I can't make specific investment guarantees, the trend has been positive. Would you like to schedule a visit to see the unit in person?", timestamp: "2026-03-22T09:52:30" },
      { id: "msg-004-5", role: "lead", content: "Let me think about it. I'll get back to you this week.", timestamp: "2026-03-22T10:05:00" },
    ],
  },
  // 5 — Pending lead
  {
    id: "lead-005",
    name: "Valentina Rojas",
    email: "val.rojas@icloud.com",
    phone: "+1 (305) 555-7791",
    qualificationStatus: "pending",
    generalStatus: "contacted",
    attendance: null,
    lastInteraction: "2026-03-21T20:30:00",
    createdAt: "2026-03-21T19:45:00",
    conversations: [
      { id: "msg-005-1", role: "lead", content: "Hola! Do you have any waterfront condos available?", timestamp: "2026-03-21T19:45:00" },
      { id: "msg-005-2", role: "ai", content: "Hi Valentina! We have several waterfront options. What's your budget range and preferred area? We have units in Brickell, Miami Beach, and Hallandale Beach.", timestamp: "2026-03-21T19:45:30" },
      { id: "msg-005-3", role: "lead", content: "Budget is around $400-550k. I'd prefer Brickell or Hallandale.", timestamp: "2026-03-21T19:47:00" },
      { id: "msg-005-4", role: "ai", content: "Great range! I'd suggest two options:\n\n1. **1420 Brickell Bay Dr, Unit 1802** — 2-bed/2-bath, 112 sqm, $485,000. Bay views, full amenities.\n2. **2600 E Hallandale Beach Blvd, Unit 2109** — 2-bed/2-bath, 98 sqm, $430,000. Ocean-facing, newer building.\n\nWould either of these interest you?", timestamp: "2026-03-21T19:47:30" },
      { id: "msg-005-5", role: "lead", content: "Both sound nice! Let me discuss with my husband and get back to you.", timestamp: "2026-03-21T20:30:00" },
    ],
  },
  // 6 — Rejected lead
  {
    id: "lead-006",
    name: "Derek Walsh",
    email: "derek.walsh99@yahoo.com",
    phone: "+1 (786) 555-0423",
    qualificationStatus: "rejected",
    generalStatus: "rejected",
    attendance: null,
    lastInteraction: "2026-03-14T11:20:00",
    createdAt: "2026-03-13T08:30:00",
    conversations: [
      { id: "msg-006-1", role: "lead", content: "I want to see the Pine Tree Dr house in Miami Beach. The $1.25M one.", timestamp: "2026-03-13T08:30:00" },
      { id: "msg-006-2", role: "ai", content: "Hi Derek! The property at 4731 Pine Tree Dr is a beautiful 5-bed/4-bath home with 320 sq meters. To schedule a viewing, we'll need to verify a few things first. Do you currently have a pre-approval letter or proof of funds?", timestamp: "2026-03-13T08:30:30" },
      { id: "msg-006-3", role: "lead", content: "I don't have a pre-approval yet but I will soon. Can't we just do the visit first?", timestamp: "2026-03-13T08:32:00" },
      { id: "msg-006-4", role: "ai", content: "I understand — we do require at least a government ID and proof of income before scheduling visits for properties above $1M. This protects both parties. Would you like some guidance on getting pre-approved?", timestamp: "2026-03-13T08:32:30" },
      { id: "msg-006-5", role: "lead", content: "This is ridiculous. I'm a serious buyer. Forget it, I'll go somewhere else.", timestamp: "2026-03-14T11:20:00" },
      { id: "msg-006-6", role: "ai", content: "I'm sorry to hear that, Derek. Our door is always open if you change your mind. If you'd like help with the pre-approval process in the future, feel free to reach out anytime.", timestamp: "2026-03-14T11:20:30" },
    ],
  },
  // 7 — No-show lead
  {
    id: "lead-007",
    name: "Patricia Nguyen",
    email: "p.nguyen@gmail.com",
    phone: "+1 (305) 555-4489",
    qualificationStatus: "pending",
    scheduledProperty: "prop-011",
    appointmentDate: "2026-03-18T15:00:00",
    generalStatus: "scheduled",
    attendance: "no_show",
    lastInteraction: "2026-03-18T15:30:00",
    createdAt: "2026-03-10T12:00:00",
    conversations: [
      { id: "msg-007-1", role: "lead", content: "I'm interested in the Aventura property. 19900 E Country Club Dr.", timestamp: "2026-03-10T12:00:00" },
      { id: "msg-007-2", role: "ai", content: "Hi Patricia! The unit at 19900 E Country Club Dr in Aventura is a great pick — 3-bed/2-bath, 175 sqm, listed at $760,000. The building has resort-style amenities and it's right by the Aventura Mall. Want to schedule a tour?", timestamp: "2026-03-10T12:00:30" },
      { id: "msg-007-3", role: "lead", content: "Yes! When is the earliest I can see it?", timestamp: "2026-03-10T12:02:00" },
      { id: "msg-007-4", role: "ai", content: "I have an opening on March 18 at 3:00 PM. Does that work? Please also bring a valid ID so we can get you checked in at the front desk.", timestamp: "2026-03-10T12:02:30" },
      { id: "msg-007-5", role: "lead", content: "March 18 at 3pm works. See you there.", timestamp: "2026-03-10T12:04:00" },
      { id: "msg-007-6", role: "ai", content: "You're confirmed for March 18 at 3:00 PM at the Aventura property. I'll send you directions and parking info the day before. See you soon!", timestamp: "2026-03-10T12:04:30" },
      { id: "msg-007-7", role: "ai", content: "Hi Patricia, I was at the property today but it looks like we missed each other. No worries — would you like to reschedule? I have availability later this week.", timestamp: "2026-03-18T15:30:00" },
    ],
  },
  // 8 — Closed lead
  {
    id: "lead-008",
    name: "Roberto Diaz",
    email: "roberto.diaz@mendezrealty.com",
    phone: "+1 (786) 555-8812",
    qualificationStatus: "qualified",
    scheduledProperty: "prop-005",
    appointmentDate: "2026-02-20T10:00:00",
    generalStatus: "closed",
    attendance: "showed_up",
    lastInteraction: "2026-03-05T16:00:00",
    createdAt: "2026-02-15T11:30:00",
    conversations: [
      { id: "msg-008-1", role: "lead", content: "Hi, I'd like to know about the Harbor Island unit. The one at $225k.", timestamp: "2026-02-15T11:30:00" },
      { id: "msg-008-2", role: "ai", content: "Hi Roberto! The 1-bed/1-bath at 7900 Harbor Island Dr is a great starter property — 62 sqm at $225,000. It has water views and the building was recently renovated. Are you looking for a primary residence or an investment?", timestamp: "2026-02-15T11:30:30" },
      { id: "msg-008-3", role: "lead", content: "Investment property. I want something I can rent out on Airbnb or long-term.", timestamp: "2026-02-15T11:32:00" },
      { id: "msg-008-4", role: "ai", content: "Good thinking! North Bay Village has solid rental demand, especially for short-term. The building does allow short-term rentals. I should mention that rental regulations can change, so check with the HOA for the latest rules. Want to come see it?", timestamp: "2026-02-15T11:32:30" },
      { id: "msg-008-5", role: "lead", content: "Absolutely. I'm flexible this week. I already have all my docs ready.", timestamp: "2026-02-15T11:34:00" },
      { id: "msg-008-6", role: "ai", content: "How about February 20 at 10:00 AM? And perfect on the documents — please bring your government ID, proof of income, and pre-approval letter to the visit.", timestamp: "2026-02-15T11:34:30" },
      { id: "msg-008-7", role: "lead", content: "Done. See you on the 20th!", timestamp: "2026-02-15T11:36:00" },
      { id: "msg-008-8", role: "ai", content: "Confirmed! February 20 at 10:00 AM at Harbor Island Dr. Looking forward to it, Roberto!", timestamp: "2026-02-15T11:36:30" },
    ],
  },
  // 9 — New lead (just came in)
  {
    id: "lead-009",
    name: "Emily Chen",
    email: "emily.c@protonmail.com",
    phone: "+1 (954) 555-2260",
    qualificationStatus: "pending",
    generalStatus: "new",
    attendance: null,
    lastInteraction: "2026-03-24T08:15:00",
    createdAt: "2026-03-24T08:10:00",
    conversations: [
      { id: "msg-009-1", role: "lead", content: "Just browsing your listings. Anything nice in the $300-500k range with 2 bedrooms?", timestamp: "2026-03-24T08:10:00" },
      { id: "msg-009-2", role: "ai", content: "Hi there! Welcome. We have some great options in that range:\n\n1. **900 Biscayne Blvd, Unit 3210** — 1-bed/1-bath in downtown Miami at $375,000 (85 sqm)\n2. **2600 E Hallandale Beach Blvd, Unit 2109** — 2-bed/2-bath at $430,000 (98 sqm)\n3. **1420 Brickell Bay Dr, Unit 1802** — 2-bed/2-bath at $485,000 (112 sqm)\n\nThe Hallandale Beach and Brickell Bay units both have 2 bedrooms. Would any of these catch your eye?", timestamp: "2026-03-24T08:10:30" },
      { id: "msg-009-3", role: "lead", content: "The Hallandale one sounds interesting. Can you tell me more?", timestamp: "2026-03-24T08:15:00" },
    ],
  },
  // 10 — Contacted lead, interested but slow
  {
    id: "lead-010",
    name: "Marcus Johnson",
    email: "m.johnson@gmail.com",
    phone: "+1 (305) 555-3047",
    qualificationStatus: "not_qualified",
    generalStatus: "contacted",
    attendance: null,
    lastInteraction: "2026-03-19T14:50:00",
    createdAt: "2026-03-16T21:00:00",
    conversations: [
      { id: "msg-010-1", role: "lead", content: "What's the cheapest property you have right now?", timestamp: "2026-03-16T21:00:00" },
      { id: "msg-010-2", role: "ai", content: "Hi Marcus! Our most affordable option right now is a 1-bed/1-bath at 3501 SW 27th Ave in Miami for $185,000. It's 45 sq meters — compact but well-located. Would you like to hear more about it?", timestamp: "2026-03-16T21:00:30" },
      { id: "msg-010-3", role: "lead", content: "185k... is there any room for negotiation on the price?", timestamp: "2026-03-16T21:02:00" },
      { id: "msg-010-4", role: "ai", content: "Pricing discussions typically happen after a visit and during the formal offer stage. The listed price reflects current market conditions, but there's always room for conversation. Do you have financing in place? That can help strengthen any future offer.", timestamp: "2026-03-16T21:02:30" },
      { id: "msg-010-5", role: "lead", content: "I'm saving up still. Don't have a pre-approval yet. Maybe in a few months.", timestamp: "2026-03-19T14:50:00" },
      { id: "msg-010-6", role: "ai", content: "No rush at all, Marcus. When you're ready, I'd recommend getting pre-approved — it makes the whole process smoother and shows sellers you're serious. Feel free to reach out whenever you're ready to take the next step!", timestamp: "2026-03-19T14:50:30" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Agent configuration
// ---------------------------------------------------------------------------

const _agentConfig: AgentConfig = {
  personality: "balanced",
  requiredDocuments: [
    "Government ID",
    "Proof of income",
    "Bank pre-approval letter",
  ],
  restrictions:
    "Do not promise availability of properties that are marked as reserved or sold. Never provide specific legal, tax, or investment advice — always recommend consulting a licensed professional. Do not guarantee future property appreciation or rental income. Do not share other clients' personal information. Always verify lead identity before sharing sensitive property details for listings above $1M.",
  knowledgeBaseFiles: ["company-overview.pdf", "south-florida-market-2026.pdf"],
  knowledgeBaseText:
    "Mendez Realty specializes in residential properties across South Florida, with a focus on the Miami-Dade and Broward County areas. Founded in 2019, we pride ourselves on a tech-forward approach to real estate, combining AI-powered lead qualification with personalized service. Our listings include condos, townhomes, and single-family residences ranging from $185,000 to $1.25M. We work with both domestic and international buyers, with particular expertise in assisting Latin American clients relocating to Florida. Our office is located at 1200 Brickell Ave, Suite 400, Miami, FL 33131.",
};

// ---------------------------------------------------------------------------
// User profile
// ---------------------------------------------------------------------------

const _userProfile: UserProfile = {
  name: "Carlos Mendez",
  email: "carlos@mendezrealty.com",
  phone: "+1 (305) 555-0172",
  countryCode: "+1",
  whatsappNumber: "+1 (305) 555-0172",
  displayName: "Mendez Realty",
  headline: "Premium properties in South Florida",
  logoUrl: undefined,
  miniPageTheme: "light",
  googleCalendarConnected: true,
  googleCalendarEmail: "carlos@mendezrealty.com",
  plan: "free",
  cardLast4: undefined,
};

// ---------------------------------------------------------------------------
// Funnel metrics
// ---------------------------------------------------------------------------

const _funnelMetrics: FunnelMetrics = {
  visits: 1247,
  conversationsStarted: 384,
  scheduled: 67,
  qualified: 43,
};

// ---------------------------------------------------------------------------
// Meetings
// ---------------------------------------------------------------------------

const _meetings: Meeting[] = [
  // Pending — AI scheduled, awaiting user confirmation
  {
    id: "meet-001",
    leadId: "lead-003",
    leadName: "Ana Lucia Ferreira",
    leadPhone: "+1 (305) 555-6214",
    propertyId: "prop-007",
    propertyAddress: "1643 Brickell Ave, PH-4",
    date: "2026-04-02",
    time: "10:00 AM",
    status: "pending",
    attendance: null,
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDE",
    conversationSummary:
      "International buyer relocating from Brazil. Interested in the Brickell Ave penthouse ($810k). First US property purchase. Needs passport, proof of funds, and US bank pre-approval. Enthusiastic and responsive.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "submitted" },
      { name: "Bank statements", status: "pending" },
      { name: "Criminal record certificate", status: "missing" },
      { name: "Guarantor available", status: "missing" },
    ],
  },
  // Pending — AI scheduled, awaiting user confirmation
  {
    id: "meet-007",
    leadId: "lead-009",
    leadName: "Emily Chen",
    leadPhone: "+1 (954) 555-2260",
    propertyId: "prop-012",
    propertyAddress: "2600 E Hallandale Beach Blvd, Unit 2109",
    date: "2026-04-05",
    time: "2:30 PM",
    status: "pending",
    attendance: null,
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDc",
    conversationSummary:
      "First-time buyer browsing in the $300–500k range. Interested in the Hallandale Beach 2-bed unit ($430k). Wants to see it before making a decision. AI proposed an in-person visit.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "submitted" },
      { name: "Bank statements", status: "submitted" },
      { name: "Criminal record certificate", status: "pending" },
      { name: "Guarantor available", status: "pending" },
    ],
  },
  // Accepted — user confirmed
  {
    id: "meet-008",
    leadId: "lead-004",
    leadName: "Michael Thompson",
    leadPhone: "+1 (954) 555-3378",
    propertyId: "prop-014",
    propertyAddress: "8390 NW 53rd St, Unit 204",
    date: "2026-03-29",
    time: "11:00 AM",
    status: "accepted",
    attendance: null,
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDg",
    conversationSummary:
      "First-time buyer looking in the Doral area under $300k. Interested in the 2-bed unit at $265k. Was hesitant but came back to schedule a visit. Wants to start building equity.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "verified" },
      { name: "Bank statements", status: "submitted" },
      { name: "Criminal record certificate", status: "submitted" },
      { name: "Guarantor available", status: "pending" },
    ],
  },
  // Accepted — user confirmed, upcoming visit
  {
    id: "meet-009",
    leadId: "lead-005",
    leadName: "Valentina Rojas",
    leadPhone: "+1 (305) 555-7791",
    propertyId: "prop-001",
    propertyAddress: "1420 Brickell Bay Dr, Unit 1802",
    date: "2026-04-01",
    time: "4:00 PM",
    status: "accepted",
    attendance: null,
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDk",
    conversationSummary:
      "Interested in waterfront condos in the $400–550k range. After discussing with husband, chose to visit the Brickell Bay unit ($485k). Budget-qualified and motivated.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "verified" },
      { name: "Bank statements", status: "verified" },
      { name: "Criminal record certificate", status: "submitted" },
      { name: "Guarantor available", status: "verified" },
    ],
  },
  // Completed — visit happened
  {
    id: "meet-002",
    leadId: "lead-001",
    leadName: "Sofia Martinez",
    leadPhone: "+1 (305) 555-1842",
    propertyId: "prop-001",
    propertyAddress: "1420 Brickell Bay Dr, Unit 1802",
    date: "2026-03-10",
    time: "2:00 PM",
    status: "completed",
    attendance: "attended",
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDI",
    conversationSummary:
      "Pre-approved buyer (Chase, up to $500k). Interested in the Brickell Bay 2-bed unit at $485k. Asked about HOA fees. Has all required documents ready. Visit went well — lead is now qualified.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "verified" },
      { name: "Bank statements", status: "verified" },
      { name: "Criminal record certificate", status: "verified" },
      { name: "Guarantor available", status: "verified" },
    ],
  },
  // Completed — visit happened
  {
    id: "meet-004",
    leadId: "lead-002",
    leadName: "James O'Brien",
    leadPhone: "+1 (786) 555-9037",
    propertyId: "prop-009",
    propertyAddress: "6901 Collins Ave, Unit 1501",
    date: "2026-03-15",
    time: "11:00 AM",
    status: "completed",
    attendance: "attended",
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDQ",
    conversationSummary:
      "Relocating from New York. Looking for 4-bed in Miami Beach. Interested in the Collins Ave unit ($925k). Has all documents. In-person visit completed successfully — very positive impression, now qualified.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "verified" },
      { name: "Bank statements", status: "verified" },
      { name: "Criminal record certificate", status: "verified" },
      { name: "Guarantor available", status: "verified" },
    ],
  },
  // No-show
  {
    id: "meet-003",
    leadId: "lead-007",
    leadName: "Patricia Nguyen",
    leadPhone: "+1 (305) 555-4489",
    propertyId: "prop-011",
    propertyAddress: "19900 E Country Club Dr, Unit 1208",
    date: "2026-03-18",
    time: "3:00 PM",
    status: "no_show",
    attendance: "no_show",
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDM",
    conversationSummary:
      "Interested in the Aventura 3-bed unit ($760k). Visit was confirmed but lead did not show up. Follow-up message sent offering to reschedule. No response yet.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "submitted" },
      { name: "Bank statements", status: "pending" },
      { name: "Criminal record certificate", status: "missing" },
      { name: "Guarantor available", status: "pending" },
    ],
  },
  // Cancelled
  {
    id: "meet-006",
    leadId: "lead-006",
    leadName: "Derek Walsh",
    leadPhone: "+1 (786) 555-0423",
    propertyId: "prop-002",
    propertyAddress: "4731 Pine Tree Dr",
    date: "2026-03-20",
    time: "1:00 PM",
    status: "cancelled",
    attendance: null,
    calendarLink: "https://calendar.google.com/calendar/event?eid=bWVldC0wMDY",
    conversationSummary:
      "Wanted to see the Pine Tree Dr property ($1.25M) but refused to provide required documentation. Visit was cancelled after lead declined to submit proof of funds or pre-approval.",
    source: "Visit scheduled by AI Agent",
    documents: [
      { name: "Identity document", status: "missing" },
      { name: "Bank statements", status: "missing" },
      { name: "Criminal record certificate", status: "missing" },
      { name: "Guarantor available", status: "missing" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Exported getters — return mutable copies so app state can be modified
// ---------------------------------------------------------------------------

export function getProperties(): Property[] {
  return _properties.map((p) => ({ ...p }));
}

export function getLeads(): Lead[] {
  return _leads.map((l) => ({
    ...l,
    conversations: l.conversations.map((c) => ({ ...c })),
  }));
}

export function getAgentConfig(): AgentConfig {
  return { ..._agentConfig, requiredDocuments: [..._agentConfig.requiredDocuments], knowledgeBaseFiles: [..._agentConfig.knowledgeBaseFiles] };
}

export function getUserProfile(): UserProfile {
  return { ..._userProfile };
}

export function getFunnelMetrics(): FunnelMetrics {
  return { ..._funnelMetrics };
}

export function getMeetings(): Meeting[] {
  return _meetings.map((m) => ({ ...m }));
}

// Also export the raw arrays for convenience when read-only access is fine
export const properties = _properties;
export const leads = _leads;
export const agentConfig = _agentConfig;
export const userProfile = _userProfile;
export const funnelMetrics = _funnelMetrics;
export const meetings = _meetings;

// Aliases used by the store for initial state
export const initialProperties = getProperties();
export const initialLeads = getLeads();
export const initialAgentConfig = getAgentConfig();
export const initialUserProfile = getUserProfile();
export const initialFunnelMetrics = getFunnelMetrics();
export const initialMeetings = getMeetings();
