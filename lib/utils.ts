import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { VerificationBadge, BookingStatus, ServiceCategory } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(amount);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("nl-NL", { dateStyle: "long" }).format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("nl-NL", { dateStyle: "long", timeStyle: "short" }).format(new Date(iso));
}

export function formatPostcode(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  const letters = raw.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 2);
  if (digits.length === 4 && letters.length === 2) return `${digits} ${letters}`;
  return raw;
}

export function validatePostcode(postcode: string): boolean {
  return /^\d{4}\s?[A-Z]{2}$/i.test(postcode.trim());
}

export function validateIBAN(iban: string): boolean {
  return /^NL\d{2}[A-Z]{4}\d{10}$/i.test(iban.replace(/\s/g, ""));
}

export function validateKvK(kvk: string): boolean {
  return /^\d{8}$/.test(kvk.trim());
}

export const BADGE_META: Record<VerificationBadge, { label: string; emoji: string; color: string }> = {
  id_verified: { label: "ID Geverifieerd", emoji: "🛡️", color: "blue" },
  vog_checked: { label: "VOG Gecheckt", emoji: "✅", color: "green" },
  certified_professional: { label: "Gecertificeerd Vakman", emoji: "🎓", color: "blue" },
  top_provider: { label: "Top Provider", emoji: "⭐", color: "orange" },
  eco_friendly: { label: "Eco-Friendly", emoji: "🌱", color: "green" },
  keurmerk: { label: "Keurmerk ThuisService", emoji: "🏆", color: "gold" },
};

export const STATUS_META: Record<BookingStatus, { label: string; color: string }> = {
  pending: { label: "In afwachting", color: "yellow" },
  confirmed: { label: "Bevestigd", color: "blue" },
  en_route: { label: "Onderweg", color: "orange" },
  in_progress: { label: "Bezig", color: "blue" },
  completed: { label: "Voltooid", color: "green" },
  cancelled: { label: "Geannuleerd", color: "red" },
  disputed: { label: "In geschil", color: "red" },
};

export const CATEGORY_ICONS: Record<ServiceCategory, string> = {
  schoonmaak: "🧹",
  klussen: "🔨",
  elektra: "⚡",
  loodgieterwerk: "🔧",
  beauty: "💅",
  tuin: "🌿",
  apparaten: "🔌",
  ongedierte: "🐛",
  verhuizen: "📦",
  duurzaam: "♻️",
};

export const SLOT_LABELS = {
  morning: "Ochtend (08:00–12:00)",
  afternoon: "Middag (12:00–17:00)",
  evening: "Avond (17:00–21:00)",
};

export const CITY_LABELS: Record<string, string> = {
  amsterdam: "Amsterdam",
  rotterdam: "Rotterdam",
  "den-haag": "Den Haag",
  utrecht: "Utrecht",
  eindhoven: "Eindhoven",
  tilburg: "Tilburg",
  groningen: "Groningen",
  almere: "Almere",
  breda: "Breda",
  nijmegen: "Nijmegen",
};
