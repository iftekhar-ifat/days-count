import DayMarker from "@/components/day-marker";
import type { YearData } from "@/lib/year";

// One grid holds the month labels (first row), weekday labels (first column)
// and the days, so the labels always line up with the dots.
export default function YearGrid({
  dayMarkers,
  dayNumber,
  leadingBlankDays,
  weekCount,
  monthLabels,
  weekdayLabels,
}: YearData) {
  return (
    <div
      className="grid text-xs sm:text-sm text-muted-foreground"
      style={{
        gridTemplateColumns: `auto repeat(${weekCount}, minmax(0, 1fr))`,
        gridTemplateRows: "auto repeat(7, auto)",
        gap: "clamp(3px, 0.5vw, 6px)",
      }}
    >
      {monthLabels.map(({ label, column }) => (
        <span
          key={label}
          aria-hidden
          className="whitespace-nowrap pb-2 sm:pb-3 leading-none"
          style={{ gridColumnStart: column + 2, gridRowStart: 1 }}
        >
          {label}
        </span>
      ))}

      {/* Show every other weekday so the labels don't crowd. */}
      {weekdayLabels.map((label, row) =>
        row % 2 === 1 ? (
          <span
            key={label}
            aria-hidden
            className="flex items-center pr-2 sm:pr-4 leading-none"
            style={{ gridColumnStart: 1, gridRowStart: row + 2 }}
          >
            {label}
          </span>
        ) : null,
      )}

      {dayMarkers.map((marker, i) => {
        const slot = i + leadingBlankDays;
        return (
          <div
            key={marker.dayNumber}
            style={{
              gridColumnStart: Math.floor(slot / 7) + 2,
              gridRowStart: (slot % 7) + 2,
            }}
          >
            <DayMarker
              {...marker}
              daysFromToday={marker.dayNumber - dayNumber}
            />
          </div>
        );
      })}
    </div>
  );
}
