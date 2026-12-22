import { HomeworkAssignment } from '../types/portal';

/**
 * Masks a surname so only the initial letter remains visible (e.g., "Yılmaz" -> "Y***").
 */
export function maskSurname(surname: string): string {
  const trimmed = surname.trim();
  if (!trimmed) return '***';
  const firstChar = trimmed.charAt(0).toLocaleUpperCase('tr-TR');
  return `${firstChar}***`;
}

/**
 * Formats a YYYY-MM-DD date and HH:mm time into Google Calendar / ICS local timestamp (YYYYMMDDTHHMMSS).
 */
function formatCalendarDateTime(dateStr: string, timeStr: string, addMinutes = 0): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = (timeStr || '18:00').split(':').map(Number);
  const dt = new Date(year, (month || 1) - 1, day || 1, hour || 18, minute || 0, 0);
  if (addMinutes) {
    dt.setMinutes(dt.getMinutes() + addMinutes);
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}` +
    `T${pad(dt.getHours())}${pad(dt.getMinutes())}00`
  );
}

/**
 * Builds an official Google Calendar event creation URL that lets students save
 * an assignment directly into their own Google Calendar with details and date/time.
 */
export function buildGoogleCalendarUrl(assignment: HomeworkAssignment): string {
  const start = formatCalendarDateTime(assignment.dueDate, assignment.dueTime, 0);
  const end = formatCalendarDateTime(assignment.dueDate, assignment.dueTime, 60);

  const title = `[6 Yaş Etkinlik] ${assignment.title} (${assignment.weekLabel})`;
  const details = [
    `Etkinlik Alanı: ${assignment.subject}`,
    `Yaş Grubu: 6 Yaş Grubu`,
    `Hafta: ${assignment.weekLabel}`,
    '',
    assignment.description,
    '',
    'Elif Murat Anasınıfı Portalı (6 Yaş Grubu) üzerinden eklendi.',
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    ctz: 'Europe/Istanbul',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates and triggers download of an .ics calendar file containing explicit
 * 1-day and 2-hour VALARM reminder triggers for calendar apps.
 */
export function downloadAssignmentIcs(assignment: HomeworkAssignment): void {
  const start = formatCalendarDateTime(assignment.dueDate, assignment.dueTime, 0);
  const end = formatCalendarDateTime(assignment.dueDate, assignment.dueTime, 60);
  const nowStamp = formatCalendarDateTime(
    new Date().toISOString().slice(0, 10),
    new Date().toTimeString().slice(0, 5),
    0
  );

  const escapeIcs = (value: string) =>
    value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Elif Murat Anasinifi Portali 6 Yas//TR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${assignment.id}@elifmuratanasinifi.local`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;TZID=Europe/Istanbul:${start}`,
    `DTEND;TZID=Europe/Istanbul:${end}`,
    `SUMMARY:${escapeIcs(`[Ödev] ${assignment.title}`)}`,
    `DESCRIPTION:${escapeIcs(`${assignment.subject} - ${assignment.weekLabel}\n\n${assignment.description}`)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`Yarın ödev teslimi: ${assignment.title}`)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`2 saat sonra ödev teslimi: ${assignment.title}`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `odev-${assignment.dueDate}-${assignment.id.slice(0, 6)}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Formats YYYY-MM-DD into readable Turkish date (e.g., "26 Aralık 2026").
 */
export function formatTurkishDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Validates and normalizes external URLs for games and resources.
 */
export function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}
