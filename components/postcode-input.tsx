"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { formatPostcode, validatePostcode } from "@/lib/utils";
import { MapPin } from "lucide-react";

interface PostcodeInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  className?: string;
}

export function PostcodeInput({ value, onChange, error, placeholder = "1234 AB", className }: PostcodeInputProps) {
  const [focused, setFocused] = useState(false);
  const isValid = value.length >= 6 && validatePostcode(value);
  const isInvalid = value.length >= 6 && !validatePostcode(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.toUpperCase();
    onChange(formatPostcode(raw));
  };

  return (
    <div className={className}>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
        <Input
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          maxLength={7}
          className={`pl-9 font-mono ${isValid ? "border-green-400 focus:border-green-500 focus:ring-green-200" : ""} ${isInvalid ? "border-red-400 focus:border-red-500 focus:ring-red-200" : ""}`}
        />
        {isValid && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">✓</span>}
      </div>
      {isInvalid && !focused && (
        <p className="text-xs text-red-600 mt-1">Voer een geldige Nederlandse postcode in (bijv. 1234 AB)</p>
      )}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
