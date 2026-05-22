import { NextRequest, NextResponse } from "next/server";
import { MOCK_BOOKINGS } from "@/lib/data/bookings";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const consumerId = searchParams.get("consumerId");
  const providerId = searchParams.get("providerId");
  const status = searchParams.get("status");

  let bookings = [...MOCK_BOOKINGS];

  if (consumerId) bookings = bookings.filter((b) => b.consumerId === consumerId);
  if (providerId) bookings = bookings.filter((b) => b.providerId === providerId);
  if (status) bookings = bookings.filter((b) => b.status === status);

  return NextResponse.json({ bookings, total: bookings.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  // In a real app: validate, persist to DB, notify provider
  const newBooking = {
    id: `b${Date.now()}`,
    consumerId: body.consumerId || "c1",
    providerId: body.providerId,
    serviceId: body.serviceId,
    status: "pending" as const,
    scheduledAt: body.scheduledAt,
    slot: body.slot,
    address: body.address,
    postcode: body.postcode,
    city: body.city || "amsterdam",
    description: body.description || "",
    photos: [],
    priceTotal: body.priceTotal,
    priceBreakdown: {
      serviceBase: body.priceTotal,
      platformFee: 0 as const,
      total: body.priceTotal,
      btw: body.priceTotal * 0.21,
    },
    paymentMethod: body.paymentMethod || "ideal",
    paymentStatus: "pending" as const,
    isExpress: body.isExpress || false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json({ booking: newBooking, message: "Boeking aangemaakt" }, { status: 201 });
}
