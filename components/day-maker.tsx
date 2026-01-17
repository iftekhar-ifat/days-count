"use client";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DayMarkerProps {
  dayNumber: number;
  isCompleted: boolean;
  isToday: boolean;
  date: Date;
}

export default function DayMarker({
  dayNumber,
  isCompleted,
  isToday,
  date,
}: DayMarkerProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <div
            className={`
              w-3 h-3 rounded transition-all duration-150 cursor-pointer relative
              ${
                isToday
                  ? "bg-emerald-500 shadow-lg shadow-emerald-500/50 scale-125 animate-pulse"
                  : isCompleted
                  ? "bg-rose-500 hover:bg-rose-500/80"
                  : "bg-muted-foreground/20 hover:bg-muted-foreground/30"
              }
              ${!isToday ? "hover:scale-110" : ""}
            `}
          />
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={8} className="font-mono text-xs">
          <div>{formatDate(date)}</div>
          <div className="flex justify-center text-[10px]">Day {dayNumber}</div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
