export interface DayMarkerData {
  dayNumber: number;
  isCompleted: boolean;
  isToday: boolean;
  date: Date;
}

// Days use Intl's numbering: 1 = Monday … 7 = Sunday.
export interface WeekInfo {
  firstDay: number;
  weekendStart: number;
}

export interface MonthLabel {
  label: string;
  column: number;
}

export interface YearData {
  year: number;
  dayNumber: number;
  totalDays: number;
  dayMarkers: DayMarkerData[];
  daysRemaining: number;
  completedDays: number;
  progressPercentage: number;
  // Grid layout: columns are weeks, rows are weekdays.
  leadingBlankDays: number;
  weekCount: number;
  weekOfYear: number;
  weekendsLeft: number;
  monthLabels: MonthLabel[];
  weekdayLabels: string[];
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DEFAULT_WEEK_INFO: WeekInfo = { firstDay: 1, weekendStart: 6 };

function isLeapYear(year: number) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// Intl numbers Sunday as 7, Date#getDay as 0.
const toJsDay = (intlDay: number) => intlDay % 7;

// Counts calendar days using UTC so daylight-saving shifts in the local
// time zone (23h / 25h days) can't push the result off by one.
export function getDayOfYear(date: Date) {
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const startOfYear = Date.UTC(date.getFullYear(), 0, 1);
  return Math.round((today - startOfYear) / MS_PER_DAY) + 1;
}

type LocaleWithWeekInfo = Intl.Locale & {
  getWeekInfo?: () => { firstDay: number; weekend: number[] };
  weekInfo?: { firstDay: number; weekend: number[] };
};

// Which day the week starts on and which day the weekend starts on, from the
// browser's locale (e.g. Sunday/Saturday in the US, Saturday/Friday in
// Bangladesh). Falls back to Monday/Saturday where Intl can't say.
export function getWeekInfo(
  locale: string = typeof navigator === "undefined"
    ? "en-GB"
    : navigator.language,
): WeekInfo {
  try {
    const loc = new Intl.Locale(locale) as LocaleWithWeekInfo;
    const info = loc.getWeekInfo?.() ?? loc.weekInfo;
    if (info?.firstDay && info.weekend?.length) {
      return { firstDay: info.firstDay, weekendStart: info.weekend[0] };
    }
  } catch {
    // Unknown locale tag: use the default below.
  }
  return DEFAULT_WEEK_INFO;
}

export function calculateYearData(
  now: Date = new Date(),
  weekInfo: WeekInfo = getWeekInfo(),
): YearData {
  const year = now.getFullYear();
  const dayNumber = getDayOfYear(now);
  const totalDays = isLeapYear(year) ? 366 : 365;
  const firstJsDay = toJsDay(weekInfo.firstDay);
  const weekendJsDay = toJsDay(weekInfo.weekendStart);

  const dayMarkers: DayMarkerData[] = [];
  for (let i = 1; i <= totalDays; i++) {
    dayMarkers.push({
      dayNumber: i,
      isCompleted: i < dayNumber,
      isToday: i === dayNumber,
      // Date normalises day overflow, so (year, 0, 60) is Mar 1 / Feb 29.
      date: new Date(year, 0, i),
    });
  }

  const leadingBlankDays = (new Date(year, 0, 1).getDay() - firstJsDay + 7) % 7;
  const columnOf = (day: number) =>
    Math.floor((day - 1 + leadingBlankDays) / 7);

  const monthLabels: MonthLabel[] = [];
  for (let month = 0; month < 12; month++) {
    const first = new Date(year, month, 1);
    monthLabels.push({
      label: first.toLocaleDateString("en-US", { month: "short" }),
      column: columnOf(getDayOfYear(first)),
    });
  }

  const weekdayLabels = Array.from({ length: 7 }, (_, row) =>
    // Jan 4 1970 was a Sunday, so offset from it to get each weekday's name.
    new Date(1970, 0, 4 + ((firstJsDay + row) % 7)).toLocaleDateString(
      "en-US",
      { weekday: "short" },
    ),
  );

  let weekendsLeft = 0;
  for (const marker of dayMarkers) {
    if (marker.dayNumber > dayNumber && marker.date.getDay() === weekendJsDay) {
      weekendsLeft++;
    }
  }

  return {
    year,
    dayNumber,
    totalDays,
    dayMarkers,
    daysRemaining: totalDays - dayNumber,
    completedDays: dayNumber,
    progressPercentage: (dayNumber / totalDays) * 100,
    leadingBlankDays,
    weekCount: columnOf(totalDays) + 1,
    weekOfYear: columnOf(dayNumber) + 1,
    weekendsLeft,
    monthLabels,
    weekdayLabels,
  };
}

export function msUntilNextMidnight(now: Date = new Date()) {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  return nextMidnight.getTime() - now.getTime();
}
