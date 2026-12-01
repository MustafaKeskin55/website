// Shared 81-Province Astronomical Prayer & Qibla Calculation Engine
// Ported 1:1 from app/.../domain/prayer/PrayerCalculationEngine.kt & QiblaEngine.kt

export const KAABA_LAT = 21.422477;
export const KAABA_LNG = 39.826181;

export const ALL_81_CITIES = [
  { plate: 1, name: "Adana", slug: "adana", lat: 37.0000, lng: 35.3213 },
  { plate: 2, name: "Adıyaman", slug: "adiyaman", lat: 37.7648, lng: 38.2786 },
  { plate: 3, name: "Afyonkarahisar", slug: "afyonkarahisar", lat: 38.7507, lng: 30.5567 },
  { plate: 4, name: "Ağrı", slug: "agri", lat: 39.7191, lng: 43.0503 },
  { plate: 5, name: "Amasya", slug: "amasya", lat: 40.6534, lng: 35.8331 },
  { plate: 6, name: "Ankara", slug: "ankara", lat: 39.9334, lng: 32.8597 },
  { plate: 7, name: "Antalya", slug: "antalya", lat: 36.8969, lng: 30.7133 },
  { plate: 8, name: "Artvin", slug: "artvin", lat: 41.1828, lng: 41.8183 },
  { plate: 9, name: "Aydın", slug: "aydin", lat: 37.8560, lng: 27.8416 },
  { plate: 10, name: "Balıkesir", slug: "balikesir", lat: 39.6484, lng: 27.8826 },
  { plate: 11, name: "Bilecik", slug: "bilecik", lat: 40.1426, lng: 29.9793 },
  { plate: 12, name: "Bingöl", slug: "bingol", lat: 38.8854, lng: 40.4983 },
  { plate: 13, name: "Bitlis", slug: "bitlis", lat: 38.4006, lng: 42.1095 },
  { plate: 14, name: "Bolu", slug: "bolu", lat: 40.7350, lng: 31.6061 },
  { plate: 15, name: "Burdur", slug: "burdur", lat: 37.7203, lng: 30.2908 },
  { plate: 16, name: "Bursa", slug: "bursa", lat: 40.1885, lng: 29.0610 },
  { plate: 17, name: "Çanakkale", slug: "canakkale", lat: 40.1553, lng: 26.4142 },
  { plate: 18, name: "Çankırı", slug: "cankiri", lat: 40.6013, lng: 33.6134 },
  { plate: 19, name: "Çorum", slug: "corum", lat: 40.5506, lng: 34.9556 },
  { plate: 20, name: "Denizli", slug: "denizli", lat: 37.7765, lng: 29.0864 },
  { plate: 21, name: "Diyarbakır", slug: "diyarbakir", lat: 37.9144, lng: 40.2306 },
  { plate: 22, name: "Edirne", slug: "edirne", lat: 41.6768, lng: 26.5603 },
  { plate: 23, name: "Elazığ", slug: "elazig", lat: 38.6810, lng: 39.2264 },
  { plate: 24, name: "Erzincan", slug: "erzincan", lat: 39.7500, lng: 39.5000 },
  { plate: 25, name: "Erzurum", slug: "erzurum", lat: 39.9043, lng: 41.2679 },
  { plate: 26, name: "Eskişehir", slug: "eskisehir", lat: 39.7767, lng: 30.5206 },
  { plate: 27, name: "Gaziantep", slug: "gaziantep", lat: 37.0662, lng: 37.3833 },
  { plate: 28, name: "Giresun", slug: "giresun", lat: 40.9128, lng: 38.3895 },
  { plate: 29, name: "Gümüşhane", slug: "gumushane", lat: 40.4600, lng: 39.4700 },
  { plate: 30, name: "Hakkâri", slug: "hakkari", lat: 37.5833, lng: 43.7333 },
  { plate: 31, name: "Hatay", slug: "hatay", lat: 36.2023, lng: 36.1613 },
  { plate: 32, name: "Isparta", slug: "isparta", lat: 37.7648, lng: 30.5566 },
  { plate: 33, name: "Mersin", slug: "mersin", lat: 36.8121, lng: 34.6415 },
  { plate: 34, name: "İstanbul", slug: "istanbul", lat: 41.0082, lng: 28.9784 },
  { plate: 35, name: "İzmir", slug: "izmir", lat: 38.4237, lng: 27.1428 },
  { plate: 36, name: "Kars", slug: "kars", lat: 40.6167, lng: 43.1000 },
  { plate: 37, name: "Kastamonu", slug: "kastamonu", lat: 41.3887, lng: 33.7827 },
  { plate: 38, name: "Kayseri", slug: "kayseri", lat: 38.7312, lng: 35.4787 },
  { plate: 39, name: "Kırklareli", slug: "kirklareli", lat: 41.7333, lng: 27.2167 },
  { plate: 40, name: "Kırşehir", slug: "kirsehir", lat: 39.1425, lng: 34.1709 },
  { plate: 41, name: "Kocaeli", slug: "kocaeli", lat: 40.8533, lng: 29.8815 },
  { plate: 42, name: "Konya", slug: "konya", lat: 37.8746, lng: 32.4932 },
  { plate: 43, name: "Kütahya", slug: "kutahya", lat: 39.4167, lng: 29.9833 },
  { plate: 44, name: "Malatya", slug: "malatya", lat: 38.3552, lng: 38.3095 },
  { plate: 45, name: "Manisa", slug: "manisa", lat: 38.6191, lng: 27.4289 },
  { plate: 46, name: "Kahramanmaraş", slug: "kahramanmaras", lat: 37.5858, lng: 36.9371 },
  { plate: 47, name: "Mardin", slug: "mardin", lat: 37.3212, lng: 40.7245 },
  { plate: 48, name: "Muğla", slug: "mugla", lat: 37.2153, lng: 28.3636 },
  { plate: 49, name: "Muş", slug: "mus", lat: 38.7432, lng: 41.5064 },
  { plate: 50, name: "Nevşehir", slug: "nevsehir", lat: 38.6244, lng: 34.7141 },
  { plate: 51, name: "Niğde", slug: "nigde", lat: 37.9667, lng: 34.6833 },
  { plate: 52, name: "Ordu", slug: "ordu", lat: 40.9839, lng: 37.8764 },
  { plate: 53, name: "Rize", slug: "rize", lat: 41.0201, lng: 40.5234 },
  { plate: 54, name: "Sakarya", slug: "sakarya", lat: 40.7569, lng: 30.3783 },
  { plate: 55, name: "Samsun", slug: "samsun", lat: 41.2867, lng: 36.3300 },
  { plate: 56, name: "Siirt", slug: "siirt", lat: 37.9333, lng: 41.9500 },
  { plate: 57, name: "Sinop", slug: "sinop", lat: 42.0231, lng: 35.1531 },
  { plate: 58, name: "Sivas", slug: "sivas", lat: 39.7477, lng: 37.0179 },
  { plate: 59, name: "Tekirdağ", slug: "tekirdag", lat: 40.9833, lng: 27.5167 },
  { plate: 60, name: "Tokat", slug: "tokat", lat: 40.3167, lng: 36.5500 },
  { plate: 61, name: "Trabzon", slug: "trabzon", lat: 41.0027, lng: 39.7168 },
  { plate: 62, name: "Tunceli", slug: "tunceli", lat: 39.1079, lng: 39.5401 },
  { plate: 63, name: "Şanlıurfa", slug: "sanliurfa", lat: 37.1674, lng: 38.7955 },
  { plate: 64, name: "Uşak", slug: "usak", lat: 38.6823, lng: 29.4082 },
  { plate: 65, name: "Van", slug: "van", lat: 38.4891, lng: 43.4089 },
  { plate: 66, name: "Yozgat", slug: "yozgat", lat: 39.8181, lng: 34.8147 },
  { plate: 67, name: "Zonguldak", slug: "zonguldak", lat: 41.4564, lng: 31.7987 },
  { plate: 68, name: "Aksaray", slug: "aksaray", lat: 38.3687, lng: 34.0370 },
  { plate: 69, name: "Bayburt", slug: "bayburt", lat: 40.2552, lng: 40.2249 },
  { plate: 70, name: "Karaman", slug: "karaman", lat: 37.1759, lng: 33.2287 },
  { plate: 71, name: "Kırıkkale", slug: "kirikkale", lat: 39.8468, lng: 33.5153 },
  { plate: 72, name: "Batman", slug: "batman", lat: 37.8812, lng: 41.1294 },
  { plate: 73, name: "Şırnak", slug: "sirnak", lat: 37.5164, lng: 42.4611 },
  { plate: 74, name: "Bartın", slug: "bartin", lat: 41.6344, lng: 32.3375 },
  { plate: 75, name: "Ardahan", slug: "ardahan", lat: 41.1105, lng: 42.7022 },
  { plate: 76, name: "Iğdır", slug: "igdir", lat: 39.9196, lng: 44.0454 },
  { plate: 77, name: "Yalova", slug: "yalova", lat: 40.6500, lng: 29.2667 },
  { plate: 78, name: "Karabük", slug: "karabuk", lat: 41.2061, lng: 32.6204 },
  { plate: 79, name: "Kilis", slug: "kilis", lat: 36.7184, lng: 37.1212 },
  { plate: 80, name: "Osmaniye", slug: "osmaniye", lat: 37.0742, lng: 36.2478 },
  { plate: 81, name: "Düzce", slug: "duzce", lat: 40.8438, lng: 31.1565 }
];

const SLUG_MAP = new Map(ALL_81_CITIES.map((c) => [c.slug, c]));

export function getCityBySlug(slug) {
  if (!slug) return null;
  return SLUG_MAP.get(String(slug).trim().toLowerCase()) || null;
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

function toDeg(rad) {
  return (rad * 180) / Math.PI;
}

export function getTurkeyNow() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 3 * 3600000);
}

export function getTurkeyTodayParts() {
  const tr = getTurkeyNow();
  return {
    year: tr.getFullYear(),
    month: tr.getMonth() + 1,
    day: tr.getDate(),
    hours: tr.getHours(),
    minutes: tr.getMinutes(),
    seconds: tr.getSeconds(),
    iso: `${tr.getFullYear()}-${String(tr.getMonth() + 1).padStart(2, '0')}-${String(tr.getDate()).padStart(2, '0')}`
  };
}

function getDayOfYear(year, month, day) {
  const start = Date.UTC(year, 0, 0);
  const current = Date.UTC(year, month - 1, day);
  return Math.floor((current - start) / 86400000);
}

function decimalToHHMM(dec) {
  let normalized = dec;
  while (normalized < 0) normalized += 24.0;
  while (normalized >= 24.0) normalized -= 24.0;
  let hours = Math.floor(normalized);
  let minutes = Math.round((normalized - hours) * 60);
  if (minutes >= 60) {
    minutes = 0;
    hours = (hours + 1) % 24;
  }
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function calculatePrayerTimes(city, year, month, day) {
  const dayOfYear = getDayOfYear(year, month, day);
  const b = (2 * Math.PI * (dayOfYear - 81)) / 365.0;
  const declination = toRad(23.45) * Math.sin(b);
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const noon = 12.0 + 3.0 - city.lng / 15.0 - eot / 60.0;
  const latRad = toRad(city.lat);

  function getHourAngle(angleDegrees) {
    const angleRad = toRad(angleDegrees);
    const cosH = (Math.sin(angleRad) - Math.sin(latRad) * Math.sin(declination)) / (Math.cos(latRad) * Math.cos(declination));
    const clamped = Math.max(-1.0, Math.min(1.0, cosH));
    return toDeg(Math.acos(clamped)) / 15.0;
  }

  const fajrHA = getHourAngle(-18.0);
  const sunriseHA = getHourAngle(-0.833);
  const noonAltitude = Math.PI / 2.0 - Math.abs(latRad - declination);
  const noonShadow = 1.0 / Math.tan(noonAltitude);
  const asrAltitude = Math.atan(1.0 / (1.0 + noonShadow));
  const asrHA = getHourAngle(toDeg(asrAltitude));
  const sunsetHA = sunriseHA;
  const ishaHA = getHourAngle(-17.0);

  return {
    imsak: decimalToHHMM(noon - fajrHA - 2.0 / 60.0),
    gunes: decimalToHHMM(noon - sunriseHA - 7.0 / 60.0),
    ogle: decimalToHHMM(noon + 5.5 / 60.0),
    ikindi: decimalToHHMM(noon + asrHA + 4.5 / 60.0),
    aksam: decimalToHHMM(noon + sunsetHA + 7.5 / 60.0),
    yatsi: decimalToHHMM(noon + ishaHA + 2.0 / 60.0)
  };
}

const MONTHS_TR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];
const DAYS_TR = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

export function formatTurkishDate(year, month, day) {
  const dt = new Date(Date.UTC(year, month - 1, day));
  return `${day} ${MONTHS_TR[month - 1]} ${year} ${DAYS_TR[dt.getUTCDay()]}`;
}

export function calculate30Days(city, startYear, startMonth, startDay) {
  const baseMs = Date.UTC(startYear, startMonth - 1, startDay);
  const rows = [];
  for (let i = 0; i < 30; i++) {
    const d = new Date(baseMs + i * 86400000);
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    rows.push({
      year: y,
      month: m,
      day,
      dateLabel: `${day} ${MONTHS_TR[m - 1]}`,
      dayName: DAYS_TR[d.getUTCDay()],
      isToday: i === 0,
      times: calculatePrayerTimes(city, y, m, day)
    });
  }
  return rows;
}

export function calculateQiblaInfo(city) {
  const phi1 = toRad(city.lat);
  const phi2 = toRad(KAABA_LAT);
  const dl = toRad(KAABA_LNG - city.lng);
  const y = Math.sin(dl);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dl);
  const trueDeg = (toDeg(Math.atan2(y, x)) + 360) % 360;
  const magDeg = (trueDeg - 5.5 + 360) % 360;

  let dir = 'Kuzey';
  if (trueDeg >= 22.5 && trueDeg < 67.5) dir = 'Kuzeydoğu';
  else if (trueDeg >= 67.5 && trueDeg < 112.5) dir = 'Doğu';
  else if (trueDeg >= 112.5 && trueDeg < 157.5) dir = 'Güneydoğu';
  else if (trueDeg >= 157.5 && trueDeg < 202.5) dir = 'Güney';
  else if (trueDeg >= 202.5 && trueDeg < 247.5) dir = 'Güneybatı';
  else if (trueDeg >= 247.5 && trueDeg < 292.5) dir = 'Batı';
  else if (trueDeg >= 292.5 && trueDeg < 337.5) dir = 'Kuzeybatı';

  const dLat = toRad(KAABA_LAT - city.lat);
  const dLon = toRad(KAABA_LNG - city.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLon / 2) ** 2;
  const km = Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

  return {
    trueDeg: Number(trueDeg.toFixed(1)),
    trueLabel: `${trueDeg.toFixed(1).replace('.', ',')}°`,
    magLabel: `${magDeg.toFixed(1).replace('.', ',')}°`,
    dir,
    km,
    kmLabel: new Intl.NumberFormat('tr-TR').format(km)
  };
}

