export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  startIso: string;
  durationHours?: number;
  endIso?: string;
}

function toIcsUtcTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Generates a Google Calendar "TEMPLATE" deep link that opens on Android, iOS, and Desktop.
 */
export function buildGoogleCalendarUrl({
  title,
  description,
  location,
  startIso,
  durationHours = 3,
  endIso,
}: CalendarEventInput): string {
  const start = new Date(startIso);
  const end = endIso ? new Date(endIso) : new Date(start.getTime() + durationHours * 60 * 60 * 1000);
  const dates = `${toIcsUtcTimestamp(start)}/${toIcsUtcTimestamp(end)}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates,
    details: description,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates an RFC 5545 `.ics` file string compatible with Apple Calendar (iPhone/Mac),
 * Android Calendar, and Outlook.
 */
export function buildIcsContent({
  title,
  description,
  location,
  startIso,
  durationHours = 3,
  endIso,
}: CalendarEventInput): string {
  const start = new Date(startIso);
  const end = endIso ? new Date(endIso) : new Date(start.getTime() + durationHours * 60 * 60 * 1000);
  const now = new Date();
  const uid = `${start.getTime()}-rachit-freya@wedding`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rachit & Freya Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtcTimestamp(now)}`,
    `DTSTART:${toIcsUtcTimestamp(start)}`,
    `DTEND:${toIcsUtcTimestamp(end)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcsFile(
  event: CalendarEventInput,
  filenameSlug: string,
): void {
  const ics = buildIcsContent(event);
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filenameSlug}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
