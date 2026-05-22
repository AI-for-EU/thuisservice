import { Check, Clock, MapPin, Wrench, Star, XCircle } from "lucide-react";
import type { BookingStatus } from "@/types";
import { cn } from "@/lib/utils";

const STEPS: { status: BookingStatus; label: string; icon: typeof Check }[] = [
  { status: "pending", label: "Aangevraagd", icon: Clock },
  { status: "confirmed", label: "Bevestigd", icon: Check },
  { status: "en_route", label: "Onderweg", icon: MapPin },
  { status: "in_progress", label: "Bezig", icon: Wrench },
  { status: "completed", label: "Voltooid", icon: Star },
];

const STATUS_ORDER: BookingStatus[] = ["pending", "confirmed", "en_route", "in_progress", "completed"];

interface BookingStatusTrackerProps {
  status: BookingStatus;
  className?: string;
}

export function BookingStatusTracker({ status, className }: BookingStatusTrackerProps) {
  if (status === "cancelled" || status === "disputed") {
    return (
      <div className={cn("flex items-center gap-2 text-red-600", className)}>
        <XCircle className="h-5 w-5" />
        <span className="font-medium">{status === "cancelled" ? "Geannuleerd" : "In geschil"}</span>
      </div>
    );
  }

  const currentIdx = STATUS_ORDER.indexOf(status);

  return (
    <div className={cn("flex items-center", className)}>
      {STEPS.map((step, idx) => {
        const done = idx < currentIdx;
        const active = idx === currentIdx;
        const Icon = step.icon;

        return (
          <div key={step.status} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "h-8 w-8 rounded-full border-2 flex items-center justify-center transition-colors",
                  done ? "bg-[#003DA5] border-[#003DA5]" : active ? "bg-white border-[#003DA5]" : "bg-white border-[#E8E4DC]"
                )}
              >
                <Icon className={cn("h-4 w-4", done ? "text-white" : active ? "text-[#003DA5]" : "text-[#D1D5DB]")} />
              </div>
              <span className={cn("text-[10px] font-medium hidden sm:block", done || active ? "text-[#003DA5]" : "text-[#9CA3AF]")}>
                {step.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={cn("flex-1 h-0.5 mx-1 min-w-[24px]", done ? "bg-[#003DA5]" : "bg-[#E8E4DC]")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
