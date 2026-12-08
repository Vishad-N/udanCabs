"use client";

import { useEffect, useState } from "react";
import { settingsApi } from "@/lib/api";

/** Adds India's country code to 10-digit numbers. Returns "" if nothing usable is saved. */
export function toDialNumber(value: unknown): string {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits.length > 10 ? digits : "";
}

/** Contact details saved in Admin > Website Settings. */
export function useContactSettings() {
  const [settings, setSettings] = useState<Record<string, unknown>>({});

  useEffect(() => {
    settingsApi
      .getPublic()
      .then((res) => {
        const rows = Array.isArray(res) ? res : res?.data ?? [];
        setSettings(Object.fromEntries(rows.map((r: { key: string; value: unknown }) => [r.key, r.value])));
      })
      .catch((err) => console.error(err));
  }, []);

  const text = (key: string) => String(settings[key] ?? "").trim();

  return {
    phone: toDialNumber(settings.contactPhone),
    whatsapp: toDialNumber(settings.whatsappNumber),
    email: text("contactEmail") || "office.ghumoujjain@gmail.com",
    address: text("address"),
    operatingHours: text("operatingHours"),
  };
}
