import DateTime from "@/components/date-time";
import DayMarker from "@/components/day-maker";
import Progress from "@/components/progress";
import { useEffect, useState } from "react";

interface DayMarkerProps {
  dayNumber: number;
  isCompleted: boolean;
  isToday: boolean;
  date: Date;
}

function calculateYearData() {
  const now = new Date();
  const year = now.getFullYear();
  const startOfYear = new Date(year, 0, 1);
  const endOfYear = new Date(year, 11, 31);

  const timeSinceStartOfYear = now.getTime() - startOfYear.getTime();
  const dayNumber =
    Math.floor(timeSinceStartOfYear / (1000 * 60 * 60 * 24)) + 1;
  const totalDaysInYear =
    Math.floor(
      (endOfYear.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24),
    ) + 1;

  const markers: DayMarkerProps[] = [];
  for (let i = 1; i <= totalDaysInYear; i++) {
    const date = new Date(
      startOfYear.getTime() + (i - 1) * 24 * 60 * 60 * 1000,
    );
    markers.push({
      dayNumber: i,
      isCompleted: i < dayNumber,
      isToday: i === dayNumber,
      date: date,
    });
  }

  const completed = markers.filter((m) => m.isCompleted || m.isToday).length;
  const percentage = (completed / markers.length) * 100;

  return {
    dayMarkers: markers,
    daysRemaining: totalDaysInYear - dayNumber,
    completedDays: completed,
    progressPercentage: percentage,
  };
}

export default function App() {
  const [yearData, setYearData] = useState(calculateYearData);

  useEffect(() => {
    const checkMidnight = () => {
      const now = new Date();
      const msUntilMidnight =
        new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate() + 1,
        ).getTime() - now.getTime();
      const timer = setTimeout(() => {
        setYearData(calculateYearData());
      }, msUntilMidnight);
      return timer;
    };

    const timer = checkMidnight();
    return () => clearTimeout(timer);
  }, []);

  const { dayMarkers, daysRemaining, progressPercentage } = yearData;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 font-mono pt-32">
      <div className="absolute top-8 left-4 sm:left-8">
        <DateTime />
      </div>
      <div className="flex flex-col items-center gap-8 sm:gap-12 w-full max-w-4xl">
        <div className="w-full grid gap-2 sm:gap-3 md:gap-4 p-4 sm:p-6 md:p-8 border grid-cols-10 sm:grid-cols-20 md:grid-cols-25 lg:grid-cols-25 xl:grid-cols-30">
          {dayMarkers.map((marker) => (
            <DayMarker key={marker.dayNumber} {...marker} />
          ))}
        </div>

        <div className="flex justify-between w-full max-w-md text-sm text-muted-foreground tracking-wider">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground">YEAR</span>
            <span className="text-foreground font-semibold">
              {new Date().getFullYear()}
            </span>
          </div>
          <div className="flex flex-col gap-1 text-right">
            <span className="text-muted-foreground">REMAINING</span>
            <span className="text-foreground font-semibold">
              {daysRemaining} days
            </span>
          </div>
        </div>
        <Progress percentage={progressPercentage} />
      </div>
    </main>
  );
}
