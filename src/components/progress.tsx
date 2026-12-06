export default function Progress({ percentage }: { percentage: number }) {
  const rounded = percentage.toFixed(1);

  return (
    <div className="flex flex-col gap-3 text-sm tracking-wider">
      <span className="text-muted-foreground">YEAR PROGRESS</span>
      <div
        role="progressbar"
        aria-label="Year progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Number(rounded)}
        className="h-5 w-full"
      >
        <div
          className="h-full bg-rose-500 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {/* The percentage rides on the end of the bar; early in the year it sits
          just after the end instead, so it never runs off the left edge. */}
      <div className="relative h-5" aria-hidden>
        <span
          className="absolute top-0 font-semibold text-foreground tabular-nums whitespace-nowrap"
          style={{
            left: `${percentage}%`,
            transform: percentage < 10 ? "none" : "translateX(-100%)",
          }}
        >
          {rounded}%
        </span>
      </div>
    </div>
  );
}
