interface StatsProps {
  daysRemaining: number;
  weekOfYear: number;
  weekCount: number;
  weekendsLeft: number;
}

function Stat({
  label,
  value,
  suffix,
  urgent = false,
}: {
  label: string;
  value: number;
  suffix?: string;
  urgent?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm tracking-wider text-muted-foreground">
        {label}
      </span>
      <span
        className={`text-2xl sm:text-3xl font-semibold leading-none tabular-nums ${
          urgent ? "text-rose-500" : "text-foreground"
        }`}
      >
        {value}
        {suffix && (
          <span className="text-sm sm:text-base font-normal text-muted-foreground">
            {suffix}
          </span>
        )}
      </span>
    </div>
  );
}

// Days left leads; the supporting numbers sit beside it on the same bottom
// line so the summary reads as one row.
export default function Stats({
  daysRemaining,
  weekOfYear,
  weekCount,
  weekendsLeft,
}: StatsProps) {
  return (
    <div className="flex flex-wrap items-end gap-x-10 gap-y-6 sm:gap-x-14">
      <div className="flex items-baseline gap-3">
        <span className="text-6xl sm:text-7xl font-semibold leading-none text-rose-500 tabular-nums">
          {daysRemaining}
        </span>
        <span className="text-base sm:text-lg tracking-wider text-muted-foreground">
          {daysRemaining === 1 ? "day" : "days"} left
        </span>
      </div>
      <div className="flex items-end gap-10 sm:gap-14 border-l border-muted-foreground/30 pl-10 sm:pl-14">
        <Stat label="WEEKENDS LEFT" value={weekendsLeft} urgent />
        <Stat label="WEEK" value={weekOfYear} suffix={` / ${weekCount}`} />
      </div>
    </div>
  );
}
