import { siteConfig, type ClinicHoursRange } from "@/data/siteConfig";

function toMinutes(value: string) {
  const [hoursText, minutesText] = value.split(":");
  const hours = Number(hoursText);
  const minutes = Number(minutesText);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return hours * 60 + minutes;
}

function formatTime(totalMinutes: number) {
  const hour24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const meridiem = hour24 < 12 ? "AM" : "PM";
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${meridiem}`;
}

export function getConsultationTimeSlots(
  ranges: readonly ClinicHoursRange[] = siteConfig.hours.appointmentRanges,
  intervalMinutes = 30,
) {
  if (!Number.isInteger(intervalMinutes) || intervalMinutes <= 0) return [];

  return ranges.flatMap((range) => {
    const start = toMinutes(range.start);
    const end = toMinutes(range.end);
    if (start === null || end === null || end <= start) return [];

    const slots: string[] = [];
    for (let minute = start; minute < end; minute += intervalMinutes) {
      slots.push(formatTime(minute));
    }
    return slots;
  });
}

export function isValidIndianPhone(value: string) {
  const normalized = value.replace(/[\s()-]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(normalized);
}

export function isValidAppointmentDate(value: string, today = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [yearText, monthText, dayText] = value.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const appointmentDate = new Date(year, month - 1, day);

  if (
    appointmentDate.getFullYear() !== year ||
    appointmentDate.getMonth() !== month - 1 ||
    appointmentDate.getDate() !== day
  ) {
    return false;
  }

  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  appointmentDate.setHours(0, 0, 0, 0);
  return appointmentDate >= todayStart && appointmentDate.getDay() !== 0;
}

export function getLocalDateInputValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}