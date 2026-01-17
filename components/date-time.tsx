"use client";

import { useEffect, useState } from "react";

export default function DateTime() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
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

    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-xs text-muted-foreground tracking-wider">
      <div className="flex flex-col gap-1 text-left">
        <span className="text-muted-foreground">TIME</span>
        <span className="text-2xl font-semibold text-foreground">
          {time || "—"}
        </span>
        <span className="text-xs text-muted-foreground">{date || "—"}</span>
      </div>
    </div>
  );
}
