import * as Engine from '../../src/prayer-engine.js';

export interface CityInfo {
  plate: number;
  name: string;
  slug: string;
  lat: number;
  lng: number;
}

export interface PrayerTimesMap {
  imsak: string;
  gunes: string;
  ogle: string;
  ikindi: string;
  aksam: string;
  yatsi: string;
}

export type PrayerKey = keyof PrayerTimesMap;

export interface DailyPrayerRow {
  year: number;
  month: number;
  day: number;
  dateLabel: string;
  dayName: string;
  isToday: boolean;
  times: PrayerTimesMap;
}

export interface QiblaInfo {
  trueDeg: number;
  trueLabel: string;
  magLabel: string;
  dir: string;
  km: number;
  kmLabel: string;
}

export interface TurkeyDateParts {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
  iso: string;
}

export const KAABA_LAT: number = Engine.KAABA_LAT;
export const KAABA_LNG: number = Engine.KAABA_LNG;
export const ALL_81_CITIES: CityInfo[] = Engine.ALL_81_CITIES;

export function getCityBySlug(slug: string): CityInfo | null {
  return Engine.getCityBySlug(slug);
}

export function getTurkeyNow(): Date {
  return Engine.getTurkeyNow();
}

export function getTurkeyTodayParts(): TurkeyDateParts {
  return Engine.getTurkeyTodayParts();
}

export function calculatePrayerTimes(
  city: CityInfo,
  year: number,
  month: number,
  day: number
): PrayerTimesMap {
  return Engine.calculatePrayerTimes(city, year, month, day);
}

export function calculate30Days(
  city: CityInfo,
  startYear: number,
  startMonth: number,
  startDay: number
): DailyPrayerRow[] {
  return Engine.calculate30Days(city, startYear, startMonth, startDay);
}

export function calculateQiblaInfo(city: CityInfo): QiblaInfo {
  return Engine.calculateQiblaInfo(city);
}

export function formatTurkishDate(year: number, month: number, day: number): string {
  return Engine.formatTurkishDate(year, month, day);
}

export const PRAYER_LABELS: ReadonlyArray<{ key: PrayerKey; label: string; arabic: string }> = [
  { key: 'imsak', label: 'İmsak', arabic: 'الفجر' },
  { key: 'gunes', label: 'Güneş', arabic: 'الشروق' },
  { key: 'ogle', label: 'Öğle', arabic: 'الظهر' },
  { key: 'ikindi', label: 'İkindi', arabic: 'العصر' },
  { key: 'aksam', label: 'Akşam', arabic: 'المغرب' },
  { key: 'yatsi', label: 'Yatsı', arabic: 'العشاء' },
];

export interface NextPrayerCountdown {
  nextKey: PrayerKey;
  nextLabel: string;
  nextTime: string;
  remainingFormatted: string;
}

function hhmmToSeconds(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => Number.parseInt(n, 10));
  return (h || 0) * 3600 + (m || 0) * 60;
}

export function getNextPrayerCountdown(
  times: PrayerTimesMap,
  trNow: Date = getTurkeyNow(),
  tomorrowImsak?: string
): NextPrayerCountdown {
  const nowSec =
    trNow.getHours() * 3600 + trNow.getMinutes() * 60 + trNow.getSeconds();

  const order: Array<{ key: PrayerKey; label: string }> = [
    { key: 'imsak', label: 'İmsak' },
    { key: 'gunes', label: 'Güneş' },
    { key: 'ogle', label: 'Öğle' },
    { key: 'ikindi', label: 'İkindi' },
    { key: 'aksam', label: 'Akşam' },
    { key: 'yatsi', label: 'Yatsı' },
  ];

  let nextKey: PrayerKey = 'imsak';
  let nextLabel = 'İmsak';
  let nextTime = tomorrowImsak || times.imsak;
  let diffSec = 0;

  let found = false;
  for (const item of order) {
    const targetSec = hhmmToSeconds(times[item.key]);
    if (targetSec > nowSec) {
      nextKey = item.key;
      nextLabel = item.label;
      nextTime = times[item.key];
      diffSec = targetSec - nowSec;
      found = true;
      break;
    }
  }

  if (!found) {
    const tomorrowSec = hhmmToSeconds(tomorrowImsak || times.imsak) + 86400;
    diffSec = Math.max(0, tomorrowSec - nowSec);
  }

  const hh = Math.floor(diffSec / 3600);
  const mm = Math.floor((diffSec % 3600) / 60);
  const ss = diffSec % 60;
  const remainingFormatted = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;

  return {
    nextKey,
    nextLabel,
    nextTime,
    remainingFormatted,
  };
}

