import { describe, expect, it } from "vitest";

import { getConsultationTimeSlots, isValidAppointmentDate, isValidIndianPhone } from "@/lib/booking";
import { siteConfig } from "@/data/siteConfig";

describe("appointment rules", () => {
  it("creates 30-minute slots inside the configured morning and evening hours", () => {
    expect(getConsultationTimeSlots(siteConfig.hours.appointmentRanges)).toEqual([
      "10:00 AM",
      "10:30 AM",
      "11:00 AM",
      "11:30 AM",
      "12:00 PM",
      "12:30 PM",
      "5:00 PM",
      "5:30 PM",
      "6:00 PM",
      "6:30 PM",
      "7:00 PM",
      "7:30 PM",
      "8:00 PM",
      "8:30 PM",
    ]);
  });

  it("accepts a valid Indian 10-digit phone with an optional +91 prefix", () => {
    expect(isValidIndianPhone("+91 98765 43210")).toBe(true);
    expect(isValidIndianPhone("9876543210")).toBe(true);
    expect(isValidIndianPhone("+91 12345 67890")).toBe(false);
  });

  it("rejects appointment dates earlier than today", () => {
    expect(isValidAppointmentDate("2026-06-07", new Date(2026, 5, 8))).toBe(false);
  });

  it("does not allow Sunday appointments", () => {
    expect(isValidAppointmentDate("2026-06-14", new Date(2026, 5, 8))).toBe(false);
    expect(isValidAppointmentDate("2026-06-08", new Date(2026, 5, 8))).toBe(true);
  });
});