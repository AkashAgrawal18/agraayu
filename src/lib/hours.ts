import { site } from '../config/site';
import type { Lang } from '../i18n/utils';

/** Schema.org day names, in week order. */
export const weekOrder = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export type DayName = (typeof weekOrder)[number];

const shortNames: Record<Lang, Record<DayName, string>> = {
  en: {
    Monday: 'Mon',
    Tuesday: 'Tue',
    Wednesday: 'Wed',
    Thursday: 'Thu',
    Friday: 'Fri',
    Saturday: 'Sat',
    Sunday: 'Sun',
  },
  hi: {
    Monday: 'सोम',
    Tuesday: 'मंगल',
    Wednesday: 'बुध',
    Thursday: 'गुरु',
    Friday: 'शुक्र',
    Saturday: 'शनि',
    Sunday: 'रवि',
  },
};

/** "09:00" → "9:00 am" (English) or "प्रातः 9:00" (Hindi). */
export function formatTime(value: string, lang: Lang): string {
  const [hourText, minute] = value.split(':');
  const hour = Number(hourText);
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;

  if (lang === 'hi') {
    const period = hour < 12 ? 'प्रातः' : hour < 16 ? 'दोपहर' : hour < 20 ? 'सायं' : 'रात्रि';
    return `${period} ${displayHour}:${minute}`;
  }

  return `${displayHour}:${minute} ${hour < 12 ? 'am' : 'pm'}`;
}

/**
 * Collapses each entry in `site.hours` into a display row, contracting runs of
 * consecutive days: ['Monday'…'Friday'] becomes "Mon – Fri".
 */
export function groupedHours(lang: Lang): { days: string; time: string }[] {
  const names = shortNames[lang];

  return site.hours.map((entry) => {
    const days = [...entry.days] as DayName[];
    const indices = days.map((day) => weekOrder.indexOf(day)).sort((a, b) => a - b);
    const isRun = indices.every((value, i) => i === 0 || value === indices[i - 1]! + 1);

    const label =
      indices.length > 2 && isRun
        ? `${names[weekOrder[indices[0]!]!]} – ${names[weekOrder[indices[indices.length - 1]!]!]}`
        : indices.map((i) => names[weekOrder[i]!]!).join(', ');

    return {
      days: label,
      time: `${formatTime(entry.opens, lang)} – ${formatTime(entry.closes, lang)}`,
    };
  });
}

/** Days with no entry in `site.hours` — rendered as "Closed". */
export function closedDays(lang: Lang): string[] {
  const open = new Set(site.hours.flatMap((entry) => entry.days as readonly string[]));
  return weekOrder.filter((day) => !open.has(day)).map((day) => shortNames[lang][day]);
}
