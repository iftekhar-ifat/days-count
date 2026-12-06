import { useEffect, useState } from "react";

export default function DateTime() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(timeStr);
      setDate(dateStr);
    };

    // Tick on each minute boundary rather than every 60s from page load,
    // otherwise the clock can lag the real time by up to a minute.
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      updateTime();
      const now = new Date();
      const msUntilNextMinute =
        60_000 - (now.getSeconds() * 1000 + now.getMilliseconds());
      clearTimeout(timer);
      timer = setTimeout(tick, msUntilNextMinute);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") tick();
    };

    tick();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="flex flex-col gap-1 tracking-wider">
      <span className="text-3xl sm:text-4xl font-semibold text-foreground tabular-nums">
        {time || "—"}
      </span>
      <span className="text-sm sm:text-base text-muted-foreground">{date || "—"}</span>
    </div>
  );
}
