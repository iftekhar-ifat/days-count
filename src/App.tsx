import DateTime from "@/components/date-time";
import Progress from "@/components/progress";
import Stats from "@/components/stats";
import TopBar from "@/components/top-bar";
import { TooltipProvider } from "@/components/ui/tooltip";
import YearGrid from "@/components/year-grid";
import { calculateYearData, msUntilNextMidnight } from "@/lib/year";
import { useEffect, useState } from "react";

export default function App() {
  const [yearData, setYearData] = useState(calculateYearData);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const refresh = () => {
      const next = calculateYearData();
      // Skip re-rendering all the dots when the day hasn't changed.
      setYearData((prev) =>
        prev.year === next.year && prev.dayNumber === next.dayNumber
          ? prev
          : next,
      );
      clearTimeout(timer);
      timer = setTimeout(refresh, msUntilNextMidnight());
    };

    // Background tabs throttle timers and sleeping machines miss them, so
    // re-check whenever the tab becomes visible again.
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") refresh();
    };

    timer = setTimeout(refresh, msUntilNextMidnight());
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <TooltipProvider>
      <div className="flex min-h-screen flex-col font-mono">
        <TopBar />
        <main className="flex flex-1 items-center justify-center p-4 pt-0 sm:p-8 sm:pt-0">
          {/* Three sections, one spacing step between them. */}
          <div className="flex w-full max-w-6xl flex-col gap-10 sm:gap-14">
            <header>
              <DateTime />
            </header>

            <YearGrid {...yearData} />

            <section className="flex flex-col gap-6">
              <Stats {...yearData} />
              <Progress percentage={yearData.progressPercentage} />
            </section>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}

