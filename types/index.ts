// ─── Core Domain Types ───────────────────────────────────────────────────────

export type Language = "nl" | "en" | "pl" | "de" | "ar" | "tr" | "es";

export type City =
  | "amsterdam" | "rotterdam" | "den-haag" | "utrecht"
  | "eindhoven" | "tilburg" | "groningen" | "almere" | "breda" | "nijmegen";

export type ServiceCategory =
  | "schoonmaak" | "klussen" | "elektra" | "loodgieterwerk"
  | "beauty" | "tuin" | "apparaten" | "ongedierte" | "verhuizen" | "duurzaam";

export type BookingStatus =
  | "pending" | "confirmed" | "en_route" | "in_progress" | "completed" | "cancelled" | "disputed";

export type ProviderStatus = "pending_review" | "active" | "suspended" | "inactive";

export type UserRole = "consumer" | "provider" | "admin";

// ─── User Types ───────────────────────────────────────────────────────────────

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone: string; // +31 format
  language: Language;
  avatar?: string;
  createdAt: string;
}

export interface Consumer extends User {
  role: "consumer";
  postcode: string; // 1234 AB format
  city: City;
  address: string;
  homeType: "appartement" | "tussenwoning" | "hoekwoning" | "vrijstaand";
  savedProviders: string[]; // provider IDs
  subscription?: "thuisservice_plus";
  paymentMethods: PaymentMethod[];
}

export interface Provider extends User {
  role: "provider";
  kvkNumber: string;
  bsn?: string; // masked
  iban: string;
  status: ProviderStatus;
  categories: ServiceCategory[];
  badges: VerificationBadge[];
  rating: number;
  reviewCount: number;
  completionRate: number;
  responseTimeHours: number;
  coveragePostcodes: string[];
  coverageRadiusKm: number;
  bio: string;
  portfolio: PortfolioItem[];
  kits: Kit[];
  onBike: boolean; // "Ik kom op de fiets"
  ecoFriendly: boolean;
  vogExpiresAt?: string;
  certifications: Certification[];
}

// ─── Service & Booking Types ──────────────────────────────────────────────────

export interface Service {
  id: string;
  category: ServiceCategory;
  slug: string;
  name: string;         // Dutch name
  nameEn?: string;
  description: string;
  icon: string;         // emoji or icon name
  priceFrom: number;    // EUR
  priceTo?: number;
  unit: "per uur" | "vast tarief" | "per m²" | "per raam";
  durationMin: number;  // minutes
  requiresKit: string; // kit ID
  popular: boolean;
}

export interface ServiceCategoryMeta {
  id: ServiceCategory;
  name: string;
  nameEn: string;
  icon: string;
  description: string;
  color: string;
  services: Service[];
}

export interface Booking {
  id: string;
  consumerId: string;
  providerId?: string;
  serviceId: string;
  status: BookingStatus;
  scheduledAt: string; // ISO
  slot: "morning" | "afternoon" | "evening";
  address: string;
  postcode: string;
  city: City;
  description: string;
  photos: string[];
  priceTotal: number;
  priceBreakdown: PriceBreakdown;
  paymentMethod: PaymentMethod["type"];
  paymentStatus: "pending" | "held" | "released" | "refunded";
  consumerRating?: Rating;
  providerRating?: Rating;
  isExpress: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PriceBreakdown {
  serviceBase: number;
  materials?: number;
  expressCharge?: number; // €10 for same-day
  platformFee: 0; // always 0
  total: number;
  btw: number; // 21%
}

// ─── Supporting Types ──────────────────────────────────────────────────────────

export type VerificationBadge =
  | "id_verified"
  | "vog_checked"
  | "certified_professional"
  | "top_provider"
  | "eco_friendly"
  | "keurmerk";

export interface Certification {
  name: string;
  issuer: string;
  expiresAt?: string;
  documentUrl?: string;
}

export interface Rating {
  score: number; // 1-5
  comment?: string;
  createdAt: string;
  authorName: string;
  authorAvatar?: string;
}

export interface PaymentMethod {
  id: string;
  type: "ideal" | "creditcard" | "klarna" | "afterpay" | "wallet";
  label: string;
  isDefault: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  beforeUrl: string;
  afterUrl: string;
  category: ServiceCategory;
  description?: string;
}

export interface Kit {
  id: string;
  name: string;
  category: ServiceCategory;
  tier: "basis" | "pro";
  price: number;
  contents: string[];
  imageUrl: string;
  deliveryDays: number;
}

export interface KitOrder {
  id: string;
  providerId: string;
  kitId: string;
  status: "ordered" | "shipped" | "delivered";
  orderedAt: string;
  deliveredAt?: string;
  trackingCode?: string;
}

// ─── AI / Chat Types ──────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  imageUrl?: string;
}

export interface ChatSession {
  id: string;
  consumerId?: string;
  messages: ChatMessage[];
  resolvedWithSelfFix: boolean;
  escalatedToBooking: boolean;
  serviceCategory?: ServiceCategory;
  createdAt: string;
}

// ─── Notification Types ───────────────────────────────────────────────────────

export interface Notification {
  id: string;
  userId: string;
  type:
    | "booking_confirmed" | "provider_en_route" | "service_completed"
    | "review_reminder" | "kit_shipped" | "kit_delivered"
    | "verification_approved" | "verification_rejected"
    | "new_booking_request" | "payout_processed";
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  meta?: Record<string, string>;
}

// ─── Earnings Types ───────────────────────────────────────────────────────────

export interface EarningRecord {
  id: string;
  providerId: string;
  bookingId: string;
  amount: number;
  btwAmount: number;
  status: "pending" | "processing" | "paid";
  paidAt?: string;
  serviceName: string;
  consumerName: string;
}

export interface EarningsSummary {
  totalGross: number;
  totalBtw: number;
  totalNet: number;
  thisMonth: number;
  thisYear: number;
  pendingPayout: number;
  jobsCompleted: number;
}

// ─── Dispute Types ────────────────────────────────────────────────────────────

export interface Dispute {
  id: string;
  bookingId: string;
  consumerId: string;
  providerId: string;
  reason: string;
  status: "open" | "investigating" | "resolved_consumer" | "resolved_provider";
  openedAt: string;
  resolvedAt?: string;
}

// ─── Search & Filter Types ────────────────────────────────────────────────────

export interface ProviderSearchFilters {
  category?: ServiceCategory;
  city?: City;
  postcode?: string;
  minRating?: number;
  maxPrice?: number;
  availableDate?: string;
  badges?: VerificationBadge[];
  ecoFriendly?: boolean;
}

export interface BookingSlot {
  date: string;
  slot: "morning" | "afternoon" | "evening";
  available: boolean;
  expressAvailable: boolean;
}
