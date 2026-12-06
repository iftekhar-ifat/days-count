import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { DayMarkerData } from "@/lib/year";

interface DayMarkerProps extends DayMarkerData {
  // Negative for past days, positive for days ahead.
  daysFromToday: number;
}

function describeDistance(daysFromToday: number) {
  if (daysFromToday === 0) return "Today";
  const n = Math.abs(daysFromToday);
  const unit = n === 1 ? "day" : "days";
  return daysFromToday < 0 ? `${n} ${unit} ago` : `in ${n} ${unit}`;
}

export default function DayMarker({
  dayNumber,
  isCompleted,
  isToday,
  date,
  daysFromToday,
}: DayMarkerProps) {
  const label = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const distance = describeDistance(daysFromToday);

  return (
    <Tooltip>
      <TooltipTrigger
        aria-label={`${label}, day ${dayNumber}, ${distance}`}
        className="group block aspect-square w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1"
      >
        <div
          className={`h-full w-full rounded-[2px] transition-all duration-150 ${
            isToday
              ? "bg-emerald-500 shadow-lg shadow-emerald-500/50 scale-125 motion-safe:animate-pulse"
              : isCompleted
                ? "bg-rose-500 group-hover:bg-rose-500/80 group-hover:scale-110"
                : "bg-muted-foreground/20 group-hover:bg-muted-foreground/30 group-hover:scale-110"
          }`}
        />
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="font-mono text-xs">
        <div>{label}</div>
        <div className="flex justify-center gap-1 text-[10px] opacity-70">
          <span>Day {dayNumber}</span>
          <span>·</span>
          <span>{distance}</span>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
